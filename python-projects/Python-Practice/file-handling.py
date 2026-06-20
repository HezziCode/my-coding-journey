import os

# file = open('file-open.xlsx', 'w+')

# file.write("Hello Huzaifa\n Han g ki hal hai")
# file.seek(14)
# read_file  = file.read()
# print(read_file)

# file.close()



with open("file-open.txt", "r") as f:
   
    data = f.read()
    print(data)
    

with open("file-open.txt", "w") as f:
    new_data = f.write("Hello Huzaifa\n Han g ki hal hai")
  

with open("new-file.txt", "w") as f:
    new_file = f.write("It's a new file")

os.remove("new-file.txt")

with open("practice-file", "r") as f:
    replace_data = f.read()

new_replace_data = replace_data.replace("java", "python")
print(new_replace_data)

with open("practice-file", "w") as f:
    f.write(new_replace_data)