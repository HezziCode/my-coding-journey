"use strict";
// Understanding setTimeOut and Web APIs
// Basic syntax: setTimeOut(callback, delay)
Object.defineProperty(exports, "__esModule", { value: true });
console.log("one"); // synchronous
console.log("two");
setTimeout(function () {
    console.log('Three');
}, 4000);
console.log("four");
