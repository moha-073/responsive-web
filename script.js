// Array Methods Demonstration

const arr = [1, 2, 3, 4, 5];
arr.push(6);
console.log("Array after push:", arr);
arr.pop();
console.log("Array after pop:", arr);
arr.shift();
console.log("Array after shift:", arr);
arr.unshift(0);
console.log("Array after unshift:", arr);
arr.concat([7, 8, 9]);
console.log("Array after concat:", arr);

const newArr = arr.slice(1, 4);
console.log("Sliced array:", newArr);

const splicedArr = arr.splice(2, 2, 'a', 'b');
console.log("Array after splice:", arr);
console.log("Spliced elements:", splicedArr);

const index = arr.indexOf(3);
console.log("Index of 3:", index);

const includesThree = arr.includes(3);
console.log("Array includes 3:", includesThree);

const joined = arr.join('-');
console.log("Joined array:", joined);

const reverseArr = arr.reverse();
console.log("Reversed array:", reverseArr);
const sortedArr = arr.sort();
console.log("Sorted array:", sortedArr);

const sliceArr = arr.slice("a", "b");
console.log("Sliced with strings (should be empty):", sliceArr);

const numberArr = [10, 5, 20, 15];
const mappedArr = numberArr.map(x => x * 2);
console.log("Mapped array:", mappedArr);
const filteredArr = numberArr.filter(x => x > 10);
console.log("Filtered array:", filteredArr);
const reducedValue = numberArr.reduce((acc, val) => acc + val, 0);
console.log("Reduced value:", reducedValue);
const foundValue = numberArr.find(x => x > 10);
console.log("Found value:", foundValue);
const foundIndex = numberArr.findIndex(x => x > 10);
console.log("Found index:", foundIndex);
const everyCheck = numberArr.every(x => x > 0);
console.log("Every check (all > 0):", everyCheck);
const someCheck = numberArr.some(x => x > 15);
console.log("Some check (any > 15):", someCheck);

const string =  "Hello, World!";
string.split(",");
console.log("String split by space:", string.split(","));
string.toLowerCase().split(" ").reverse().join(" ");
console.log("String after toLowerCase, split, reverse, join:", string.toLowerCase().split(" ").reverse().join(" "));
