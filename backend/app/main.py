from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.database.database import engine
from app.database.base import Base
from app.models.user import User
from app.models.video import Video

from app.api.users import router as users_router
from app.api.auth import router as auth_router
from app.api.video import router as video_router
from app.api.chat import router as chat_router


Base.metadata.create_all(bind=engine)

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(users_router)
app.include_router(auth_router)
app.include_router(video_router)
app.include_router(chat_router)


@app.get("/health")
def health_check():
    return {"status": "ok"}