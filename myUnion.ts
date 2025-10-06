let score: number | string = 100;

score = "100";

type User = {
  name: string;
  id: number;
};

type Admin = {
  username: string;
  id: number;
};

let vinay: User | Admin = { name: "Vinay", id: 1 };

vinay = { username: "vinay123", id: 1 };
console.log(vinay);

function getDbId(id: number | string) {
  if (typeof id === "string") {
    id.toLowerCase(); // we can use string methods
  }
  if (typeof id === "number") {
    id.toFixed(); // we can use number methods
  }

  // making some API calls
  console.log(`DB id is: ${id}`);
}
getDbId(3);
getDbId("3");

// array of union types
const data: (string | number)[] = [1, "2", 3, "4"];
const data2: string[] | number[] = ["1", "2", "3"];
const data3: Array<string | number> = [1, "2", 3, "4"];

console.log([data, data2, data3]);

// seat Allotment
let SeatAllotment: "aisle" | "middle" | "window";

SeatAllotment = "aisle";
// SeatAllotment = "crew"; // Error: Type '"crew"' is not assignable to type '"aisle" | "middle" | "window"'
console.log(SeatAllotment);

export {};
