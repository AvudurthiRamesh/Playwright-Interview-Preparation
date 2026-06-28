let testingTools = [
    "Playwright",
    "Postman",
    "JMeter"
];
// Adds an element to the end of the array.
testingTools.push("SQL");
console.log(testingTools);

// Removes the last element.
testingTools.pop();
console.log(testingTools);

// Adds an element at the beginning.
testingTools.unshift("GitHub");
console.log(testingTools);

// Removes the first element.
testingTools.shift();
console.log(testingTools);

// prints items in array
console.log(testingTools);

// Checks whether an element exists.
console.log(testingTools.includes("Postman"));
console.log(testingTools.includes("Azure"));

// Returns the index.
console.log(testingTools.indexOf("JMeter"));
console.log(testingTools.indexOf("Azure"));
// ---------------------------------------------------------

let numbers = [10, 20, 30];
numbers.shift();
console.log(numbers);

numbers.unshift(5);
console.log(numbers);

let cities = [
    "Hyderabad",
    "Bangalore",
    "Chennai"
];
console.log(cities.includes("Mumbai"));

let browsers = [
    "Chrome",
    "Firefox",
    "Edge"
];

console.log(browsers.indexOf("Firefox"));
// let numbers = [10, 20];

// Using slice() method
// slice(start index, exclude index)

let number = [10, 20, 30, 40, 50];
/*
[10,20,30,40,50] - values
[0, 1, 2, 3,  4] - indexes
 index 1 means 20 and index 4 means exclude 
 hence it prints [ 20, 30, 40 ]
*/
let result = number.slice(1, 4);
console.log(result);
console.log(number);
/*------------------------------
Add "Middleware" at the end.
Add "Reporting" at the beginning.
Remove "HRMS" using splice().
Check whether "Payroll" exists.
Print the index of "Portal".
------------------------------*/

let applications = [
    "Portal",
    "TORA",
    "HRMS",
    "LMS",
    "Payroll"
];

applications.push("Middleware");
applications.unshift("Reporting");

console.log("Removed:", applications.splice(3, 1));

console.log("Applications:", applications);

console.log("Contains HRMS:", applications.includes("HRMS"));

console.log("Portal Index:", applications.indexOf("Portal"));

applications.shift();

console.log("Final Applications:", applications);