"use strict";
// understanding callback-hell
Object.defineProperty(exports, "__esModule", { value: true });
// callback hell happens when multiple callbacks are nested,
// making the code hard to read and maintain
function checkWeather_1(callback) {
    console.log("Checking weather....");
    setTimeout(() => {
        console.log("Weather is fine!");
        callback();
    }, 1000);
}
function cookgreenChicken(callback) {
    console.log("Cooking green chicken....");
    setTimeout(() => {
        console.log("Green chicken is ready && iI seems tasty.!");
        callback();
    }, 2000);
}
function packBags_2(callback) {
    console.log("Packing stuff like drinks, snacks, and water bottles etc...");
    setTimeout(() => {
        console.log("Bags are packed!");
        callback();
    }, 1500);
}
function loadCar_1(callback) {
    console.log("Loading car....");
    setTimeout(() => {
        console.log("Car is fully loaded!");
        callback();
    }, 1500);
}
checkWeather_1(function () {
    cookgreenChicken(function () {
        packBags_2(function () {
            loadCar_1(function () {
                console.log("Here we go yahooo!");
            });
        });
    });
});
