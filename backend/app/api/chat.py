from fastapi import APIRouter, HTTPException
from pydantic import BaseModel

from app.services.rag_service import (
    create_rag_components,
    retrieve_context,
    generate_answer,
)

router = APIRouter()


class ChatRequest(BaseModel):
    video_id: str
    question: str


vector_store, chat_model = create_rag_components()


@router.post("/chat")
def chat(request: ChatRequest):

    try:
        documents = retrieve_context(
             vector_store,
             request.question,
             request.video_id,
             k=3,
        )

        result = generate_answer(
            chat_model,
            request.question,
            documents,
            )

        return {
            "video_id": request.video_id,
            "question": request.question,
            "answer": result["answer"],
            "source": result["source"],
            "video_coverage": result["video_coverage"],
            "sources": len(documents),
        }

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=str(e),
        )