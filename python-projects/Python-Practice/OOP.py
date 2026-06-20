class Home:
    num_of_windows = 6
    
    def __init__(self, city: str, num_of_doors: int):
        self.city = city
        self.num_of_doors = num_of_doors  
    
My_House = Home("Karachi", 4)
My_Czn_House = Home("Islamabad", 6)

print(f"\n🏠 My home is in {My_House.city}, a bustling city, with {My_House.num_of_doors} spacious rooms.\n")
print(f"\n🏡 My cousin's house is in {My_Czn_House.city}, a peaceful place, with {My_Czn_House.num_of_doors} elegant rooms.\n")
