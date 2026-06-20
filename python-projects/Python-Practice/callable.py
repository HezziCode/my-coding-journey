# callable() returns True if an object can be used like a function with (), otherwise False


print(callable(len))
y = print
print(callable(y))





def add(a, b):
    return a + b

print(callable(add))       # True -> "add" is a function, so it is callable
print(callable(add(2, 3))) # False -> "add(2,3)" returns a number (5), and numbers are not callable
