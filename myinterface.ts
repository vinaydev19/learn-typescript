// interface in TypeScript
// what is interface in TypeScript - An interface in TypeScript is a way to define the structure of an
// object. It can be used to define the properties and methods that an object should have.
// Interfaces are not compiled into JavaScript, they are only used for type checking during development.
// An interface can be defined using the 'interface' keyword followed by the name of the interface and
// the properties and methods it should have.
// Example of interface in TypeScript

interface User {
  readonly dbId: string;
  email: string;
  userId: string;
  googleiD?: string; // optional property
  startTrail(): string;
  getCoupon(couponname: string, value: number): number;
}

const user1: User = {
  dbId: "1",
  email: "vinay",
  userId: "254336",
  startTrail: () => {
    return "start trail";
  },
  getCoupon: (name: "vinay", value: 10) => {
    return 10;
  },
};

user1.email = "vinay@gamil.com";

// what is different between interface vs types - 
// you can extends interface but you can't extends type
// you can Inheritance multiple interface but you can't do it in type
