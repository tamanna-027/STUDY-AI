
from sqlalchemy import Column, String, Integer, DateTime, ForeignKey, Text
from sqlalchemy.sql import func

from app.database.base import Base


class Video(Base):
    __tablename__ = "videos"

    id = Column(String, primary_key=True, index=True)

    user_id = Column(
        Integer,
        ForeignKey("users.id", ondelete="CASCADE"),
        nullable=False,
        index=True
    )

    title = Column(String, nullable=False)

    source_type = Column(String, nullable=False)
    # youtube or upload

    source_url = Column(Text, nullable=True)

    original_filename = Column(String, nullable=True)

    storage_path = Column(String, nullable=True)

    status = Column(
        String,
        nullable=False,
        default="processing"
    )

    chunks_created = Column(Integer, default=0)

    error_message = Column(Text, nullable=True)

    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now(),
        nullable=False
    )
