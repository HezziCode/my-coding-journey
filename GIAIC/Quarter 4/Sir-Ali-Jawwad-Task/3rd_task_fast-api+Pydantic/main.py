from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field
from datetime import datetime, UTC
from uuid import uuid4


# DACA CHATBOT API
# app = FastAPI(
#     title = "DACA CHATBOT API",
#     description = "A FASTAPI-based API for a chatbot in the DACA tutorial series.",
#     version = "0.0.1"
# )

# class Metadata(BaseModel):
#     timestamp: datetime = Field(default_factory=lambda: datetime.now(tz=UTC))
#     session_id: str = Field(default_factory=lambda: str(uuid4()))

# class Message(BaseModel):
#     user_id: str
#     text: str
#     metadata: Metadata

# @app.get("/")
# async def root():
#     return {"message": "Welcome to the DACA Chatbot API! Access /docs for the API documentation."}

# # GET endpoint with query parameters
# @app.get("/users/{user_id}")
# async def get_user(user_id: str, role: str | None = None):
#     user_info = {"user_id": user_id, "role": role if role else "guest"}
#     return user_info

# class Response(BaseModel):
#     user_id: str
#     reply: str
#     metadata: Metadata

# # POST endpoint with request body
# @app.post("/chat/", response_model=Response)
# async def chat(message: Message):
#     if not message.text.strip():
#         raise HTTPException(status_code=400, detail="Message text cannot be empty")
#     reply_text = f"Hello, {message.user_id}! You said: '{message.text}'. How can I assist you today?"
#     return Response(
#         user_id = message.user_id,
#         reply = reply_text,
#         metadata=Metadata()
#     )



# Hands-on practice with FastAPI: I write this code without any resources
# _______________________________________________________________________

# SIMPLE API IN FASTAPI

app = FastAPI()

users = [
    {
        "id": 1,
        "name": "Huzaifa",
        "age": 17,
    },

    {
        "id": 2,
        "name": "Ali",
        "age": 18,
    },
    {
        "id": 3,
        "name": "Usman",
        "age": 19,
    },
    {
        "id": 4,
        "name": "Noor",
        "age": 17,
    },

    {
        "id": 2,
        "name": "Fatima",
        "age": 18,
    }
]

@app.get("/users")
async  def get_user():
    return {"users": users, "message": "Here is your user data!"}
   

@app.get("/users/{user_id}")
async def get_one_user(user_id: int):
    for user in users:
        if user["id"] == user_id:
            return {"user" : user}
    raise HTTPException(status_code=404, detail="User not found")