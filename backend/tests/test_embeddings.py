from app.services.embedding_service import create_embedding_model


embedding_model = create_embedding_model()

text = "Gradient descent is an optimization algorithm used to minimize a loss function."

vector = embedding_model.embed_query(text)

print("Vector type:", type(vector))
print("Vector length:", len(vector))
print("First 10 values:", vector[:10])