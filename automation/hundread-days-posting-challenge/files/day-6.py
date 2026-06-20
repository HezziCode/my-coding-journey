from fastapi import FastAPI
import random

app = FastAPI()

@app.get("/hellofastapi")
def hello_fastapi():
    return {"message": "Hello from FastAPI!"}
    

quotes = [
    "Consistency beats motivation.",
    "Build fast, learn faster.",
    "Stop overthinking. Start building.",
    "Action creates clarity.",
    "Your future is built daily."
]

@app.get("/quotes")
def get_quotes():
    return {"quotes": random.choice(quotes)}


