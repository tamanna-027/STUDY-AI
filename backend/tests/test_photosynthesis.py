from app.services.transcript_service import clean_transcript
from app.services.chunking_service import chunk_text


transcript = """
Photosynthesis is the process by which green plants use sunlight
to make their own food. It takes place mainly in the leaves of plants
inside structures called chloroplasts.

During photosynthesis, plants absorb carbon dioxide from the air
through tiny openings in their leaves called stomata. They also absorb
water from the soil through their roots.

Chlorophyll, a green pigment found in chloroplasts, absorbs energy
from sunlight. This energy is used to convert carbon dioxide and water
into glucose, which provides energy for the plant.

Oxygen is produced as a byproduct of photosynthesis and released
into the atmosphere. The overall process can be represented as:

Carbon dioxide + Water + Light energy → Glucose + Oxygen.

Photosynthesis is important because it provides food and oxygen,
forming the foundation of many food chains and supporting life on Earth.
"""


cleaned_text = clean_transcript(transcript)

documents = chunk_text(
    cleaned_text,
    video_id="photosynthesis_test"
)

print(f"Total chunks: {len(documents)}")

for document in documents:
    print("\n--- Chunk ---")
    print(document.page_content)
    print("Metadata:", document.metadata)