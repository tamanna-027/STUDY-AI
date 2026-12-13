from langchain_chroma import Chroma


def create_vector_store(embedding_model):
    vector_store = Chroma(
        collection_name="video_transcripts",
        embedding_function=embedding_model,
        persist_directory="./chroma_db",
    )

    return vector_store


def add_documents(documents, embedding_model):
    vector_store = create_vector_store(embedding_model)

    vector_store.add_documents(documents)

    return vector_store