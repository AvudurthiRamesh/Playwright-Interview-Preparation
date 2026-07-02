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

/*------------------------------
What is forEach()?
forEach() executes a function once for each element in an array.
It is mainly used when you want to:
Print values
Perform an action
Update something outside the array
Important: forEach() does not return a new array.

array.forEach((element, index, array) => {
    // code
});

Parameters:
element → Current array item
index → Position of the item (optional)
array → The original array (optional)
*/
let students = ["Ramesh", "Rahul", "Kiran"];
students.forEach(stud => {
    console.log(stud)
    
});

let employees = ["John", "David", "Alex"];
employees.forEach((emp, index) => {
    console.log(index +":"+ emp)
});

let mulnum = [2,4,6,8];
mulnum.forEach(multiplication => {
    console.log(multiplication*5)
});

/* map - array method 
does not modify the original array.
It creates and returns a new array
containing the transformed values.*/

let mapnum = [1,2,3,4,5]
let doubled = mapnum.map((num)=>{
    return num*2
})
    console.log(mapnum);
    console.log(doubled);
//---------------------
let fruits = ["apple", "banana", "orange"];
let fruitscopy = fruits.map((fruit) => {
    return fruit
})
console.log(fruits)
console.log(fruitscopy)
/*The filter() method in JavaScript/TypeScript
is used to return elements that satisfy a condition.
It does not modify the original array and always
returns a new array. */
//Example 1: Filter Even Numbers
const num1 = [10, 15, 20, 25, 30, 35];
const evenNumbers = num1.filter(num => num % 2 === 0);
console.log(evenNumbers);

//Example 2: Filter Odd Numbers
const num2 = [1, 2, 3, 4, 5, 6];
const oddNumbers = num2.filter(num => num % 2 !== 0);
console.log(oddNumbers);

//Example 3: Filter Strings by Length
const fruits1 = ["Apple", "Kiwi", "Banana", "Fig", "Orange"];
const longNames = fruits1.filter(fruit => fruit.length > 5);
console.log(longNames);

//Example 4: Filter Employees by Salary
const employee = [
    { name: "Ramesh", salary: 60000 },
    { name: "Raj", salary: 40000 },
    { name: "John", salary: 75000 }
];
const highSalary = employee.filter(emp => emp.salary > 50000);
console.log(highSalary);

//Example 5: Filter Active Users
const users = [
    { name: "Alex", active: true },
    { name: "David", active: false },
    { name: "Sam", active: true }
];
const activeUsers = users.filter(user => user.active);
console.log(activeUsers);