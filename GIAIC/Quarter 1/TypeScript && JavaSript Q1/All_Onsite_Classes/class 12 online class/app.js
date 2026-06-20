// Module system is used to creat reusable code and avoid duplication of code.
import GreenHeadShoulders from "./products.js";
import { PinkSunsilk } from "./products.js";
import { price } from "./products.js";
GreenHeadShoulders();
PinkSunsilk();
console.log('price= ', price);
const myTom = {
    breed: "Tomy",
    yearOfBirth: 2020
};
console.log(myTom);
