const prompt = require("prompt-sync")();
/*

let n = Number(prompt("Please enter the value of n : "));
// const n = 5


if (n > 0)
{
    console.log(`The given number is Positive : ${n}`); }
else if (n < 0)
     console.log(`The given number is -ve:`);
else 
    console.log('The given number is zero');

// check the given number is odd or even

let num = Number(prompt("Enter the number :"));
 if ((num % 2 == 0) || (num % 3 == 0) )
  console.log('The given number is even');
else 
  console.log("The given number is odd");

*/

// Find the largest among three numbers

let a = Number(prompt("Enter the  first number : "));
let b = Number(prompt("Enter the second number :"));
let c = Number(prompt("Enter the 3rd number : "));

if ((a > b) && (a > c) )
  console.log(`The Greatest number is ${a} :`);
else if ((b > a) && (b > c))
  console.log(` The greatest number is ${b} :`);
else
  console.log(`The greatest number is ${c} :`);
