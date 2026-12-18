// bill.js - split the bill between friends
const billText = "100";
const friends = 3;
const wallet = 40;
const bill = Number(billText);
const leftover = bill % friends;
const share = (bill - leftover) / friends;
const isEven = friends % 2 === 0;
const hasEnoughMoney = wallet >= share && bill > 0;

const tenAsNumber = Number("ten");

console.log("Bill:", bill);
console.log("Friends:", friends);
console.log("Each friend pays:", share);
console.log("Leftover:", leftover);
console.log("Is the number of friends even?", isEven);
console.log("Does the wallet have enough money and is the bill greater than 0?", hasEnoughMoney);
console.log('Number("ten"):', tenAsNumber);

// Number("ten") prints NaN because "ten" cannot be converted into a valid number.
