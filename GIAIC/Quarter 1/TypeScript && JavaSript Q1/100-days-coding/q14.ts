let unableToAttend = "nasir motto";
let guests = ["faisal khan", "kinza fatima", "amna cutie", "M_Huzaifa", "saim ayub"];

console.log(`${unableToAttend} can't make it to dinner.`);

let newGuest = "Leonardo da Vinci";
guests[guests.indexOf(unableToAttend)] = newGuest;

guests.forEach(guest => {
    console.log(`Dear ${guest}, would you like to join me for dinner?`);
});
