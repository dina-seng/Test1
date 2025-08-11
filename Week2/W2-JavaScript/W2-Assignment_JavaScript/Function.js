// 1: Function with Parameters and Return Value
// TODO:
// 1. Create a function called addNumbers that takes two numbers
// 2. Return the sum of those two numbers
// 3. Call the function with any numbers and print the result
// function addNumbers(num1,num2){
//     return num1 + num2;
// }
let addNumbers = (num1,num2) => {
    return num1 + num2;
}
console.log(addNumbers(1,1));

// 2: Function without Parameters but with Return Value
// TODO:
// 1. Create a function called getRandomNumber that returns a random number between 1 and 10
// 2. Print the returned number

// function getRandomNumber(){
//     return Math.floor(Math.random() * 10);
// }
let getRandomNumber = () => { 
    return Math.floor(Math.random() * 10);
}
console.log(getRandomNumber());

// 3: Function with Parameters and No Return Value
// TODO:
// 1. Create a function called greetUser that takes a name as a parameter
// 2. Print "Hello, <name>!"
// 3. Call the function with any name

// function greetUser(name){ 
//     console.log(`Hello ${name}`);
// }
let greetUser = (name) => {console.log(`Hello ${name}`)};
 greetUser("DINA SMOS LEK 1");


// 4: Function that Calculates and Returns an Average
// TODO:
// 1. Create a function called calculateAverage that takes an array of numbers
// 2. Calculate the average and return it
// 3. Call the function with an array of numbers and print the result


let newCal = (array) => {
    arraySUM = 0;
    for(let i = 0; i < array.length; i++){
        arraySUM += array[i];
    }
    return average = (arraySUM / array.length);
}
let scores = [3,3,5,3,3];

console.log(newCal(scores))



// 5: Function with Default Parameters
// TODO:
// 1. Create a function called multiply that takes two numbers
// 2. If the second number is not provided, it should default to 2
// 3. Return the multiplication result
// 4. Call the function twice: once with two numbers and once with one number

let multiply = (x, y = 2) => {return x * y};
console.log(multiply(3));
console.log(multiply(9, 5));
