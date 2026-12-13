from app.services.embedding_service import create_embedding_model
from app.services.vector_store_service import create_vector_store
from app.services.chat_service import create_chat_model


def create_rag_components():
    embedding_model = create_embedding_model()

    vector_store = create_vector_store(embedding_model)

    chat_model = create_chat_model()

    return vector_store, chat_model


def retrieve_context(vector_store, question, video_id ,k=3):
    documents = vector_store.similarity_search(
        question,
        k=k,
        filter={"video_id": video_id},
    )

    return documents

import json


def generate_answer(chat_model, question, documents):

    context = "\n\n".join(
        document.page_content
        for document in documents
    )

    prompt = f"""
You an educational AI assistant.

Answer the student's question using the video context as the
PRIMARY source.

You may use your general knowledge when the video does not
completely answer the question.

Follow these rules:

1. If the video directly answers the question:
   - Use the video as the primary source.
   - Set video_coverage to "complete".
   - Set source to "video".

2. If the video partially answers the question:
   - Use the relevant information from the video.
   - Fill the missing information using your general knowledge.
   - Set video_coverage to "partial".
   - Set source to "mixed".

3. If the video does not cover the question:
   - Answer using your general knowledge.
   - Set video_coverage to "not_covered".
   - Set source to "general_knowledge".

4. Never claim that general knowledge came from the video.

5. Keep the answer educational and easy to understand.

Return ONLY valid JSON in exactly this format:

{{
    "answer": "Your complete answer here",
    "source": "video | mixed | general_knowledge",
    "video_coverage": "complete | partial | not_covered"
}}

Video Context:
{context}

Student Question:
{question}
"""

    response = chat_model.invoke(prompt)

    try:
        return json.loads(response.content)

    except json.JSONDecodeError:
        return {
            "answer": response.content,
            "source": "mixed",
            "video_coverage": "partial",
        }

def ask_question(question: str):
    vector_store, chat_model = create_rag_components()

    documents = retrieve_context(
        vector_store,
        question
    )

    answer = generate_answer(
        chat_model,
        question,
        documents
    )

    return {
        "answer": answer,
        "sources": [
            document.metadata
            for document in documents
        ]
    }