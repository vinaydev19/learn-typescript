"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function addTwo(a) {
    return a + 2;
}
console.log(addTwo(3)); // Output: 5
function getUpper(val) {
    return val.toUpperCase();
}
console.log(getUpper("hello")); // Output: "HELLO"
function signUpUser(name, email, isPaid) {
    // Function implementation
}
console.log(signUpUser("vinay", "email@gamil.com", false));
// default parameters
var loginUser = function (name, email, isPaid) {
    if (isPaid === void 0) { isPaid = false; }
};
console.log(loginUser("vinay", "v@gamil.com"));
// function return type
function getValue(myVal) {
    if (myVal > 5) {
        return true;
    }
    return false;
}
console.log(getValue(10)); // Output: true
var getValue1 = function (myVal) {
    if (myVal > 5) {
        return true;
    }
    return false;
};
console.log(getValue1(3)); // Output: false
// call back
var hero = ["thor", "spiderman", "ironman"];
var number = [1, 2, 3, 4];
var mix = [1, 2, 3, "four", "five", "six"];
hero.map(function (hero) {
    return "hero is ".concat(hero);
});
number.map(function (num) {
    return num * num;
});
mix.map(function (item) {
    return item;
});
// console error
function consoleError(errMsg) {
    console.log(errMsg);
}
function consoleHandle(errMsg) {
    throw new Error(errMsg);
}
