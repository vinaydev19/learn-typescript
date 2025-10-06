"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var score = 100;
score = "100";
var vinay = { name: "Vinay", id: 1 };
vinay = { username: "vinay123", id: 1 };
console.log(vinay);
function getDbId(id) {
    if (typeof id === "string") {
        id.toLowerCase(); // we can use string methods
    }
    if (typeof id === "number") {
        id.toFixed(); // we can use number methods
    }
    // making some API calls
    console.log("DB id is: ".concat(id));
}
getDbId(3);
getDbId("3");
// array of union types
var data = [1, "2", 3, "4"];
var data2 = ["1", "2", "3"];
var data3 = [1, "2", 3, "4"];
console.log([data, data2, data3]);
// seat Allotment
var SeatAllotment;
SeatAllotment = "aisle";
// SeatAllotment = "crew"; // Error: Type '"crew"' is not assignable to type '"aisle" | "middle" | "window"'
console.log(SeatAllotment);
