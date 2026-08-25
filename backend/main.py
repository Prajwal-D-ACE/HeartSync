from fastapi import Depends, FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from sqlalchemy.orm import Session

from ai_service import generate_response
from database import Base, SessionLocal, engine
from models import Character, Message

app = FastAPI(title="HeartSync AI")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
Base.metadata.create_all(bind=engine)


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


class ChatRequest(BaseModel):
    character_id: int
    message: str = Field(min_length=1, max_length=2000)


@app.get("/")
def home():
    return {"message": "HeartSync AI backend is running"}


@app.get("/characters")
def get_characters(db: Session = Depends(get_db)):
    return db.query(Character).order_by(Character.id).all()


@app.get("/characters/{character_id}/messages")
def get_messages(character_id: int, db: Session = Depends(get_db)):
    character = db.query(Character).filter(Character.id == character_id).first()
    if not character:
        raise HTTPException(status_code=404, detail="Character not found")
    return db.query(Message).filter(Message.character_id == character_id).order_by(Message.id).all()


@app.post("/chat")
def chat(request: ChatRequest, db: Session = Depends(get_db)):
    character = db.query(Character).filter(Character.id == request.character_id).first()
    if not character:
        raise HTTPException(status_code=404, detail="Character not found")

    previous_messages = db.query(Message).filter(Message.character_id == request.character_id).order_by(Message.id).all()
    conversation = [{"role": "user" if item.sender == "user" else "assistant", "content": item.message} for item in previous_messages]
    conversation.append({"role": "user", "content": request.message})

    db.add(Message(character_id=request.character_id, sender="user", message=request.message))
    db.commit()
    response = generate_response(character, conversation)
    db.add(Message(character_id=request.character_id, sender="ai", message=response))
    db.commit()
    return {"response": response}
