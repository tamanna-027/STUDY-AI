
from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field
from typing import Literal

from app.services.rag_service import (
    create_rag_components,
    retrieve_context,
    generate_answer,
)

from app.services.chat_service import generate_general_response

router = APIRouter()


# -----------------------------
# Lecture-based RAG Chat
# -----------------------------

class ChatRequest(BaseModel):
    video_id: str
    question: str


# -----------------------------
# General AI Chat
# -----------------------------

class ChatMessage(BaseModel):
    role: Literal["user", "assistant"]
    content: str


class GeneralChatRequest(BaseModel):
    question: str = Field(min_length=1, max_length=10000)
    conversation_history: list[ChatMessage] = Field(
        default_factory=list,
        max_length=20
    )


vector_store, chat_model = create_rag_components()


@router.post("/chat")
def chat(request: ChatRequest):

    try:
        documents = retrieve_context(
            vector_store,
            request.question,
            request.video_id,
            k=3,
        )

        result = generate_answer(
            chat_model,
            request.question,
            documents,
        )

        return {
            "video_id": request.video_id,
            "question": request.question,
            "answer": result["answer"],
            "source": result["source"],
            "video_coverage": result["video_coverage"],
            "sources": len(documents),
        }

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=str(e),
        )


# -----------------------------
# General Study AI Chat
# -----------------------------

@router.post("/chat/general")
def general_chat(request: GeneralChatRequest):

    try:
        history = [
            {
                "role": message.role,
                "content": message.content,
            }
            for message in request.conversation_history
        ]

        answer = generate_general_response(
            question=request.question,
            conversation_history=history,
        )

        return {
            "answer": answer,
        }

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=str(e),
        )
