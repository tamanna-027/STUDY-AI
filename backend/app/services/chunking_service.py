from langchain_core.documents import Document
from langchain_text_splitters import RecursiveCharacterTextSplitter


def chunk_text(text: str, video_id: str):
    splitter = RecursiveCharacterTextSplitter(
        chunk_size=500,
        chunk_overlap=50,
    )

    chunks = splitter.split_text(text)

    documents = []

    for index, chunk in enumerate(chunks):
        document = Document(
            page_content=chunk,
            metadata={
                "video_id": video_id,
                "chunk_index": index,
            },
        )

        documents.append(document)

    return documents