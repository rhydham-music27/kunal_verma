from sqlalchemy import Boolean, Column, Integer, String, DateTime
from datetime import datetime
from database import Base

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    email = Column(String, unique=True, index=True)
    username = Column(String, unique=True, index=True, nullable=True)
    full_name = Column(String, nullable=True)
    hashed_password = Column(String)
    is_active = Column(Boolean, default=True)
    is_premium = Column(Boolean, default=False)
    subscription_end = Column(DateTime, nullable=True)

class Content(Base):
    __tablename__ = "contents"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, index=True)
    description = Column(String, nullable=True)
    thumbnail_url = Column(String)
    video_url = Column(String, nullable=True)
    category = Column(String, index=True) # e.g. "Spiderman Series", "Bollywood"
    is_premium = Column(Boolean, default=False)
    views = Column(String, default="1.2M") # Storing as string for display convenience
    created_at = Column(DateTime, default=datetime.utcnow)
