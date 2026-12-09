 
const arr = [10, 20, 30, 40, 50];


console.log("--- ADDING & REMOVING ---");

arr.push(60);
console.log("push:", arr); 
arr.pop();
console.log("pop:", arr); 

arr.unshift(0);
console.log("unshift:", arr); 

arr.shift();
console.log("shift:", arr); 

const splicedArr = [...arr]; 
splicedArr.splice(1, 2, 99);
console.log("splice:", splicedArr); 


console.log("\n--- SEARCHING & CHECKING ---");


console.log("includes(30):", arr.includes(30)); 
console.log("includes(99):", arr.includes(99)); 

console.log("indexOf(40):", arr.indexOf(40)); 
console.log("indexOf(99):", arr.indexOf(99)); 


console.log("some > 40:", arr.some(num => num > 40)); 
console.log("every > 5:", arr.every(num => num > 5)); 
console.log("every > 20:", arr.every(num => num > 20)); 

console.log("\n--- TRANSFORMING ---");

console.log("map (x2):", arr.map(num => num * 2)); 
console.log("filter (>=30):", arr.filter(num => num >= 30));

console.log("reduce (sum):", arr.reduce((total, current) => total + current, 0)); 


const messy = [40, 100, 1, 5, 25, 10];
console.log("sort:", messy.sort((a, b) => a - b)); 

const reversedArr = [...arr].reverse();
console.log("reverse:", reversedArr); 


console.log("\n--- SLICING & COMBINING ---");

console.log("slice(1, 4):", arr.slice(1, 4)); 
const arr2 = [60, 70];
console.log("concat:", arr.concat(arr2)); 
console.log("join:", arr.join(" - ")); 


console.log("\n--- ITERATION ---");


arr.forEach((num, index) => {
    console.log(`Item at index ${index} is ${num}`);
});  
