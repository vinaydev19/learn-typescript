function addTwo(a: number) {
  return a + 2;
}
console.log(addTwo(3)); // Output: 5

function getUpper(val: string) {
  return val.toUpperCase();
}

console.log(getUpper("hello")); // Output: "HELLO"

function signUpUser(name: string, email: string, isPaid: boolean) {
  // Function implementation
}
console.log(signUpUser("vinay", "email@gamil.com", false));

// default parameters
let loginUser = (name: string, email: string, isPaid: boolean = false) => {};
console.log(loginUser("vinay", "v@gamil.com"));

// function return type
function getValue(myVal: number): boolean {
  if (myVal > 5) {
    return true;
  }
  return false;
}

console.log(getValue(10)); // Output: true

const getValue1 = (myVal: number): boolean => {
  if (myVal > 5) {
    return true;
  }
  return false;
};
console.log(getValue1(3)); // Output: false

// call back
const hero = ["thor", "spiderman", "ironman"];
const number = [1, 2, 3, 4];
const mix = [1, 2, 3, "four", "five", "six"];

hero.map((hero) => {
  return `hero is ${hero}`;
});

number.map((num) => {
  return num * num;
});

mix.map((item) => {
  return item;
});

// console error
function consoleError(errMsg: string): void {
  console.log(errMsg);
}

function consoleHandle(errMsg: string): never {
  throw new Error(errMsg);
}

export {};
