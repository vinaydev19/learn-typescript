/*
const User = {
  name: "Alice",
  age: 30,
  isAdmin: true,
};

function createUser({ name: string, isPaid: boolean }) {}

let newUser = { name: "vinay", isPaid: false, email: "vinay@gmail.com" };

createUser(newUser);

// object return a object
function createCourse(): { name: string; price: number } {
  return { name: "reactjs", price: 399 };
}

console.log(createCourse());
*/

/*
// aliases
type User = {
  name: string;
  email: string;
  isActive: boolean;
};

function createUser(user: User): User {
  return { name: "", email: "", isActive: true };
}

console.log(
  createUser({ name: "Alice", email: "alice@gmailcom", isActive: true })
);
*/

// readonly and optional properties
type User = {
  readonly _id: string;
  name: string;
  email: string;
  isActive: boolean;
  creditCardDetails?: number; // optional property
};

let myUser: User = {
  _id: "12345",
  name: "vinay",
  email: "",
  isActive: false,
};

export {};
