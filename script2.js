import { addNumbers } from './script1.js';
let result = addNumbers(10, 20, 30, 40, 50);
console.log("Sum =", result);
document.getElementById("output").innerHTML = "Sum = " + result;