         //    simple calculation program

      alert("Welcome to the Simple Calculator!");

    // User input

let num1 = parseFloat(prompt("Enter the first number:"));
let operator = prompt("Enter an operator (+, -, *, /, %):");
let num2 = parseFloat(prompt("Enter the second number:"));


let answer;

if (operator === "+") {
  answer = num1 + num2;
} 
else if (operator === "-") {
  answer = num1 - num2;
} 
else if (operator === "*") {
  answer = num1 * num2;
} 
else if (operator === "/") {
  if (num2 !== 0) {
    answer = num1 / num2;
  } else {
    answer = "Error: Division by zero!";
  }
} 
else if (operator === "%") {
  answer = num1 % num2;
} 
else {
  answer = "Invalid operator";
}

    // Show answer
    
console.log(answer);
