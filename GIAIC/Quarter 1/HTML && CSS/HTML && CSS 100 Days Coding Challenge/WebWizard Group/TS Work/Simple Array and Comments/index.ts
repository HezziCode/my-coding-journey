// Program by: M.Huzaifa 
// Date: 13-8-2024
// This program stores a list of names in an array and prints a unique, personalized greeting for each name

// Array containing names of friends
let names: string[] = ["Asim", "Sami", "Fahad", "Amna", "Hina"];

// Loop through each name in the array and print a personalized message
for (let i = 0; i < names.length; i++) {
    console.log(`\n \tHello ${names[i]}, Hope you're having an awesome day!`);
}