from app.services.transcript_service import (
    extract_transcript,
    clean_transcript,
)

from app.services.chunking_service import chunk_text


video_id = "TYo_CUnIWP8"

transcript = extract_transcript(video_id)

cleaned_transcript = clean_transcript(transcript)

chunks = chunk_text(cleaned_transcript , video_id)

print(f"Total chunks: {len(chunks)}")

for document in chunks:
    print("\n--- Chunk ---")
    print(document.page_content)
    print("Metadata:", document.metadata)