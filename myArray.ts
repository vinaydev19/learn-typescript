const hero: string[] = [];

hero.push("Superman");
hero.push("Batman");

console.log(hero);

const heroPower: Array<number> = [];
heroPower.push(100);
heroPower.push(200);

console.log(heroPower);

type User = {
  name: string;
  isActive: boolean;
};

const allUsers: User[] = [];
allUsers.push({ name: "John", isActive: true });
allUsers.push({ name: "Doe", isActive: false });
console.log(allUsers);

const MLModels: number[][] = [
  [255, 255, 255],
  [0, 0, 0],
  [34, 34, 34],
];

console.log(MLModels);

export {};
