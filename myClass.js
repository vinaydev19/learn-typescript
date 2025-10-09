"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var User = /** @class */ (function () {
    function User(name, email) {
        this.name = name;
        this.email = email;
    }
    User.prototype.greet = function () {
        return "Hello, my name is ".concat(this.name, " and I am ").concat(this.email, " years old.");
    };
    return User;
}());
var vinay = new User("Vinay", "gmail.com");
