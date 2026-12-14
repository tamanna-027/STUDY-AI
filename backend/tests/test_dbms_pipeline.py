from app.services.transcript_service import (
    transcribe_audio,
    clean_transcript,
)

from app.services.chunking_service import chunk_text

from app.services.embedding_service import create_embedding_model

from app.services.vector_store_service import (
    create_vector_store,
)


audio_path = "audio/DBMS.mp3"

video_id = "dbms_lecture_01"


# Step 1: Transcribe audio
transcript = transcribe_audio(audio_path)

# Step 2: Clean transcript
cleaned_transcript = clean_transcript(transcript)

# Step 3: Create chunks
documents = chunk_text(
    cleaned_transcript,
    video_id,
)

print(f"\nTotal chunks: {len(documents)}")


# Step 4: Create embedding model
embedding_model = create_embedding_model()

# Step 5: Create vector store
vector_store = create_vector_store(
    embedding_model
)

# Step 6: Store documents in ChromaDB
vector_store.add_documents(documents)

print("\nDBMS lecture successfully stored in ChromaDB!")