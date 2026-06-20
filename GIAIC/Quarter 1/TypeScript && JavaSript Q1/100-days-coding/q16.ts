let guests: string[] = ["Abdullah", "saima", "jannat mirza baig"];
console.log("Great news! I found a bigger dinner table!");

guests.unshift("sheroz");
guests.splice(guests.length / 2, 0, "shaziab");
guests.push("jhanzab");

guests.forEach(guest => {
    console.log(`Dear ${guest}, would you like to join me for dinner?`);
});