//arrays.md
console.log("Challenge 1: Find the largest Number");
function findLargestNumber(arr) {
    return Math.max(...arr)
};
console.log(findLargestNumber([5, 10, 15, 20, 25]));

console.log("Challenge 2: Remove Duplicates from an Array");
function removeDuplicates(arr) {
    return [...new Set(arr)];
};
console.log(removeDuplicates(["apple", "banana", "apple", "orange", "banana"]));

console.log("Challenge 3: Filter Even Numbers");
function filterEvenNumbers(arr) {
  return arr.filter(num => num % 2 === 0);
};
console.log(filterEvenNumbers([1, 2, 3, 4, 5, 6]));

console.log("Challenge 4: Filter and Rearrange and Array");
function filterArray(arr, steps) {
    return arr.slice(steps).concat(arr.slice(0, steps))
};
console.log(filterArray([1, 2, 3, 4, 5,], 2))


