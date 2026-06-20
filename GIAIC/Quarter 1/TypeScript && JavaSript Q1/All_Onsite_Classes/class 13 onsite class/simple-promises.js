"use strict";
// understanding promises
// promises provide a cleaner way to handle asynchronous operations.
Object.defineProperty(exports, "__esModule", { value: true });
console.log("one");
console.log("two");
const order = new Promise(function (resolve, reject) {
    const isbiryani = true;
    if (isbiryani) {
        resolve("Biryani is ready bro");
    }
    else {
        reject("sorry bro Biryani isn't ready");
    }
});
console.log(order);
order
    .then((val) => console.log(val))
    .catch((err) => console.log(err));
const submit = new Promise(function (resolve, reject) {
    const submitMyWork = false;
    if (submitMyWork) {
        resolve("Sir Work is submitted");
    }
    else {
        reject("Sorry sir Work is not submitted");
    }
});
console.log(submit);
submit
    .then((val) => console.log(val))
    .catch((err) => console.log(err));
