# name = "Muhammad Huzaifa"

# unique_name = name[0:1].lower() + name[1:2].upper() + name[2:8].lower() + name[8].upper() + name[9:12].lower() + name[12].upper() + name[13:].lower()

# print(unique_name)

name = "Muhammad Huzaifa"

# Indices to capitalize
capitalize_indices = [0, 4, 9, 12]

# Convert name into a new string with capitalization
unique_name = "".join(
    letters.upper() 
    if index in capitalize_indices 
    else letters.lower()
    for index, letters in enumerate(name)
)

print(unique_name)
