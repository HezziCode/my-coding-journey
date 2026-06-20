// 🚀 *Day 23 Challenge: Typescript !* 🚀

/* *Question 1:* Pizzas: Share your favorite pizzas and express your love for them.

*Explain & TIP:* Use a for loop to iterate over your pizza list, allowing you to express your preference for each type. This demonstrates looping through an array and appending custom messages to each item.*/

let FavPizzas: string[] = ["Spicy Beef Pizza", "Chicken Fajita Pizza", "Cheesy Garlic Pizza", "Paneer Tikka Pizza"];

for (let i = 0; i <FavPizzas.length; i++) {
    console.log(`\n \tNothing beats a slice of ${FavPizzas[i]} pizza!`);    
}

/* *Question 2:* Animals: Highlight animals with a common trait.

*Explain & TIP:* Looping through an array of animals allows you to comment on each one individually. This teaches you how to personalize messages within a loop based on array items.*/

let ClaverAnimals: string[] = ["Lion", "Fox", "Owl"];

for (let i = 0; i <ClaverAnimals.length; i++) {
    console.log(`\n \tThe ${ClaverAnimals[i]} showcases intelligence and adaptability.`);
}