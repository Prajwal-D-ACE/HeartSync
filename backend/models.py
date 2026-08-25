from sqlalchemy import Column, Integer, String, Text
from database import Base


class Character(Base):
    __tablename__ = "characters"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    age = Column(Integer, nullable=False)
    tagline = Column(String, nullable=False)
    bio = Column(Text, nullable=False)
    personality = Column(Text, nullable=False)
    interests = Column(Text, nullable=False)
    accent = Column(String, nullable=False)


class Message(Base):
    __tablename__ = "messages"

    id = Column(Integer, primary_key=True, index=True)
    character_id = Column(Integer, nullable=False, index=True)
    sender = Column(String, nullable=False)
    message = Column(Text, nullable=False)
