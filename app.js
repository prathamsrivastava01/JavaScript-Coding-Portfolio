// // Chapter 1: Conditions & If-Else

// // Traffic light example

// let color = "green";
// if (color === "red") {
//     console.log("Stop");
// }
// if (color === "yellow") {
//     console.log("Ready");
// }
// if (color === "green") {
//     console.log("Go");
// }

// // Voting example
// let age = 17;
// if (age >= 18) {
//     console.log("You can vote");
// } else {
//     console.log("Sorry you can't vote");
// }

// // Grading example
// let num = 32;
// if (num >= 80) {
//     console.log("A");
// } else if (num >= 60) {
//     console.log("B");
// } else if (num >= 33) {
//     console.log("C");
// } else {
//     console.log("F");
// }

// // Age check
// age = 15;
// if (age >= 18) {
//     console.log("True");
// } else {
//     console.log("False");
// }

// // Price example
// let price = 35;
// if (price === 250) {
//     console.log("XL");
// } else if (price === 200) {
//     console.log("L");
// } else if (price === 100) {
//     console.log("M");
// } else if (price === 50) {
//     console.log("S");
// } else {
//     console.log("Not available");
// }

// // Marks and grades
// let marks = 89;
// if (marks >= 33) {
//     console.log("Pass");
//     if (marks >= 80) {
//         console.log("Grade: O");
//     } else {
//         console.log("A");
//     }
// } else {
//     console.log("Better luck next time");
// }

// // Another marks example
// marks = 94;
// if (!(marks < 76)) {
//     console.log("pass");
//     console.log("A+");
// }

// // String check
// let str = "apple";
// if ((str[0] === "a") && (str.length > 3)) {
//     console.log("good string");
// } else {
//     console.log("not a good string");
// }

// // Switch case example
// color = "blue";
// switch (color) {
//     case "red":
//         console.log("stop");
//         break;
//     case "yellow":
//         console.log("ready to go");
//         break;
//     case "green":
//         console.log("gooooooooo");
//         break;
//     default:
//         console.log("bhaag jao");
// }

// // Number check
// num = 3;
// if (num === 2) {
//     console.log("The no is even");
// } else {
//     console.log("The no is odd");
// }

// // Day of the week
// num = 3;
// switch (num) {
//     case 1:
//         console.log("Monday");
//         break;
//     case 2:
//         console.log("Tuesday");
//         break;
//     case 3:
//         console.log("Wednesday");
//         break;
//     case 4:
//         console.log("Thursday");
//         break;
//     case 5:
//         console.log("Friday");
//         break;
//     case 6:
//         console.log("Saturday");
//         break;
//     case 7:
//         console.log("Sunday");
//         break;
//     default:
//         console.log("Wrong day");
// }

// // Alerts and prompt examples
// alert("khatra h bhaiiiii");

// let roll = prompt("Enter Your Roll Number");
// console.log(roll);

// let firstName = prompt("Your First name");
// console.log(firstName);

// let lastName = prompt("Your Last name");
// console.log(lastName);

// firstName = prompt("first Name");
// lastName = prompt("last Name");
// let msg = "welcome " + firstName + " " + lastName;
// alert(msg);

// // Total price calculation
// let pencil = 155;
// let erasor = 200;
// let Books = 2000;
// console.log(`the total price is ${pencil + erasor + Books} rupees.`);

// // Full name with age
// firstName = prompt("Enter your first name");
// lastName = prompt("Enter your last name");
// age = prompt("Enter Your age");
// msg = firstName + " " + lastName + " is " + age + " Years old";
// alert(msg);

// // Odd/even check
// num = 36; // Change as needed
// if (num % 2 === 0) {
//     console.log("even");
// } else {
//     console.log("odd");
// }

// // String and length check
// str = "apple";
// if ((str[0] === "a") && (str.length > 3)) {
//     console.log("good");
// } else {
//     console.log("bad");
// }

// // Month quarters using switch
// let month = 2;
// switch (month) {
//     case 1:
//         console.log("January, February, March");
//         break;
//     case 2:
//         console.log("April, May, June");
//         break;
//     case 3:
//         console.log("July, August, September");
//         break;
//     case 4:
//         console.log("October, November, December");
//         break;
// }

// // String start check
// str = "apples";
// if ((str[0] === "a" || str[0] === "A") && (str.length > 5)) {
//     console.log("it is golden");
// } else {
//     console.log("it is not golden");
// }

// // Last digit comparison
// let num1 = 32;
// let num2 = 47853;
// if ((num1 % 10) === (num2 % 10)) {
//     console.log("Same last digit", num1 % 10);
// } else {
//     console.log("Wrong");
// }

// // Find largest of three numbers
// let a = 5;
// let b = 4;
// let c = 9;
// if (a > b && a > c) {
//     console.log("a is greater");
// } else if (b > a && b > c) {
//     console.log("b is greater");
// } else {
//     console.log("c is greater");
// }

// // Another largest number example
// a = 5; b = 18; c = 13;
// if (a > b) {
//     if (a > c) {
//         console.log(a, "is largest");
//     } else {
//         console.log(c, "is largest");
//     }
// } else {
//     if (b > c) {
//         console.log(b, "is largest");
//     } else {
//         console.log(c, "is largest");
//     }
// }

// // Compare last digits
// a = 30;
// b = 5242;
// if ((a % 10) === (b % 10)) {
//     console.log("This last number are same");
// } else {
//     console.log("This is not");
// }

// // String trimming and case conversion
// msg = "         Hello          ";
// let newMsg = msg.trim().toUpperCase();
// console.log(newMsg);

// // Slice example
// msg = "Pratham";
// console.log(msg.slice(1));

// // Multiple string examples
// msg = "hello!";
// newMsg = msg.trim().toUpperCase();
// console.log(newMsg);

// // Chapter-3: Strings & Arrays
// str = "help!";
// console.log(str.trim().toUpperCase());

// str = "apnacollege";
// console.log(str.slice(4)); // from index 4 to end
// console.log(str.replace("apna", "our"));

// // Array examples
// let students = ["ayush", "Pratham", "Ankit", "Adarsh"];
// students[0] = "sarthak";
// students[12] = "ankit";

// let monthArr = ["January", "July", "March", "August"];
// let lang = ["c", "java", "c++", "javascript"];
// lang.push("sql");
// console.log(lang);

// // Marks check with logical AND
// marks = 75;
// if (marks >= 33 && marks <= 80) {
//     console.log("Pass");
//     console.log("A+");
// } else {
//     console.log("Fail");
// }

// // String validations
// str = "apple";
// if ((str[0] == 'a') && (str.length > 3)) {
//     console.log("Sahi h");
// } else {
//     console.log("Galat h");
// }

// // Empty string check
// let string = "";
// if (string) {
//     console.log("string is not empty");
// } else {
//     console.log("string is empty");
// }

// // Alerts
// alert("emergency");

// // Prompt examples
// let fullName = prompt("Enter Your Name");
// let rollno = prompt("Enter your roll no");
// console.log("Your Name is:", fullName, "Your roll no is:", rollno);

// // Largest number from three variables
// a = 54; b = 22; c = 21;
// if (a > b) {
//     if (a > c) {
//         console.log(a, "is greater");
//     } else {
//         console.log(c, "is greater");
//     }
// } else {
//     if (b > c) {
//         console.log(b, "is greater");
//     } else {
//         console.log(c, "is greater");
//     }
// }

// // Trim & uppercase example
// msg = "Pratham";
// console.log(msg.trim().toUpperCase());

// // Slice example
// let arrNum = [7, 9, 0, -2];
// let n = 3;
// let newArr = arrNum.slice(0, n);
// console.log(newArr);

// // Reverse slice
// newArr = arrNum.slice(arrNum.length - n);
// console.log(newArr);

// // Check empty string with prompt
// str = prompt("Please enter a string");
// if (str.length == 0) {
//     console.log("This is empty");
// } else {
//     console.log("This is not empty");
// }

// // Character case check
// str = "praTHam";
// let idx = 4;
// if (str[idx] === str[idx].toLowerCase()) {
//     console.log("Character is lowercase");
// } else {
//     console.log("character is not lowercase");
// }

// // Remove duplicates from string
// str = "1234567895544412223333";
// function uniqueNum(str) {
//     let ans = "";
//     for (let i = 0; i < str.length; i++) {
//         if (ans.indexOf(str[i]) == -1) {
//             ans += str[i];
//         }
//     }
//     return ans;
// }
// uniqueNum(str);

// // Factorial example
// n = 5;
// let factorial = 1;
// for (let i = 1; i <= n; i++) {
//     factorial *= i;
// }
// console.log(`factorial of ${n} is ${factorial}`);

// // Factorial of 25
// n = 25;
// factorial = 1;
// for (let i = 1; i <= n; i++) {
//     factorial *= i;
// }
// console.log(`factorial of ${n} is ${factorial}`);

// // Largest positive number in array
// let numbers = [5, 2, 1, 3, 6, 4, 9, 8, 7];
// let largest = 0;
// for (let i = 0; i < numbers.length; i++) {
//     if (largest < numbers[i]) {
//         largest = numbers[i];
//     }
// }
// console.log(largest);

// // Object literals
// let studentObj = {
//     name: "Pratham",
//     age: 23,
//     marks: 94.4,
//     city: "Jaunpur"
// };

// // Post object
// let post = {
//     username: "Pratham_srivastavaa",
//     content: "Pics",
//     likes: 58,
//     repost: 5,
//     tags: ["@Ayushsrivastava", "@prathamsrivastavaa", "+50"]
// };

// // Object of objects
// const classInfo = {
//     aman: {
//         grade: "a",
//         city: "Delhi"
//     },
//     pratham: {
//         grade: "A+",
//         city: "Jaunpur"
//     },
//     shradha: {
//         grade: "B",
//         city: "Jaunpur"
//     }
// };

// // Random integers
// let step1 = Math.random();
// let step2 = step1 * 10;
// let step3 = Math.floor(step2);

// // Random number 1-100
// Math.floor(Math.random() * 100 + 1);

// // Random number 1-5
// Math.floor(Math.random() * 5 + 1);

// // Guessing game
// let req = prompt("Enter your Number");
// let random = Math.floor(Math.random() * req) + 1;
// let guess = prompt("Guess the number");
// while (true) {
//     if (random == guess) {
//         console.log("Congratulation You're right! random number was", random);
//         break;
//     }
//     if (req == "quit") {
//         console.log("You Quit");
//         break;
//     } else if (guess < random) {
//         guess = prompt("hint: your guess was too small");
//     } else {
//         guess = prompt("hint: Your guess is too big. Please try again");
//     }
// }

// // Dice roll example
// let dice = Math.floor(Math.random() * 6) + 1;
// console.log(dice);

// // Car object
// const car = {
//     name: "Fortuner",
//     model: "latest",
//     color: "black"
// };
// console.log(car.name);

// // Person object update
// let person = {
//     name: "Pratham",
//     age: 24,
//     city: "America"
// };
// person.city = "New York";
// person.country = "United States";
// console.log(person);

// // Function examples
// function rolldice() {
//     let rand = Math.floor(Math.random() * 6) + 1;
//     console.log(rand);
// }
// rolldice();

// // Function with arguments
// function printInfo(name, age) {
//     console.log(`${name}'s age is ${age}.`);
// }
// printInfo("Pratham", 24);
// printInfo("Shradha", 24);

// // Sum of two numbers
// function sum(a, b) {
//     console.log(a + b);
// }
// sum(5, 7);
// sum(8, 7);
// sum(8, 8);

// // Average of three numbers
// function calavg(a, b, c) {
//     let avg = (a + b + c) / 3;
//     console.log(avg);
// }
// calavg(3, 3, 3);

// // Print multiplication table
// function printTable(n) {
//     for (let i = n; i <= n * 10; i += n) {
//         console.log(i);
//     }
// }
// printTable(8);

// // Return sum of 1 to n
// function getSum(n) {
//     let sum = 0;
//     for (let i = 1; i <= n; i++) {
//         sum += i;
//     }
//     return sum;
// }

// // Concatenate string array
// let strArr = ["hi", "how are you", "WFH", "5"];
// function concat(strArr) {
//     let result = "";
//     for (let i = 0; i < strArr.length; i++) {
//         result += strArr[i];
//     }
//     return result;
// }

// // Higher order functions
// function multipleGreet(func, count) {
//     for (let i = 1; i <= count; i++) {
//         func();
//     }
// }
// let greet = function () {
//     console.log("Hello");
// };
// multipleGreet(greet, 12);

// // Higher order function returns
// function oddEvenTest(request) {
//     if (request == "odd") {
//         return function (n) {
//             console.log(!(n % 2 == 0));
//         };
//     } else if (request == "even") {
//         return function (n) {
//             console.log(n % 2 == 0);
//         };
//     } else {
//         console.log("wrong input");
//     }
// }
// let request2 = "even";

// // Calculator object with methods
// const calculator = {
//     add: function (a, b) {
//         return a + b;
//     },
//     sub: function (a, b) {
//         return a - b;
//     },
//     mul: function (a, b) {
//         return a * b;
//     },
//     div: function (a, b) {
//         return a / b;
//     }
// };

// // Example to find elements larger than a number
// let arr = [5, 2, 4, 9, 8, 7, 6, 2, 1];
// let numCheck = 5;
// function getElements(arr, numCheck) {
//     for (let i = 0; i < arr.length; i++) {
//         if (arr[i] > numCheck) {
//             console.log(arr[i]);
//         }
//     }
// }
// getElements(arr, numCheck);


// let arr =[1,2,3,9,8,7,6,5,4];
// let num = 2;

// function getElements (arr,num){
//     for (let i = 0; i<arr.length; i++){
//         if(arr[i] > num ){
//             console.log(arr[i]);
//         }
//     }
// }getElements (arr, num);


//apnese same ques 
// let arr = [5,4,6,9,8,7,2,3,1];
// let num = 1;

// function bigElement ( arr, num){
// for (let i = 0; i <arr.length; i++){
//  if(arr[i]>num){
// console.log(arr[i]);
//  }
// }
// }bigElement( arr, num);

//js function to extract unique characters from a string 

// let str = "abcdabcdefgggh";

// function getUnique(str){
//     let ans = "";
// for (let i = 0; i<str.length; i++){
// if (ans.indexOf(str[i]) == -1){
//     ans+= str[i];
// }
// }
// return ans;
// }
// getUnique(str);


// khud se same question duplicate htane ke liye 

// let str = "1234567895544412223333";


// function uniqueNum (str){
    
// let ans = "";

//     for (let i = 0; i<str.length; i++){
//         if (ans.indexOf(str[i])==-1 ){
//         ans +=str[i];
//         }
//     } return ans;
// } uniqueNum (str);

//q1 phirse apne liye

// let arr = [1,2,3,5,4,6,7,8,9,10,12,11,15];

// let num = 5;

// function bigElement (arr, num){
//     for (let i = 0; i < arr.length; i++){
//         if (arr[i]> num){
//             console.log(arr[i]);
//         }
//     }
// }bigElement (arr, num);

// longest country name as output

// let country = ["Australia","Germany","UnitedStatesofAmerica"];

// function bigCountryName (country){
//      let ansIdx = 0;
//     for (let i = 0; i < country.length; i++){
//         let ansLen = country [ansIdx].length;
//          let currLen = country [i].length;
//         if(currLen>ansLen){
//             ansIdx = i;
//         }
//     } return country [ansIdx];
// }
// bigCountryName (country);

//Write a JavaScript function to count the number of vowels in a String argument.

// let str = "apnacollege";

// function countVowels(str) {
// let count = 0;
// for (let i = 0; i < str.length; i++){
//     if(
//         str.charAt (i)=="a" ||
//         str.charAt (i)=="e" ||
//         str.charAt (i)=="i" ||
//         str.charAt (i)=="o" ||
//         str.charAt (i)=="u" 
//     ) {
//         count++;
//     }
// }
// return count; 
// } 

// generate a random no within a range (start, end)

// let start = 100;
// let end = 200;

// function generateRandomNumber(start, end){
//     let diff = end -  start;
//     return Math.floor(Math.random()*diff)+start;
// }

// Chapter 7

// "this" Keyword uses

// const student = {
//     name: "Pratham",
//     age : 23,
//     eng : 24,
//     hin : 45,
//     math : 98,
//     getAvg() {
//       let avg = (this.eng + this.hin + this.math) / 3;
//         console.log(`${this.name} got avg marks = ${avg}`);
//     }
// }

//try and catch 

// console.log("Hey Pratham");
// console.log("How are you");
// try {
//     console.log(a);
// } catch{
// console.log ("a Defined hi nhi kia batao bhaiiii")
// }
// console.log("How are you bhaiiiii");
// console.log("bolo bolo bhai");

// arrow function 

// const sum = (a, b) => {console.log(a+b);}

// const cube = (n) => {
//     return n*n*n;
// }

// const power =(a,b)=>{
//     return a ** b;
// }

//Implicit return

// const mul = (a,b)=>(
//     a*b
// );

// const sum = (a,b) => a+b;


// Set time out

// console.log("Hi! There");
// setTimeout(() => {
//     console.log("Apna College");
// }, 10000);

// console.log("Welcome to");

//set interval

// let id = setInterval(()=>{
//     console.log("Apna College");
//     }, 3000);
//     console.log(id);

//     let id2 = setInterval(()=>{
//         console.log("Shradha Ma'am");
//     }, 4000);
//     console.log(id2); // rokhne k liye clearInterval(id); in console.


// This with Arrow function 

// const student = {
//     name : "Pratham",
//     marks : 94,
//     prop: this, // global scope
//     getName: function(){
//         console.log(this);
//         return this.name;
//     },

//     getMarks: ()=>{
//          console.log(this); //parent's scope ==> window scope
//         return this.marks;
//     },
//     getInfo1: function(){
//         setTimeout(()=>{
// console.log(this); //student 
//         }, 2000);
//     },
//      getInfo2: function(){
//         setTimeout(function(){
// console.log(this); //window
//         }, 2000);
// },
// };

//qs 1

// write an arrow function that returns the square of a number 'n'

// const square = (n)=> {
//     return n*n;
// };

//qs 2 

// write a function that prints "Hello World" 5 times at intervals of 2s each.

// let id = setInterval (() => {
//     console.log("Hello World");
// }, 2000);
// setTimeout (()=>{
//     clearInterval(id);
// }, 10000);

//js part 7 qs 1

// const arrayAverage = (arr) => {
//     let total = 0;
//     for (let number of arr){
//         total += number;
//     } return total / arr.length
// };
//        let arr = [1,2,3,4,5,6,7];
//        console.log(arrayAverage(arr));

// qs 2

// let num = 4;
// const IsEven =(num) => num % 2 == 0;

//qs 3

// const object =  {
//     message:'Hello,World!',
//     logMessage(){
//         console.log(this.message);

//     }
// };
// setTimeout(object.logMessage,1000);

// array method => forEach

// let arr = [
//     {
//         name: "Pratham",
//         marks: 98,
//     },
//     {
//         name : "Manshi",
//         marks : 99,
//     }, 
//     {
//         name : "Shradha",
//         marks : 100,
//     },
// ];

// arr.forEach((student)=>{
// console.log(student.name); // arr.foreach
// });

// let gpa = arr.map((el)=>{
//     return el.marks /10; // map 
// });

// Reduce

// let nums = [1,2,3,4];

// let finalVal = nums.reduce ((res, el)=>{
//     console.log(res);
//     return res + el;
// });
// console.log(finalVal); // output 1,3,6,10 every step show how to come final val

// let finalVal = nums.reduce ((res, el)=> res + el);
// console.log(finalVal);       // output 10 no step show only result

// let arr = [1,2,3,4,10,5,6,7,8,9];

// let min = arr[0];

// for (let i = 0; i <arr.length; i++){
//     if(min>arr[i]){
//         min = arr [i];
//     }
// } 
// console.log(min);

// let arr = [1,2,3,5,4,5,7,8,9,11];
//  console.log(arr.reverse()); // shortcut method

// let newArr = [];

// for (let i = arr.length-1; i >= 0; i--){
//     newArr.push(arr[i]);
// } console.log(newArr); // normal loop method 

// reduce function find max value

// let arr = [1,2,3,5,4,5,7,8,9,11];

// let result = arr.reduce((max, el)=>{
//      if (max<el){
//         return el;
//      } else{
//         return max;
//      }
// });

// all no is multiple of 10 or not

// let num = [ 20,300,30,40,50,60,70,80,90,10,120,150];

// let ans = num.every((el)=>
//     el%10 ==0);                            // divisble by 10
// console.log(ans);


// function getMin(num){
// let min = num.reduce((min, el)=>{
//     if (min< el){
//         return min;
//     }else{                                  // Find any minimum array
//         return el;
//     }
// });
// return min;
// }

//Default Parameters

// function sum (a, b = 3){
//     return a+b;
// }

// spread 

// let arr = [2,1,6,5,4,-1];
// Math.min(...arr);

//  console.log(..."apna  college");

//Destructuring 

// let names = ["Pratham", "Aman", "Aryan", "Ayush"];

// // let winnerUp = names[0];         ishi ko easy m likh skte
// // let Second = names [2];

// let [winner, runnerup]= names;
// console.log (winner, runnerup);  

//qs java 8

//q1

// let arr = [1,2,3,4,5,6,7,8,9];

// let square = arr.map((el)=>
//         el * el
// );
// let sum = square.reduce((res, el)=> 
//         res + el
// );
// let avg = (sum / arr.length );

// console.log (square);
// console.log(sum);
// console.log(avg);

//q2

// let arr = [1,2,3,4,5,6];

// let double = arr.map((el) => {
//     return el + 5;
// });
// console.log(double);

//qs 3

// let arr = ["aman", "bob", "cat", "dog", "egg"];

// let newArr = arr.map((el)=>{
//         return el.toUpperCase();
// });

// console.log(newArr);

//qs 4

// const doubleAndReturnArgs = (arr, ...args) => [
//     ...arr, ...args.map((num) => num * 2),
//     ];

// console.log(doubleAndReturnArgs([1,2,32],4,5,22));
// console.log(doubleAndReturnArgs([1,3,5],75,2));

//or qs 4

// function doubleAndReturnArgs (arr, ...args){
//     return [
// ...arr, ...args.map((num) => num * 2),
//     ];
// }
// console.log(doubleAndReturnArgs([1,2,32],4,5,22));
// console.log(doubleAndReturnArgs([1,3,5],75,2));

//qs 5

// function mergeObject (obj1, obj2){
//     return{...obj1, ...obj2};                                                
// }
// let obj1 = {a: 1, b : 2};
// let obj2 = {b: 3, c: 4};

// console.log(mergeObject(obj1, ob2));

//Now Starting DOM.

