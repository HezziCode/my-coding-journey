def calc(a: int, b: int, operator_name: str):

    if operator_name == "add":
        return a + b
    elif operator_name == "sub":
        return a - b
    elif operator_name == "mul":
        return a * b
    elif operator_name == "div":
        return a / b
    else:
         return "Invalid operation"

operator_name = input("Select one of them: add, sub, mul, div: ")
a = int(input("Enter first number: "))
b = int(input("Enter second number: "))
print(calc(a, b, operator_name))