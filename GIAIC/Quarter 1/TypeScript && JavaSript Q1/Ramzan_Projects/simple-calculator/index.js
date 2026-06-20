#! /usr/bin/env node
import inquirer from "inquirer";
import chalk from "chalk";
console.log(chalk.yellow.bold.italic("\n \t Welcome to 'Hezi' - simple calculator\n"));
const answer = await inquirer.prompt([
    { message: "Enter first number", type: "number", name: "firstNumber" },
    { message: "Enter second number", type: "number", name: "secondNumber" },
    {
        message: "Select one of the Operators to Perform operation",
        type: "list",
        name: "operator",
        choices: ["Addition", "Subtraction", "Multiplication", "Division"]
    },
]);
//conditional statement
if (answer.operator === "Addition") {
    console.log("Your answer is", answer.firstNumber + answer.secondNumber);
}
else if (answer.operator === "Subtraction") {
    console.log("Your answer is", answer.firstNumber - answer.secondNumber);
}
else if (answer.operator === "Multiplication") {
    console.log("Your answer is", answer.firstNumber * answer.secondNumber);
}
else if (answer.operator === "Division") {
    console.log("Your answer is", answer.firstNumber / answer.secondNumber);
}
else {
    console.log("Please select valid operator first!");
}
