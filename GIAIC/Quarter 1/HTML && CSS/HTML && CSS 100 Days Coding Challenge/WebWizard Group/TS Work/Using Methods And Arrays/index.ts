// 🚀 *Day 14 Challenge: Typescript challenge!* 🚀

// *Question 1:* More Guests: You've found a bigger dinner table, so there's room for more guests.

// *Explain & TIP:* When you have more space, you can add more guests to your list. You can add guests at the beginning, middle, and end of an array.

console.log("\n Good News ! We have found the Bigger dinner table\n");

let guestList: string[] = ["Ali", "Hamza", "Huzaifa"];

guestList.unshift("Aqsa");

guestList.push("Amna");

guestList.splice(guestList.length / 2, 0, "Fatima");

console.log(guestList);

// *Question 2:* Shrinking Guest List: Unfortunately, your new table won’t arrive in time, and you can only invite two guests.

// *Explain & TIP:* Sometimes plans change, and you'll need to adjust your guest list. Removing guests from your list is straightforward but should be done thoughtfully.

console.log(
    "\n Unfortunately, the new dinner table won't arrive in time, and we can only invite two guests.\n");

guestList.length = 2;

console.log(guestList);

// *Question 3:* Seeing the World: Think of at least five places you’d like to visit.

// *Explain & TIP:* Arrays can be ordered and reordered in various ways without altering the original list, useful for planning and organizing information.

console.log("\nHere are the places I'd like to visit\n");

let FavPlaces: string[] = ["Sudia Arab", "Turkey", "Australia"];

console.log("\nOriginal List:", FavPlaces);

FavPlaces.sort();

console.log("\nAlphabetical Order:", FavPlaces);
