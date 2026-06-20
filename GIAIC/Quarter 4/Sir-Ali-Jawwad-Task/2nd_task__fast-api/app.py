from fastapi import FastAPI
import random

app = FastAPI()

hello_world = [
    "Hello from Me 😁",
    "Hello from Huzaifa 😁",
    "Hello from hezzi 😁",
    "Hello from huzzi 😁",
    "How are you everyone?",
    "Hope you are fine👻"
]

@app.get("/hello_world")
def get_hello_world():
    """
    This is a hello world function
    """
    return {"Hello World" : random.choice(hello_world)}


@app.get("/items/{item_id}")
def read_item(item_id: int, q: str | None = None):
    return {"item_id": item_id, "q": q}
