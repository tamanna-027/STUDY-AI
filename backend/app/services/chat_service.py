from langchain_groq import ChatGroq


def create_chat_model():
    chat_model = ChatGroq(
        model="openai/gpt-oss-20b",
        temperature=0,
    )

    return chat_model