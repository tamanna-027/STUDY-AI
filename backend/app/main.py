from fastapi import FastAPI, Depends
from sqlalchemy.orm import Session

from backend.app.database.database import engine, get_db
from backend.app.database.base import Base
from backend.app.models.user import User
from backend.app.api.users import router as users_router
from backend.app.api.auth import router as auth_router


Base.metadata.create_all(bind=engine)

app = FastAPI()

app.include_router(users_router)

app.include_router(auth_router)


@app.get("/health")
def health_check():
    return {"status": "ok"}

