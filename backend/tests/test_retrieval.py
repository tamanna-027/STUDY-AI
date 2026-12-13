from app.services.embedding_service import create_embedding_model
from app.services.vector_store_service import create_vector_store


embedding_model = create_embedding_model()

vector_store = create_vector_store(embedding_model)

query = "How does the singer feel about the person?"

results = vector_store.similarity_search(
    query,
    k=2,
)

print(f"Found {len(results)} results.")

for index, document in enumerate(results):
    print(f"\n--- Result {index + 1} ---")
    print("Text:", document.page_content)
    print("Metadata:", document.metadata)