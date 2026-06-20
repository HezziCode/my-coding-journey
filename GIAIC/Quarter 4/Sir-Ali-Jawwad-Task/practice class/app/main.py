from fastapi import FastAPI

app = FastAPI()# Firstly we crate python dictionary

fruits_list = [
    {"name": "apple", "quantity": 5, "price": 150},
    {"name": "banana", "quantity": 12, "price": 40},
    {"name": "orange", "quantity": 8, "price": 80},
    {"name": "grape", "quantity": 4, "price": 120},
    {"name": "kiwi", "quantity": 3, "price": 200},
    {"name": "mango", "quantity": 10, "price": 100},
    {"name": "blueberry", "quantity": 2, "price": 300},
    {"name": "watermelon", "quantity": 1, "price": 60},
    {"name": "strawberry", "quantity": 2, "price": 250},
    {"name": "pineapple", "quantity": 3, "price": 90}
]


# Now we will create dynamic parameters!

@app.get("/fruits/{fruit_name}")
async def get_fruits(fruit_name: str):

    for fruit in fruits_list:
        if fruit["name"].lower() == fruit_name.lower():
            return {"status": True, "message": "Fruits Fetch Successfully", "data": fruit}
    return {"status": False, "message": "Fruit not found"}