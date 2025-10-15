//Part1.md
console.log('Challenge 1: Jump Over the Fence');

function jumpOverFence(fox){
    return `The Lazy Brown ${fox} Jumps Over The Fence`;
}
console.log(jumpOverFence("Fox"));

console.log('Challenge 2: Even or Odd');

let num  = 47;

function isEvenOrOdd(num){
let remainer = num % 2 
if (remainer === 0) {
    return true;
} 
else {
    return false;
}
}
console.log(isEvenOrOdd(num));

console.log('Challenge 3: Celsius to Fahrenheit');

let celsiusNumer =  0;
function celsiusToFahrenheit(celsiusNumer){
    return (celsiusNumer * 9/5) + 32;
}

console.log(celsiusToFahrenheit(celsiusNumer));

console.log('Challenge 4: Find the Max Number');

let arr = [3, 5, 7, 2, 8];

function findMaxNumber(arr){
    return Math.max(...arr);
}
console.log(findMaxNumber(arr));

console.log('Challenge 5: Say Hello World with a Delay');

function sayHelloWorld(){
    setTimeout (() => console.log('Hello World'), 2000);
}

sayHelloWorld()