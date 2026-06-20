var guests = ["Abdullah", "saima", "jannat mirza baig"];
console.log("Great news! I found a bigger dinner table!");
guests.unshift("sheroz");
guests.splice(guests.length / 2, 0, "shaziab");
guests.push("jhanzab");
guests.forEach(function (guest) {
    console.log("Dear ".concat(guest, ", would you like to join me for dinner?"));
});
