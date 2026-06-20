# Generics allow us to write a single class or function 
# that can work with different types.
# The type we specify when creating the object (e.g., str, int, float)
# becomes the expected type, and type checkers will verify it.



from typing import Generic, TypeVar

T = TypeVar("T")


def get(items: list[T]) -> T:
    return items[0]

num = [1,2,3]
string = ["Arsalan","Habib","Maheen"]
print(get(num))
print(get(string))


# class Banana(Generic[T]):
#     def __init__(self, item: T, price: T):
#         self.item = item
#         self.price = price

#     def get(self) -> tuple[T, T]:
#         return self.item, self.price
    
    
# Box = Banana[str]("2 pieces left","200$")
# print(Box.get()) 

