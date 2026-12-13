from app.services.transcript_service import (
    extract_transcript,
    clean_transcript,
)

from app.services.chunking_service import chunk_text

from app.services.embedding_service import create_embedding_model

from app.services.vector_store_service import create_vector_store


video_id = "dQw4w9WgXcQ"

transcript = extract_transcript(video_id)

cleaned_transcript = clean_transcript(transcript)

documents = chunk_text(cleaned_transcript, video_id)

embedding_model = create_embedding_model()

vector_store = create_vector_store(embedding_model)

vector_store.add_documents(documents)

print(f"Added {len(documents)} documents to Chroma.")