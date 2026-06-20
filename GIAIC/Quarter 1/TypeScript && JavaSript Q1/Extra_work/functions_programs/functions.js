function myIntroduction() {
    console.log("hello my name is M_Huzaifa");
    console.log("I am from Pakistan");
    console.log("I am a software engineer");
}
myIntroduction();
console.log("What is 2+2");
console.log("2+2");
myIntroduction();
myIntroduction();
myIntroduction();
console.log("--------------------------------------");
function myIntroductionWithParameters(name, country, job) {
    console.log("hello my name is", name);
    console.log("I am from".concat(country));
    console.log("I am a" + job);
    console.log("--------------------");
}
myIntroductionWithParameters('Alishba', ' Pakistan', ' Web developer');
myIntroductionWithParameters('vikram', ' india', ' Software Engineer');
myIntroductionWithParameters('Huzaifa', ' Pakistan', ' Software Developer');
function myIntroductionWithDefaultParameters(name, country, job) {
    if (country === void 0) { country = ' Pakistan'; }
    if (job === void 0) { job = ' Software engineer'; }
    console.log("hello my name is", name);
    console.log("I am from".concat(country));
    console.log("I am a" + job);
    console.log("--------------------");
}
myIntroductionWithDefaultParameters('kinza');
myIntroductionWithDefaultParameters('mr_faiz_ahmed', ' dubai', ' actor & wrestler');
function myIntroductionWithOptionalParameters(name, country, job) {
    console.log("Hello my name is", name);
    console.log("I am from".concat());
    {
        if (job)
            console.log("I am a" + job);
    }
    console.log("----------------------------------");
}
myIntroductionWithOptionalParameters('Abbas', ' Pakistan');
myIntroductionWithOptionalParameters('Hasan', ' Pakistan', ' sales');
function cupsToGrams(cups) {
    return cups * 250;
}
var result = cupsToGrams(5);
console.log(result + " grams");
console.log(cupsToGrams(10));
console.log("----------------------------");
var myJob = function () {
    console.log("I am a software Engineer");
    console.log("----------------------------");
};
myJob();
function myJob2() {
    console.log("I am a Senior Software Engineer");
    console.log("----------------------------");
}
myJob2();
(function () {
    console.log("This is Self Invoking Function");
    console.log("-------------------------------");
})();
var multiply = function (num1, num2) { return num1 * num2; };
var addition = function (num1, num2) { return num1 + num2; };
var result2 = multiply(5, 10);
var result3 = addition(5, 10);
console.log(result2);
console.log(result3);
console.log("-------------------------------");
console.log(1, 2, 3, 4, 5, 6, 1, 13, 43, 34, 58);
var sumAllNumbers = function () {
    var myNumbers = [];
    for (var _i = 0; _i < arguments.length; _i++) {
        myNumbers[_i] = arguments[_i];
    }
    var total = 0;
    for (var _a = 0, myNumbers_1 = myNumbers; _a < myNumbers_1.length; _a++) {
        var num = myNumbers_1[_a];
        total += num;
    }
    return total;
};
var result4 = sumAllNumbers(1, 2, 3, 4, 5, 6, 1, 13, 43, 34, 58);
console.log('Sum of All numbers is:' + result4);
