// interface in TypeScript 
// what is interface in TypeScript - An interface in TypeScript is a way to define the structure of an 
// object. It can be used to define the properties and methods that an object should have. 
// Interfaces are not compiled into JavaScript, they are only used for type checking during development.
// An interface can be defined using the 'interface' keyword followed by the name of the interface and
// the properties and methods it should have.
// Example of interface in TypeScript


interface User {
    email: string;
    userId: string;
}

const vinay: User = { email: "v@g", userId: "1v" } 