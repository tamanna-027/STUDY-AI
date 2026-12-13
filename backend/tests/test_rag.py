from app.services.rag_service import (
    create_rag_components,
    retrieve_context,
    generate_answer,
)


vector_store, chat_model = create_rag_components()

question = "What is a database management system?"

documents = retrieve_context(
    vector_store,
    question,
    k=2,
)

answer = generate_answer(
    chat_model,
    question,
    documents,
)

print("\n==============================")
print("QUESTION")
print("==============================")
print(question)

print("\n==============================")
print("ANSWER")
print("==============================")
print(answer)