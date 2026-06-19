// ATM System

const bankName = "Stackly Bank";
let accountHolder = "Bhargavi";
let accountNumber = "SB101";
let balance = 50000;

console.log("   ATM SYSTEM   ");

console.log(`Bank Name      : ${bankName}`);
console.log(`Account Holder : ${accountHolder}`);
console.log(`Account Number : ${accountNumber}`);
console.log(`Balance        : ₹${balance}`);

alert("Welcome to Stackly Bank ATM");
let amount = prompt("Enter Withdraw Amount");
let remainingBalance = balance - amount;

console.log(`Withdraw Amount   : ₹${amount}`);
console.log(`Remaining Balance : ₹${remainingBalance}`);

let status = remainingBalance >= 0 ? "Transaction Successful" : "Insufficient Balance";

console.log(`Status : ${status}`);
confirm("Do you want receipt?");
alert("Thank You For Banking");