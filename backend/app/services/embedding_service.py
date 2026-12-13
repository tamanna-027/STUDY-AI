from langchain_huggingface import HuggingFaceEmbeddings


def create_embedding_model():
    embedding_model = HuggingFaceEmbeddings(
        model_name="sentence-transformers/all-MiniLM-L6-v2"
    )

    return embedding_model


def embed_documents(documents, embedding_model):
    texts = [document.page_content for document in documents]

    embeddings = embedding_model.embed_documents(texts)

    return embeddings