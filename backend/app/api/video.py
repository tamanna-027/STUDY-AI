
from fastapi import APIRouter, HTTPException, UploadFile, File, Depends
from sqlalchemy.orm import Session
from pathlib import Path
import shutil
import uuid

from app.database.database import get_db
from app.models.user import User
from app.models.video import Video
from app.api.auth import get_current_user

from app.services.transcript_service import (
    extract_transcript,
    transcribe_audio,
    clean_transcript,
)

from app.services.audio_service import extract_audio
from app.services.chunking_service import chunk_text
from app.services.embedding_service import create_embedding_model
from app.services.vector_store_service import create_vector_store

router = APIRouter()


@router.post("/videos/process")
def process_video(
    video_id: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    record_id = str(uuid.uuid4())

    video = Video(
        id=record_id,
        user_id=current_user.id,
        title="YouTube Lecture",
        source_type="youtube",
        source_url=f"https://www.youtube.com/watch?v={video_id}",
        status="processing",
    )

    db.add(video)
    db.commit()
    db.refresh(video)

    try:
        transcript, language = extract_transcript(video_id)

        cleaned_transcript = clean_transcript(transcript)

        if not cleaned_transcript:
            raise ValueError("The extracted transcript is empty.")

        # Use the unique database ID for transcript isolation.
        documents = chunk_text(cleaned_transcript, record_id)

        if not documents:
            raise ValueError("No text chunks were generated.")

        embedding_model = create_embedding_model()
        vector_store = create_vector_store(embedding_model)
        vector_store.add_documents(documents)

        video.status = "completed"
        video.chunks_created = len(documents)

        db.commit()

        return {
            "message": "Video processed successfully",
            "video_id": record_id,
            "youtube_id": video_id,
            "language": language,
            "chunks_created": len(documents),
        }

    except Exception as e:
        db.rollback()

        failed_video = db.query(Video).filter(
            Video.id == record_id,
            Video.user_id == current_user.id,
        ).first()

        if failed_video:
            failed_video.status = "failed"
            failed_video.error_message = str(e)
            db.commit()

        raise HTTPException(status_code=500, detail=str(e))


@router.post("/videos/upload")
async def upload_video(
    file: UploadFile = File(...),
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    video_id = str(uuid.uuid4())

    filename = Path(file.filename or "lecture").name

    upload_dir = Path("uploads")
    audio_dir = Path("audio")

    upload_dir.mkdir(exist_ok=True)
    audio_dir.mkdir(exist_ok=True)

    video_path = upload_dir / f"{video_id}_{filename}"
    audio_path = audio_dir / f"{video_id}.mp3"

    video = Video(
        id=video_id,
        user_id=current_user.id,
        title=filename,
        source_type="upload",
        original_filename=filename,
        storage_path=str(video_path),
        status="processing",
    )

    db.add(video)
    db.commit()

    try:
        with open(video_path, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)

        extract_audio(str(video_path), str(audio_path))

        transcript = transcribe_audio(str(audio_path))
        cleaned_transcript = clean_transcript(transcript)

        if not cleaned_transcript:
            raise ValueError("The extracted transcript is empty.")

        documents = chunk_text(cleaned_transcript, video_id)

        if not documents:
            raise ValueError("No text chunks were generated.")

        embedding_model = create_embedding_model()
        vector_store = create_vector_store(embedding_model)
        vector_store.add_documents(documents)

        video.status = "completed"
        video.chunks_created = len(documents)

        db.commit()

        return {
            "message": "Video processed successfully",
            "video_id": video_id,
            "chunks_created": len(documents),
        }

    except Exception as e:
        db.rollback()

        failed_video = db.query(Video).filter(
            Video.id == video_id,
            Video.user_id == current_user.id,
        ).first()

        if failed_video:
            failed_video.status = "failed"
            failed_video.error_message = str(e)
            db.commit()

        raise HTTPException(status_code=500, detail=str(e))

    finally:
        await file.close()


@router.get("/videos")
def get_my_videos(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    videos = (
        db.query(Video)
        .filter(Video.user_id == current_user.id)
        .order_by(Video.created_at.desc())
        .all()
    )

    return [
        {
            "id": video.id,
            "video_id": video.id,
            "title": video.title,
            "source_type": video.source_type,
            "source_url": video.source_url,
            "original_filename": video.original_filename,
            "status": video.status,
            "chunks_created": video.chunks_created,
            "created_at": video.created_at,
        }
        for video in videos
    ]


@router.delete("/videos/{video_id}")
def delete_video(
    video_id: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    video = (
        db.query(Video)
        .filter(
            Video.id == video_id,
            Video.user_id == current_user.id,
        )
        .first()
    )

    if not video:
        raise HTTPException(
            status_code=404,
            detail="Video not found",
        )

    try:
        embedding_model = create_embedding_model()
        vector_store = create_vector_store(embedding_model)

        vector_store.delete(
            where={"video_id": video.id}
        )

        if video.storage_path:
            Path(video.storage_path).unlink(missing_ok=True)

        audio_path = Path("audio") / f"{video.id}.mp3"
        audio_path.unlink(missing_ok=True)

        db.delete(video)
        db.commit()

        return {"message": "Video deleted successfully"}

    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=500, detail=str(e))
