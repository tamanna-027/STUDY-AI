from app.services.transcript_service import (
    extract_transcript,
    clean_transcript,
)

from app.services.chunking_service import chunk_text

from app.services.embedding_service import (
    create_embedding_model,
    embed_documents,
)


video_id = "dQw4w9WgXcQ"

transcript = extract_transcript(video_id)

cleaned_transcript = clean_transcript(transcript)

documents = chunk_text(cleaned_transcript, video_id)

embedding_model = create_embedding_model()

embeddings = embed_documents(
    documents,
    embedding_model,
)

print("Total documents:", len(documents))
print("Total embeddings:", len(embeddings))

for index, embedding in enumerate(embeddings):
    print(f"\nDocument {index}")
    print("Vector length:", len(embedding))
    print("First 5 values:", embedding[:5])