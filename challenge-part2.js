

//Part2.md
console.log("Challenge 1: Square a Number");
function squareNumber(num) {
    return num*num
};
console.log(squareNumber(5));

console.log("Challenge 2: Repeat a String");
let str = "hello";
function repeatString(str) {
    let result = "";
    for (let i = 0; i < 3; i++) {
        result += str;
    }
    return result;
};
console.log(repeatString(str));

console.log("Challenge 3: Scoped Variables and Function")
function scopingData(){
    let hello = "hello";
    function world() {
        return `${hello} this wonderful world`;
    }
    return world();
}
console.log(scopingData());

console.log("Challenge 4: Reverse a String")
function reverseString(str){
    return str.split('').reverse().join('');
}
console.log(reverseString("Cupcakes"));

console.log("Challenge 5: Generate a Random Number")
function randomNumber(){
    return Math.floor(Math.random() * 10)
}
console.log(randomNumber());

