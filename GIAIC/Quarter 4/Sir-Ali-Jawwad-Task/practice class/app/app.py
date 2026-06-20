# Firstly we import fastapi from FastAPI 
from fastapi import FastAPI

# Then we make instance of a class called app you know very well how we learn this in OPPs
app = FastAPI()

# then this @ is decorator && app is a obj && get is a method we access through the Dot notation && / this slash is a route 
# this line no 37 named PATH OPERATION DECORATOR
@app.get("/")

# this is the simple python function
def root():
    # its returning the python dictionary
    # And it will give the return value to decorator, and decorator will send it to the browser
    return{"status": True, "message": "Welcome to FastAPI!"}