// 🚀 Day 18 Challenge: Typescript challenge! 🚀
// Question 1: Dinner Guests: Use one of your programs from Exercises 14 through 18 to 
// print a message indicating the number of people you are inviting to dinner.
// Explain & TIP: Arrays have a length property that tells you how many items are in the list. 
// Use this to inform your guests how big the party will be.
var dinnerGuestsList = ["Hezzi", "Sami", "Maria", "Amna", "Fahad"];
console.log("\nI'm inviting ".concat(dinnerGuestsList.length, ", people to dinner."));
// Question 2: Think of something you could store in an array. For example, you could make a list 
// of mountains, rivers, countries, cities, languages, or anything else you’d like. 
// Write a program that creates a list containing these items.
// Explain & TIP: Arrays are perfect for keeping a collection of similar items. Choose 
// a theme you like and list several examples.
var countries = ["\nEngland", "Turkey", "London", "Australia", "Saudi Arabia"];
console.log("\nCountries in the list I would like to visit.");
countries.forEach(function (countries) { return console.log(countries); });
