// Arithmetic operators

// let a = 5

// let b = 3

// console.log("a + b", a + b);
// console.log("a - b", a - b);
// console.log("a * b", a * b);
// console.log("a / b", a / b);
// console.log("a % b", a % b);
// console.log("a ** b", a ** b);

// unary operator

// let a = 5;

// let b = 3;

// console.log("a =", a, "& b = ", b);

// a++;

// console.log("a =", a);


// Assignment operators

// let a = 5;

// let b = 4;

// a += 4;

// console.log("a", a);

// comparison operators

// let a = 5;

// let b = 4;

// console.log("5 == 2", a == b);

// logical operators

// let a = 6;

// let b = 4;

// let cond1 = a > b;

// let cond2 = a === 6;

// console.log("cond1 && cond2 =", cond1 && cond2);

// Conditional Operators

// let age = 18;

// if (age === 18) {
//     console.log("So you can vote on you favorite party!");
// }

// if ( age != 18) {
//     console.log("You can not vote because you are under 18 years old.");
// }

// let mode = "white";
// let color;

// if (mode === "dark") {
//     color = "black";
// }
// else {
//     color = "white";
// }

// console.log(color, "mode");

// ternary operator simple compact, if else

// let age = 25;
 
// age >= 18 ? console.log("Adult!") : console.log("not Adult!");

// practice question

/* Write a code which can give grades to students according to their scores:
    90-100, A
    70-89, B
    60-69, C
    50-59, D
    0-49, F
*/

let scores = prompt("Enter your scores (0 - 100): ");

if (scores >= 90 && scores <= 100) {
    console.log("According to your score, you have got Grade A");
}else if (scores >= 70 && scores <= 89) {
    console.log("According to your score, you have got Grade B");
}else if (scores >= 60 && scores <= 69) {
    console.log("According to your score, you have got Grade C");
}else if (scores >= 50 && scores <= 59) {
    console.log("According to your score, you have got Grade D");
}else if (scores >= 0 && scores <= 49) {
    console.log("According to your score, you have got Grade F");
}
