var unableToAttend = "nasir motto";
var guests = ["faisal khan", "kinza fatima", "amna cutie", "M_Huzaifa", "saim ayub"];
console.log("".concat(unableToAttend, " can't make it to dinner."));
var newGuest = "Leonardo da Vinci";
guests[guests.indexOf(unableToAttend)] = newGuest;
guests.forEach(function (guest) {
    console.log("Dear ".concat(guest, ", would you like to join me for dinner?"));
});
