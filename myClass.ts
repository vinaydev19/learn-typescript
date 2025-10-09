class User {
  name: string;
  email: string;

  constructor(name: string, email: string) {
    this.name = name;
    this.email = email;
  }

  greet() {
    return `Hello, my name is ${this.name} and I am ${this.email} years old.`;
  }
}

const vinay = new User("Vinay", "gmail.com");

export {};
