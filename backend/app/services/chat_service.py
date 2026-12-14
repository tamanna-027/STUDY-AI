
from langchain_groq import ChatGroq
from langchain_core.messages import SystemMessage, HumanMessage, AIMessage


def create_chat_model():
    chat_model = ChatGroq(
        model="openai/gpt-oss-20b",
        temperature=0.3,
    )

    return chat_model


def generate_general_response(question: str, conversation_history=None):
    chat_model = create_chat_model()

    system_prompt = """
    You are Study AI, a friendly and intelligent AI learning assistant.

    Your purpose is to help students understand concepts, solve problems,
    learn programming, prepare for exams, and explore new ideas.

    Guidelines:
    - Explain difficult concepts in simple language.
    - Give examples wherever useful.
    - Break complicated problems into smaller steps.
    - For programming questions, provide readable code and explanations.
    - Use headings, bullet points, and code blocks when appropriate.
    - Be conversational, supportive, and accurate.
    - Answer general questions beyond academics as well.
    - Never pretend to know something you don't.
    """

    messages = [SystemMessage(content=system_prompt)]

    # Include previous conversation for context
    if conversation_history:
        for message in conversation_history[-10:]:
            role = message.get("role")
            content = message.get("content", "")

            if not isinstance(content, str) or not content.strip():
                continue

            if role == "user":
                messages.append(HumanMessage(content=content))
            elif role == "assistant":
                messages.append(AIMessage(content=content))

    messages.append(HumanMessage(content=question))

    response = chat_model.invoke(messages)

    return response.content
