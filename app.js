//Javascript basics

console.log("Hello");
console.log("How are you!");
document.getElementById("myH1").textContent = "Hello, Developer!";
document.getElementById("myP").textContent =
  "How are you Patrick welcome to my website.";
document.getElementById("myH1").style.color = "red";

//Variables - cannot have the same name.

//variable declaration

//assignment

//datatypes

/*
let x = 100;
let y = "Patrick";

console.log(x);
console.log(y);
let price = 10.99;
console.log(price);

//ways of writing code with variables
console.log("How are you! " + y + " You bought goods for " + price+" ksh.");
console.log(`How are you! ${y} you bought goods worth, ${price} ksh. `);
document.getElementById("myP").textContent = `How are you! ${y} you bought goods worth, ${price} ksh. `;
document.getElementById("myH1").textContent = 'Hello '+ y;

//booleans
let online = false;
console.log(`${y} is online: ${online}.`);
let forSale = false;
console.log(`Hello ${y}! Is this car for sale? ${forSale}`)
*/
let fullName = "Patrick Ndung'u";
let age = 22;
// Studentis = "yes";
document.getElementById("p1").textContent = `Your name is: ${fullName}`;
document.getElementById("p2").textContent = `You are ${age} years old.`;
document.getElementById("p3").textContent = `Enrolled in school:`;

//Arithmetic operators

let students = 30;
//students = students + 10;
//students = students - 4;
//students = students * 4;
//students = students / 2;
//students = students ** 2; --power
//students = students % 2; ----modulus extra

//SIMPLER WAY

//students +=2;
//students **=2
//students /=2;
//students %=7;

//students ++;
//students--;

console.log(students);

//OPERATOR PRECEDENCE
/* FLOW
   blacket > exponents/power > multiplacation & div &modulus
   >add/subtract
*/
let result = 1 + 2 * 3 + 8 / 2 - 2 ** 2;
console.log(result);

//Accepting user input

//Two ways ---1.window prompt
//let userName  = window.prompt("Whats your name: ");
//console.log(userName);

//  2.html textbox
let myAge;
let fullText;
let birthDay;
let gender;
let course;
let myYears;

document.getElementById("myBtn").onclick = function () {
  //GREETINGS

  fullText = document.getElementById("myName").value;
  document.getElementById("myH1").textContent = `Welcome ${fullText}!`;
  document.getElementById("myP").textContent =
    `How are you ${fullText}! Welcome to my website.`;

  //COUNTING AGE

  birthDay = document.getElementById("myAge").value;
  myYears = 2026 - birthDay;
  document.getElementById("p1").textContent = `You are ${myYears} old!`;

  //GENDER
  gender = document.getElementById("myGender").value;
  document.getElementById("p2").textContent =
    `Its a pleasure to have a ${gender} here!`;

  //COURSE STUDY DECRALATION
  course = document.getElementById("myCourse").value;
  document.getElementById("p3").textContent =
    `You enrolled for ${course} degree.`;
};

//Type conversion - change the datatype of a value to another

//let years = window.prompt("How old are you?");
//years =Number(years);
//years += 1;
//console.log(years);
/*let y = "";
let x = "";
let z = "";
x = Number(x);
y = String(y);
z = Boolean(z);
console.log(x, typeof x);
console.log(y);
console.log(z);
*/

//CONSTANTS - Variables that cannot be changed

const PI = 3.14159;
let radius;
let circumference;
radius = Number(radius);
document.getElementById("calculate").onclick = function () {
  radius = document.getElementById("radius").value;
  circumference = PI * 2 * radius;
  circumference = Math.round(circumference);
  document.getElementById("circumference").textContent =
    `The cicumference = ${circumference}`;
};

//COUNTER PROGRAM
const decreaseBtn = document.getElementById("decreaseBtn");
const resetBtn = document.getElementById("resetBtn");
const increaseBtn = document.getElementById("increaseBtn");
const countLabel = document.getElementById("countLabel");
let count = 0;

increaseBtn.onclick = function () {
  count++;
  countLabel.textContent = count;
};
decreaseBtn.onclick = function () {
  count--;
  countLabel.textContent = count;
};
resetBtn.onclick = function () {
  count = 0;
  countLabel.textContent = count;
};

//MATH = Built in object that gives a collection of properties and methods
let x = 45;
let y = 2;
let z;
//z = Math.round(x);
//z = Math.floor(x);
//z = Math.ceil(x);
//z = Math.trunc(x);
//z = Math.pow(x, y);
//z = Math.sqrt(81);
//z = Math.log(2);
//z = Math.sin(x);
//z = Math.max(x, y);
//z = Math.min(x, y);
//console.log(z);

//RANDOM NUMBER GENERATOR
//const min = 10;
//const max = 50;
//let num = Math.ceil(Math.random()* (max - min));
//console.log(num);

//rollimg a dice
const myButton = document.getElementById("generate");
const mylabel1 = document.getElementById("mylabel1");
const mylabel2 = document.getElementById("mylabel2");
const mylabel3 = document.getElementById("mylabel3");
const min = 1;
const max = 6;
let randomNumber1;
let randomNumber2;
let randomNumber3;

myButton.onclick = function () {
  randomNumber1 = Math.floor(Math.random() * max) + min;
  randomNumber2 = Math.floor(Math.random() * max) + min;
  randomNumber3 = Math.floor(Math.random() * max) + min;
  mylabel1.textContent = `${randomNumber1}`;
  mylabel2.textContent = `${randomNumber2}`;
  mylabel3.textContent = `${randomNumber3}`;
};

//IF STATEMENTS - IF A CONDITION IS TRUE , EXECUTE SOME CODE
//               IF NOT,DO SOMETHING ELSE.
//WRITEN AS IF(Condition){ What to be displayed}

//let time = 14;
// if(time < 12){
//   console.log("Good morning");
// }
// else{
//   console.log("Good afternoon");
// }
let isLearning = false;
if (isLearning) {
  console.log("I am learning!");
} else {
  console.log("Graduated!");
}

//NESTED IF STATEMENTS

let learnersAge = 22;
let licenced = true;

if (learnersAge >= 18) {
  if (licenced) {
    console.log("You can drive becoz you have a licence.");
  } else {
    console.log("You can drive but you must have a licence.");
  }
} else {
  console.log("You cannot Drive!");
}

//ELSEIF STATEMENTS

// let Age = 13;
// if(Age>=20){
//   console.log("You are an adult!");
// }
// else if(Age>=13){
//   console.log("You are a Teenager!");
// }
// else{
//   console.log("You are a child!");
// }
const mySubmit = document.getElementById("mySubmit");
const myText = document.getElementById("myText");
const paragraph = document.getElementById("paragraph");
mySubmit.onclick = function ageTester() {
  if (myText.value == "") {
    paragraph.textContent = `Please enter a valid age!`;
    paragraph.style.color = "red";
  } else if (myText.value <= 0) {
    paragraph.textContent = `Your age must be more than 0.`;
    paragraph.style.color = "red";
  } else if (myText.value >= 70) {
    paragraph.textContent = `You are ${myText.value} years.You are old enough to be grandparent.`;
    paragraph.style.color = "green";
  } else if (myText.value >= 18) {
    paragraph.textContent = `You are ${myText.value} years.You are an adult.`;
    paragraph.style.color = "purple";
  } else if (myText.value <= 10) {
    paragraph.textContent = `You are ${myText.value} years.You are still a minor.`;
    paragraph.style.color = "orangered";
  } else {
    paragraph.textContent = `You are ${myText.value} years.You are a Teenager.`;
    paragraph.style.color = "blue";
  }
};

//CHECKED PROPERTY IN JAVASCRIPT -  Determines the checked state of an
//              HTML checkbox or radio button element

const myCheckBox = document.getElementById("myCheckBox");
const visaBtn = document.getElementById("visaBtn");
const masterCard = document.getElementById("masterCard");
const paypal = document.getElementById("paypal");
const submitCards = document.getElementById("submitCards");
const subResult = document.getElementById("subResult");
const paymentResult = document.getElementById("paymentResult");
submitCards.onclick = function () {
  if (myCheckBox.checked) {
    subResult.textContent = `Subscribed!`;
    if (visaBtn.checked) {
      paymentResult.textContent = `Paid through visa.`;
    } else if (masterCard.checked) {
      paymentResult.textContent = `Paid through Master Card.`;
    } else if (paypal.checked) {
      paymentResult.textContent = `Paid through Paypal.`;
    }
  } else {
    subResult.textContent = `Not Subscribed!`;
  }
};

//TERNARY OPERATOR - a Shortcut to if{} and else{}
//    Statements that helps to assign a variable based
//    on a condition ? codeIfTrue : codeIfFalse;

let myStatusAge = 18;
let message = myStatusAge >= 18 ? "You are an adult" : "You are a minor";
console.log(message);

let purchase = 10;
let discount = purchase >= 100 ? "discount is 10%" : "no discount";
console.log(discount);

//SWITCH - Can be an efficient to many else if statements
//Break is used to stop the code from repetition
// USE switch(value) when comparing the value if you have one thing and want to know what it is
// USE switch (true) test conditions that is if u are using cases like > <=
let day = 1;
switch (day) {
  case 1:
    console.log("It is Monday");
    break;
  case 2:
    console.log("It is Tuesday");
    break;
  case 3:
    console.log("It is Wednesday");
    break;
  case 4:
    console.log("It is Thursday");
    break;
  case 5:
    console.log("It is Friday");
    break;
  default:
    console.log(`${day} is not a day`);
}
let core = 6;
let grade;
switch (true) {
  case core >= 75:
    grade = "A";

  case core >= 65:
    grade = "B";

  default:
    grade = "F";
}
console.log(grade);

//STRING METHODS

let userName = "Patrick";

// console.log(userName.charAt(0));
// console.log(userName.indexOf("c"));
// console.log(userName.lastIndexOf("c"));
// console.log(userName.length);
// console.log(userName.trim());
// console.log(userName.toUpperCase().trim());
//  console.log(userName.toLowerCase().trim());
// console.log(userName.trim().charAt(0).toUpperCase());
// console.log(userName.repeat(2));
// console.log(userName.startsWith(""));
// console.log(userName.endsWith(" "));
// console.log(userName.includes("  "));
// console.log(userName.padStart(15,0));
// console.log(userName.padEnd(15,0));

if (userName.startsWith(" ")) {
  console.log("Your username cant begin with a space.");
} else {
  console.log(userName);
}
let phoneNumber = "123-456-7890";
phoneNumber = phoneNumber.replaceAll("-", "");
console.log(phoneNumber);
if (phoneNumber.indexOf("0") == 0) {
  console.log("correct");
} else {
  console.log("Incorrect");
}

let nameChanger;
const greet = document.getElementById("greet");
const greetings = document.getElementById("greetings");

greet.onclick = function () {
  nameChanger = document.getElementById("nameChanger").value;
  if (nameChanger.toLowerCase().includes("pro")) {
    greetings.textContent = nameChanger.toLowerCase();
  } else {
    greetings.textContent = `Hello ${nameChanger}, You are not a Pro. `;
  }
};

///STRING SLICING  = Creating a substring from a portion
//                  of another string

//            string.slice(start, end)

const Fullname = "Patrick Ndung'u";

// let firstName = Fullname.slice(0,2);
// let lastName = Fullname.slice(8, 15);
// let firstChar = Fullname.slice(-1);
// let firstChar = Fullname.slice(-1);

let firstName = Fullname.slice(0, 4);
let lastName = Fullname.slice(Fullname.indexOf(" ") + 1); //to remove the space +1
console.log(lastName);
console.log(firstName);

const email = "pn654277@gmail.com";
let Username = email.slice(0, email.indexOf("@"));
let extension = email.slice(email.indexOf("@") + 1);
console.log(Username);
console.log(extension);

//METHOD CHAINING = Calling one method after another
//                  in one continuous line of code.

//.......NO METHOD CHAINING.......

// let myUserName = window.prompt("Enter your user name: ");
// myUserName = myUserName.trim();
// let letter = myUserName.charAt(0);
// letter = letter.toUpperCase();
// let extra = myUserName.slice(1);
// extra =  extra.toLowerCase();
// myUserName = letter + extra;
// console.log(myUserName);

//.........METTHOD CHAINING.....
// let myUserName = window.prompt("Enter your user name: ");
// myUserName = myUserName.trim().charAt().toUpperCase() + myUserName.trim().slice(1).toLowerCase();
// console.log(myUserName);

// LOGICAL OPERATORS = Used to combine or manipulate boolean values
//                     (true or false)

//                 AND = &&
//                 OR = ||
//                 NOT = !

// const temp = 20;
// if(temp <= 0 || temp > 30){
//   console.log("The temp is BAD");
// }
// else{
//   console.log("The temp is GOOD");
// }
const isSunny = false;
if (!isSunny) {
  console.log("It is cloudy");
} else {
  console.log("It is sunny");
}

//   = assignment operator
//  == comparison operator (compare if values are equal)
// === strict equality operator (compare if values & datatypes are equal)
//  != inequality operator
// !== strictly inequality operator

const pi = 3.14;

if (pi !== "3.14") {
  console.log("its not pi");
} else {
  console.log("its pi");
}

//WHILE LOOP = Repeat some code while some condition is true

let patrick;
// while(patrick ===  "" || patrick === null ){
//   patrick = window.prompt("Enter your Name");
// }
// do {
//   patrick = window.prompt("Enter your Name");
// } while (patrick === "" || patrick === null);
// console.log(`Hello ${patrick}`);

//PASSWORD TESTER

// let attempts = 3;
// let pin;
// do {

//   if (pin === "" || pin === null) {
//     pin = Number(window.prompt("Enter your pin: "));
//   }
//   else if (pin != 1234) {
//     pin = Number(window.prompt(`Enter your pin ${attempts} attempts remaining: `));
//     if (attempts >= 0 && attempts < 2) {
//       alert("Account locked!");
//     }
//   }

//   attempts -= 1;
// } while (attempts > 0);
// if (pin === 1234) {
//   alert("Access granted!");
// }

//FOR LOOP = repeat some code a limited amount of time

for (let i = 1; i <= 10; i++) {
  if (i % 2 == 0) {
    console.log(`${i} - Even`);
    // continue;
    // break;
  } else {
    console.log(`${i} - Odd`);
  }
}

//ATM SECURITY CHALLENGE

// const username = "patrick";
// const password = "1234";
// let attempts = 0;
// let user;
// let userpassword;
// let balance = 10000;
// let menutest = true;
// let login;
// while (attempts < 3 || login == false) {
//   user = window.prompt("Enter your username");
//   userpassword = window.prompt("Enter your password");

//   if (user == "" || user == null) {
//     window.alert("Enter a valid name");
//   }
//   if (userpassword == "" || userpassword == null) {
//     window.alert("Enter a valid password");
//   }
//   else {
//     attempts += 1;
//     let attempt = 3 - attempts;
//     if (user != username || userpassword != password) {
//       window.alert(`Wrong username/password! ${attempt} Remaining.`);
//     }
//     else {
//       window.alert("Logged in!");
//       login = true;
//       break;
//     }
//   }

// }
// if (login) {
//   while (menutest) {
//     let menu = window.prompt("Select; 1 Check balance: 2 Withdraw: 3 Exit:");
//     if (menu == "" || menu == null) {
//       let menu = window.prompt("Select; 1 Check balance: 2 Withdraw: 3 Exit:");
//     }
//     else if (menu == "1") {
//       window.alert(`${balance}`);
//       break;
//     }
//     else if (menu == "2") {
//       let withdraw = Number(window.prompt("Enter amount you want to withdraw: "));
//       if (isNaN(withdraw) || withdraw == "") {
//         window.alert("Enter a valid amount");
//       }
//       else if (withdraw > balance) {
//         window.alert("Insufficient funds");
//         break;
//       }
//       else {
//         let bal = balance - withdraw;
//         window.alert(`You have successfully withdraw ksh ${withdraw}. Your balance is ksh ${bal}.`);
//         break;
//       }
//     }
//     else if (menu == "3") {
//       break;
//     }
//   }
// }

//FUNCTIONS  = A section of reusable code.
//             Declare code once, use it whenever you want.
//             Call the function to execute that code.

// function happyBirthday(name,years){
//   console.log(`Happy birthday to ${name}!`);
//   console.log(`You are ${years} years old!`);
//   console.log(`Happy birthday to ${name}!`);
//   console.log("Happy birthday dear you!");
// }

// happyBirthday("Patrick",22);
// happyBirthday("Oscar",50);

//Return keyword

// function add(x, y) {
//   let result = x + y;
//   // console.log(result);
//   return result;
// }
// add(50,90);
// console.log(add(2, 3));

// function minus(x,y){
//   return x-y;
// }
// function multiplacation(x,y){
//   return x * y;
// }
// console .log(multiplacation(5,2));

function even(email) {
  let message;
  if (email.includes("@")) {
    message = "Valid Email.";
  } else {
    message = "Invalid email";
  }
  return message;
}
console.log(even("Patr@"));

function grad(marks) {
  let grade;
  if (marks > 100) {
    grade = "Invalid marks";
  } else if (marks >= 80) {
    grade = "A";
  } else if (marks >= 70) {
    grade = "B";
  } else if (marks >= 60) {
    grade = "C";
  } else if (marks >= 50) {
    grade = "D";
  } else {
    grade = "F";
  }
  return grade;
}
console.log(grad(50));

function multiply(x) {
  let result;
  let output = "";
  for (let i = 1; i <= 5; i++) {
    result = i * x;
    output += `${i} x ${x} = ${result}\n`;
  }
  // console.log(`${i} x ${x} = ${result}`);
  // console.log(result);
  return output;
}
console.log(multiply(5));

//VARIABLE SCOPE  = where a variable is recognized and
//                  accessible (local vs global)

function func1() {
  let x = 1;
  console.log(x);
}
function func2() {
  let x = 2;
  console.log(x);
}
func2();

//temp convertor

const textBox = document.getElementById("textBox");
const radioBtn1 = document.getElementById("radioBtn1");
const radioBtn2 = document.getElementById("radioBtn2");
const answer = document.getElementById("answer");
let calc;
function convert() {
  if (radioBtn1.checked) {
    calc = Number(textBox.value) + 273;
    answer.textContent = calc.toFixed(1) + ` K`;
  } else if (radioBtn2.checked) {
    calc = Number(textBox.value) - 273;
    answer.textContent = calc.toFixed(1) + `\u00B0 C`;
  } else {
    answer.textContent = "Select a unit";
  }
}

// ATM ANALYZER

const balanceAtm = document.getElementById("balanceAtm");
const withdrawAtm = document.getElementById("withdrawAtm");
const depAtm = document.getElementById("depAtm");
let isSent = true;
let blc = 10000;
let withd;
let dep;
function user_service() {
  while (isSent) {
    if (!balanceAtm.checked && !withdrawAtm.checked && !depAtm.checked) {
      window.alert("You did not select anything.");
      break;
    } else if (withdrawAtm.checked) {
      withd = Number(window.prompt("Enter amount you want to withdraw"));
      if (isNaN(withd) || withd == "") {
        withd = Number(window.prompt("Enter a valid amount"));
        if (withd > blc) {
          let insuf = window.prompt(
            "Insufficient funds press 1.Continue 2.exit",
          );
          if (insuf == "1") {
            continue;
          } else {
            break;
          }
        } else {
          blc -= withd;
          window.alert(`Withdrawal successful. Your balance is ${blc}`);
          break;
        }
      } else if (withd > blc) {
        let insuf = window.prompt("Insufficient funds press 1.Continue 2.exit");
        if (insuf == "1") {
          continue;
        } else {
          break;
        }
      } else {
        blc -= withd;
        window.alert(`Withdrawal successful. Your balance is ${blc}`);
        break;
      }
    } else if (depAtm.checked) {
      dep = Number(window.prompt("Enter amount to deposit"));
      blc += dep;
      window.alert(`Your balance is ${blc}`);
      break;
    } else {
      window.alert(`Your balance is ${blc}`);
      break;
    }
  }
}

//ARRAYS = a variable like structure that can hold more than 1 value

let fruit = ["apple", "orange", "banana"];
// fruit.push("coconut"); = adding an item to the end
// fruit.pop();  = remove the last item
// fruit.unshift("mango"); add item in the beginning
// fruit.shift(); = remove the first item in the array

// let numFruit  = fruit.length;
// let index = fruit.indexOf("orange");

// fruit.sort().reverse();

//SPREAD OPERATOR  = ... allows an iterable such as an
//                   array or string to be expanded into separate
//                   elements (unpacks the elements)

// let letters = [...user].join("-");
// let numbs = ["apple", "banana", "orange"];
// let maximum = Math.max(...numbs);
// let minimum = Math.min(...numbs);
// let vegns = ["sukuma", "cabbage", "tomato"];
// let newFruits = [...numbs, ...vegns];
// console.log(newFruits);

let sum = 0;
let allTogether;
function analyzer(sales) {
  for (let i = 0; i < sales.length; i++) {
    sum += sales[i];
  }
  let maxim = Math.max(...sales);
  let minim = Math.min(...sales);
  let av = sum / sales.length;
  allTogether = [sum, maxim, minim, av];
  return allTogether;
}
analyzer([100, 200, 500, 800]);
console.log(`Total sales = ${allTogether[0]}.`);
console.log(`Highest sales = ${allTogether[1]}.`);
console.log(`Lowest sales = ${allTogether[2]}.`);
console.log(`Average sales = ${allTogether[3]}.`);

//REST PARAMETER  = (...rest) allow a func work with a variable
//                  number of arguments by bundling them into an array

//                 spread = expands an array into separate elements
//                 rest   = bundles separate elements into an array

// function openFridge(...foods){
//   console.log(...foods);
// }

// const food1 = "pizza";
// const food2 = "Hotdog";
// const food3 = "rice";
// const food4 = "chips";

// openFridge(food1,food2,food3,food4);

function combineString(...names) {
  return names.join(" ");
}
const completeName = combineString(
  "Mr",
  "Patrick",
  "Ngunjiri",
  "Ndung'u",
  "123",
);
console.log(completeName);

//SHOP REVENUE CALCULATOR

let high;
let lower;
let numberSales = 0;
function calculateRevenue(...revenue) {
  let totalRevenue = 0;
  high = revenue[0];
  lower = revenue[0];
  for (let rev of revenue) {
    totalRevenue += rev;
    numberSales++;
    // high = Math.max(...revenue);
    // lower = Math.min(...revenue);

    if (rev > high) {
      high = rev;
    }
    if (rev < lower) {
      lower = rev;
    }
  }
  const reven = [totalRevenue, high, lower, numberSales];
  return reven;
}

const calculated = calculateRevenue(500, 1200, 300, 200, 50);
const calculat = calculateRevenue(100, 250, 400, 150, 600);
console.log(...calculated);
console.log(...calculat);

// RANDOM PASSWORD GENERATOR
function generatePassword(
  length,
  includeLowerCase,
  includeUpperCase,
  includeNumbers,
  includeSymbols,
) {
  const lowerCase = "abcdefghijklmnopqrstuvwxyz";
  const UpperCase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const numberChars = "1234567890";
  const symbols = "!@#$%^&*()_+?";

  let allowedChars = "";
  let passwrd = "";
  allowedChars += includeSymbols ? symbols : "";
  allowedChars += includeLowerCase ? lowerCase : "";
  allowedChars += includeUpperCase ? UpperCase : "";
  allowedChars += includeNumbers ? numberChars : "";

  if (length <= 0) {
    return "(Password length must be at least 1)";
  }
  if (allowedChars.length === 0) {
    return "Atleast one set of characters needs to be selected";
  }
  for (let i = 0; i < passwordLength; i++) {
    const randomIndex = Math.floor(Math.random() * allowedChars.length);
    passwrd += allowedChars[randomIndex];
  }
  return passwrd;
}
const passwordLength = 12;
const includeLowerCase = true;
const includeUpperCase = true;
const includeNumbers = true;
const includeSymbols = true;
const generated = generatePassword(
  passwordLength,
  includeLowerCase,
  includeUpperCase,
  includeNumbers,
  includeSymbols,
);

console.log(`Generated password: ${generated}`);

// Callback =  a function that is as an argument
//             to another function.

//             used to handle asynchronous operations:
//                    1.Reading a file
//                    2.Network  requests
//                    3.Interacting with databases

adding(displayPage, 9, 4);

function adding(Callback, x, y) {
  let add = x + y;
  Callback(add);
}
// function displayConsole(add) {
//   console.log(add);
// }
function displayPage(add) {
  document.getElementById("add").textContent = add;
}

//foreach()  = method used to loop through elements of an array
//             and applya a specified function (callback) for each element.

//             array.foreach(callback)
//             element,index, array are provided

// let numbers = [1, 2, 3, 4, 5];

// // numbers.forEach(double);
// numbers.forEach(square);
// numbers.forEach(display);

// function double(element, index, array) {
//   array[index] = element * 2;
// }
// function triple(element, index, array) {
//   array[index] = element * 3;
// }
// function square(element, index, array) {
//   array[index] = Math.pow(element,4);
// }

// function display(element) {
//   console.log(element);
// }

let tunda = ["apple", "hoho", "orange", "banana"];

tunda.forEach(upper);
tunda.forEach(show);

function show(element) {
  console.log(element);
}
function upper(element, index, array) {
  array[index] =
    element.charAt(0).toUpperCase() + element.slice(1).toLowerCase();
}

const productArray = [
  { name: "Keyboard", price: 45000, sold: 2 },
  { name: "mouse", price: 800, sold: 10 },
  { name: "headphones", price: 2000, sold: 3 },
  { name: "usb", price: 1000, sold: 1 },
];

let totalCalc = 0;
let highSales = 0;
let lowerSales = 0;
function shw(sale) {
  let upperName = sale.name.charAt(0).toUpperCase() + sale.name.slice(1);
  let arrayAdd = sale.price * sale.sold;
  let sms;
  if (arrayAdd > 10000) {
    sms = "High";
    highSales++;
  } else {
    sms = "low sales";
    lowerSales++;
  }
  totalCalc += sale.price * sale.sold;
  let toDisplay = upperName + " = " + arrayAdd + " - " + sms;
  console.log(toDisplay);
}
productArray.forEach(shw);
console.log("Total sales: " + totalCalc);
console.log("Lower sales: " + lowerSales);
console.log("High Sales: " + highSales);

// MAP   = accepts a callback and applies that function
//         to each element of an array, then return the new array.

// const numb = [1, 2, 3, 4, 5];

// function sqr(element){
//   return Math.pow(element, 2);
// }
// function cube(element){
//   return Math.pow(element, 3);
// }
// const sqrNumbers = numb.map(sqr);
// const cubic = numb.map(cube);

// console.log(...sqrNumbers);
// console.log(...cubic);

// const dates = ["2024-1-22", "2020-3-22", "2025-12-2", "2026-8-12"];

// function formatDates(element){
//   const parts = element.split("-");
//   console.log( `${parts[1]}/${parts[2]}/${parts[0]}`);
// }

// const formated = dates.map(formatDates);
// dates.forEach(formatDates);

// CHALLENGE 1

const itemPrices = [500, 1200, 800, 2500, 1000];

function increasePrice(element) {
  return element + element * (10 / 100);
}
function showPrice(element) {
  console.log(element);
}
const incPrice = itemPrices.map(increasePrice);
itemPrices.forEach(showPrice);
console.log(incPrice);

// CHALLENGE 2

const studentGrade = [
  { name: "patrick", marks: 78 },
  { name: "Brian", marks: 89 },
  { name: "kelvin", marks: 32 },
  { name: "John", marks: 64 },
];

// function getGrade(mark) {
//   if (mark.marks > 10) {
//     return "High";
//   }
// }

// function fullReport(mark){
//   let grading = getGrade(mark);
//   console.log(mark.marks + grading);
// }

// Filter() = creates a new array by filtering
//            out elements.

const ages = [16, 17, 18, 18, 19, 20, 60];

let old = ages.filter(isAdult);
console.log(old);
function isAdult(element) {
  return element >= 19;
}

const words = ["apple", "orange", "banana", "pineaple"];

const wordsLngt = words.filter(wordLength);
console.log(wordsLngt);

function wordLength(word) {
  return word.length > 5;
}

// Filter passing the students challenge

const filterStudents = [
  { name: "patrick", marks: 78 },
  { name: "Brian", marks: 89 },
  { name: "kelvin", marks: 32 },
  { name: "John", marks: 64 },
];

function highMarksStudents(student) {
  return student.marks > 50;
}
function passedStudents(student) {
  let passStudent = highMarksStudents(student.marks);
  console.log(passStudent.length);
}

const bestStudents = filterStudents
  .filter(highMarksStudents)
  .map((student) => student.marks);
console.log(bestStudents);

// Affordable prices

const products = [
  { name: "Keyboard", price: 2500, sold: 2 },
  { name: "Piano", price: 3500, sold: 4 },
  { name: "Guitar", price: 1000, sold: 1 },
];

const affording = products
  .filter(afford)
  .map((product) => product.price + " = " + product.name.toUpperCase());
console.log(affording);

function afford(product) {
  if (product.price < 3000) {
    return true;
  }
}
console.log(affording.length);

// marks analyzer

const studentsMarks = [23, 67, 90, 45, 81, 38, 72, 55];

function isHighMark(mark) {
  if (mark >= 70) {
    return true;
  }
}
const passMark = studentsMarks.filter(isHighMark);
console.log(passMark);

//reduce ()   = reduce the elements of an array
//              to a single value

const shopping = [200, 500, 700, 100, 50];
const totalShopping = shopping.reduce(sumShopping);
console.log(totalShopping.toFixed(2));

function sumShopping(previous, next) {
  return previous + next;
}

const numberGrades = [80, 55, 56, 25, 89];
const maxGrade = numberGrades.reduce(meanGrade);
console.log(maxGrade);
function meanGrade(accumulator, element) {
  return Math.max(accumulator, element);
}

//complete perfomanse analyzer

const studentDetails = [
  { name: "patrick", marks: 78 },
  { name: "Brian", marks: 89 },
  { name: "kelvin", marks: 32 },
  { name: "John", marks: 64 },
];

function highestStudent(student) {
  if (student.marks >= 50) {
    return true;
  }
}
const passedGuys = studentDetails
  .filter(highestStudent)
  .map((student) => student.name.toUpperCase());
console.log(passedGuys);

function marksArray(student) {
  return student.marks;
}
function addAll(prev, next) {
  return prev + next;
}

let getMarks = studentDetails.map(marksArray);
console.log(getMarks);
let summedMarks = getMarks.reduce(addAll);
console.log(summedMarks);
console.log(`Mean =  ${summedMarks / getMarks.length}`);

//Function expression   = a way to define function as values
//                        or variables

const hello = function () {
  console.log("Hello");
};
// hello();

// setTimeout(function(){
//   console.log("Hello");
// },3000);

const expNumbers = [1, 2, 3, 4, 5, 6, 7];

// const expSquare = expNumbers.map(function(element){
//   return Math.pow(element, 2);
// });
// console.log(expSquare);

// const cubing = expNumbers.map(function(element){
//   return Math.pow(element, 3);
// });
// console.log(cubing);

// const filterNumbers = cubing.filter(function(element){
//   return element % 2 === 0;
// });
// console.log(filterNumbers);

const reduceNumbers = expNumbers.reduce(function (element, next) {
  return element + next;
});
console.log(reduceNumbers);

// ARROW FUNCTIONS  = a concise way to write function expressions good for
//                    simple functions that you use only once
//                    (parameters)  => some code

const helloz = (name, age) => {
  console.log("Woza " + name);
  console.log(`You are ${age} years.`);
};
helloz("Patoz", 22);

// setTimeout(function(){
//   console.log("Still Moving!");
// },3000);

// setTimeout(() => console.log('Patrick go! go!'),3000);

const arrowNumbers = [1, 2, 3, 4, 5, 6];

const arrowFilter = arrowNumbers.filter((element) => element % 2 === 0);

console.log(arrowFilter);

const totalArrows = arrowNumbers.reduce((element, next) => element + next);
console.log(totalArrows);

//=========== OBJECT ORIENTED PROGRAMMING IN JAVASCRIPT =======

// OBJECTS  = A collection of related properties and/or methods
//            Can represent real world objects (people, products, places)
//            object = {key:value,
//                      function()}

const person1 = {
  firstPersonName: "Patrick",
  lastPersonName: "Ngunjiri",
  personAge: 22,
  isEmployed: true,
  sayHello: function () {
    console.log("H! I am " + this.firstPersonName);
  },
  eat: () => console.log("I am eating Rice"),
};
console.log(person1.firstPersonName);
person1.sayHello();
person1.eat();

const person2 = {
  firstPersonName: "Elijah",
  lastPersonName: "Ndung'u",
  personAge: 32,
  isEmployed: false,
  sayHello: function () {
    console.log("H! I am " + this.firstPersonName);
  },
};
console.log(person2.firstPersonName);
person2.sayHello();

//this  =  reference to the object where THIS is used
//         (the object depends on the immediate context)
//         person.name = this.name

const person3 = {
  name: "Patoz",
  food: "Githeri",
  drink: "Tea",
  sayHello: function () {
    console.log(`Hey I am ${this.name}`);
  },
  eat: function () {
    console.log(`I like eating ${this.food} and drinking ${this.drink}.`);
  },
};
const person4 = {
  name: "Otis",
  food: "Pizza",
  drink: "Tea",
  sayHello: function () {
    console.log(`Hey I am ${this.name}`);
  },
  eat: function () {
    console.log(`I like eating ${this.food} and drinking ${this.drink}.`);
  },
};
person3.sayHello();
person3.eat();
person4.eat();

// constructor  = special method for defining the
//                properties and methods of objects

// function Car(make,model,year,color){
//   this.make = make,
//   this.model = model,
//   this.year = year,
//   this.color = color,
//   this.drive = function (){console.log(`You drive ${this.make}`)}
// }

// const car1 = new Car("Ford","Mustang",2026,"blue");
// const car2 = new Car ("Benz","Mshw",2025,"Black");
// const car3 = new Car ("Dodge","Charger",2023,"Silver");
// const cars = [car1,car2,car3];
// const car4 = new Car("Ford","Mustang",2026,"blue");
// cars.push(car4);
// function displayCar(car){
// car.drive();
// }

// cars.forEach(displayCar);

// STUDENT CONSTRUCTOR

function Students(name, course, year, balance) {
  ((this.name = name),
    (this.course = course),
    (this.year = year),
    (this.balance = balance));
}
const student1 = new Students("Hebron", "Computer Science", 2, 10000);
const student2 = new Students("Tom", "BCOM", 3, 1500);
const student3 = new Students("Esther", "BICT", 4, 5000);

const allStudents = [student1, student2, student3];

function dispalyStudents(student) {
  console.log(
    `${student.name} => ${student.course} => Year: ${student.year} => Balance ${student.balance}`,
  );
}
allStudents.forEach(dispalyStudents);

//RIDES

function Ride(destination, fare, availableSeats) {
  ((this.destination = destination),
    (this.fare = fare),
    (this.availableSeats = availableSeats));
}

const ride1 = new Ride("Campus to Town", 5000, 1);
const ride2 = new Ride("Town to Campus", 600, 14);
const ride3 = new Ride("Campus to Cherika", 2000, 10);

const rides = [ride1, ride2, ride3];
function farePaid(ride) {
  return `${ride.destination} = ${ride.fare + 20}`;
}
const ridesFare = rides.map(farePaid);
console.log(ridesFare);

function checkPayment(student, riding) {
  if (student.balance >= riding.fare) {
    return `${student.name} Booking  Succesful`;
  } else {
    return `${student.name} Booking Not Succesful!`;
  }
}
console.log(checkPayment(student2, ride3));

function book(student, ride) {
  if (student.balance >= ride.fare && ride.availableSeats > 0) {
    let remBalance = (student.balance -= ride.fare);
    let seats = (ride.availableSeats -= 1);
    return `Hello ${student.name}! Booking succesful.Your balance is ${remBalance} and remaining seats are ${seats}.`;
  } else {
    if (student.balance <= ride.fare) {
      return `Hello ${student.name}! You have insufficient balance.`;
    } else {
      return `Hello ${student.name}! There are no seats available please wait the next bus.`;
    }
  }
}
console.log(book(student1, ride1));

// class = (ESG feature) provides a more structured and cleaner way to work with
//         object compared to traditional constructor functions
//         example static keyword,encupslation,inheritance

class Product {
  constructor(name, price) {
    this.name = name;
    this.price = price;
  }
  displayProduct() {
    console.log(`Name: ${this.name}`);
    console.log(`Price: ksh ${this.price.toFixed(2)}`);
  }
  calculateTotal(salesTax) {
    return this.price + this.price * salesTax;
  }
}
const tax = 0.05;

const product1 = new Product("Bike", 12000);
const product2 = new Product("Tyre", 1000);
product1.displayProduct();
product2.displayProduct();

const totalAmount = product2.calculateTotal(tax);
console.log(`Taxed price: ${totalAmount.toFixed(2)}`);

class Event {
  constructor(name, ticketPrice, availableTicket, ticketSold) {
    this.name = name;
    this.ticketPrice = ticketPrice;
    this.availableTicket = availableTicket;
    this.ticketSold = ticketSold;
  }
  buyTicket(customer) {
    if (
      customer.money >= this.ticketPrice * customer.ticketBought &&
      this.availableTicket >= customer.ticketBought
    ) {
      let remMoney = customer.money - this.ticketPrice * customer.ticketBought;
      let remTickets = this.availableTicket - customer.ticketBought;
      this.ticketSold += customer.ticketBought;
      console.log(
        `Successful bought ${customer.ticketBought} tickets for ${this.name}.`,
      );
      console.log(`Your balance is ${remMoney}`);
      console.log(
        `Tickets available: ${remTickets} and tickets sold are ${this.ticketSold}`,
      );
    } else {
      if (customer.money < this.ticketPrice * customer.ticketBought) {
        console.log("You have insufficient funds.");
      } else {
        console.log("No tickets available.");
      }
    }
  }
}

class Customer {
  constructor(name, money, ticketBought) {
    this.name = name;
    this.money = money;
    this.ticketBought = ticketBought;
  }
}

const event1 = new Event("Kesha", 1000, 20, 10);
const event2 = new Event("Crusade", 500, 20, 12);
const event3 = new Event("Party", 100, 30, 22);

const customer1 = new Customer("Hebron", 1200, 1);
const customer2 = new Customer("Tom", 2500, 2);
const customer3 = new Customer("Master", 20500, 15);

const events = [event1, event2, event3];

function displayTicket(ticket) {
  let remTickets = ticket.availableTicket - ticket.ticketSold;
  console.log(
    `${ticket.name} = ${ticket.ticketPrice} Remaining Tickets = ${remTickets}`,
  );
}

event2.buyTicket(customer2);
// event2.buyTicket(customer1);
// event2.buyTicket(customer3);

// events.forEach(displayTicket);

// function affordTickect(event, customer2) {
//   return customer2.money >= event.ticketPrice;
// }

// const getClients = events.filter(event => affordTickect(event, customer2));
// console.log(...getClients);

// function showEvents(event) {
//   return `Name: ${event.name} Ticket sold: ${event.ticketSold}`;
// }
// const ticketReport = events.map(showEvents);
//  console.log(ticketReport);

// function showInOrder(report) {
//   console.log(report);
// }
// ticketReport.forEach(showInOrder);

//STATIC = keyword that defines properties or methods that belong
//         to a class itself rather than the objects  created
//         from that class (class owns anything static, not the objects)

// class MathUtil {
//   static PI = 3.14159;
//   static getDiameter(radius) {
//     return radius * 2;
//   }
//   static getCircumference(radius) {
//     return 2 * this.PI * radius;
//   }
//   static getArea(radius) {
//     return this.PI * radius * radius;
//   }
// }
// console.log(MathUtil.getCircumference(14));
// console.log(MathUtil.getArea(14));
// console.log(MathUtil.getDiameter(14));
// console.log(MathUtil.PI);

class Users {
  static userCount = 0;
  constructor(userName) {
    this.userName = userName;
    Users.userCount++;
  }
  static getUserCount() {
    console.log(`There are ${Users.userCount} users.`);
  }
  sayHey() {
    console.log(`Hello my Username is ${this.userName}`);
  }
}

const user1 = new Users("Patrick");
const user2 = new Users("James");
const user3 = new Users("Patrick");
const user4 = new Users("James");

user1.sayHey();
Users.getUserCount();

console.log(user1.userName);
console.log(Users.userCount);

class Books {
  static totalBooks = 0;
  constructor(title, author, price) {
    this.title = title;
    this.author = author;
    this.price = price;
    Books.totalBooks++;
  }
  static showTotal() {
    console.log(Books.totalBooks);
  }
}

const book1 = new Books("Bembea", "John Sakaja", 250);
const book2 = new Books("Legends", "Austin", 300);
const book3 = new Books("Avengers", "Dj Afro", 150);
Books.showTotal();

const books = [book1, book2, book3];

function showBooks(book) {
  console.log(book.title + " = " + book.price);
}

function filterPrice(book) {
  return book.price > 250;
}
const expBooks = books
  .filter(filterPrice)
  .map((filterPrice) => filterPrice.title);
console.log(expBooks);
books.forEach(showBooks);

// Inheritance = allows a new class to inherit properties and methods from an existing
//               class (parent => child)
//               help in code reusability

class Animal {
  alive = true;
  eat() {
    console.log(`This ${this.name} is eating.`);
  }
  sleep() {
    console.log(`This ${this.name} is sleeping.`);
  }
}

class Rabbit extends Animal {
  name = "Rabbit";
  run() {
    console.log(`${this.name} can run.`);
  }
}
class Fish extends Animal {
  name = "Fish";
}
class Zebra extends Animal {
  name = "Zebra";
}

const rabbit = new Rabbit();
const fish = new Fish();
const zebra = new Zebra();

// console.log(rabbit.alive);
// rabbit.eat();
// zebra.sleep();
rabbit.run();

//super  = keyword is used to call the constructor or access the
//         properties and methods of a parent (supperclass)
//         super = the parent

class Animalia {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }
  move() {
    console.log(`${this.name} is ${this.age} years old.`);
  }
}
class Human extends Animalia {
  constructor(name, age, runSpeed) {
    super(name, age);
    this.runSpeed = runSpeed;
  }
  run() {
    super.move();
  }
}
class Chicken extends Animalia {
  constructor(name, age, flySpeed) {
    super(name, age);
    this.flySpeed = flySpeed;
  }
}
class Snake extends Animalia {
  constructor(name, age, crawlSpeed) {
    super(name, age);
    this.crawlSpeed = crawlSpeed;
  }
  run() {
    super.move();
  }
}

const human = new Human("Macharia", 23, 50);
const chicken = new Chicken("Hen", 1, 30);
const snake = new Snake("Python", 3, 70);
console.log(human.name);
console.log(human.age);
console.log(human.runSpeed);
snake.run();

//challenge

class Book {
  static totalBooks = 0;
  constructor(title, author, price, available) {
    this.title = title;
    this.author = author;
    this.price = price;
    this.available = true;
    Book.totalBooks++;
  }
  displayInfo() {
    console.log(
      `'${this.title}' book written by ${this.author} costs ${this.price}`,
    );
  }
}

class Ebook extends Book {
  constructor(title, author, price, available, fileSize, format) {
    super(title, author, price, available);
    this.fileSize = fileSize;
    this.format = format;
  }
  displayEbook() {
    super.displayInfo();
    console.log(`Filesize = ${this.fileSize} and format = ${this.format}`);
  }
}

const ebook = new Ebook("Mazdat", "Kelvin Dat", 2000, true, "5kb", "pdf");
const myBook = new Book("English", "Madam Ann", 500);
const myBook2 = new Book("Business", "Madam Ruth", 200);
const myBook3 = new Book("Science", "Maitha", 50);

const showBook = (book) => {
  console.log(`${book.title} written by ${book.author}`);
};
const myBooks = [myBook, myBook2, myBook3];
myBooks.forEach(showBook);

const filterBooks = myBooks
  .filter((book) => book.price >= 200)
  .map((book) => book.title);
const booksTitle = myBooks.map((book) => book.title);

console.log(filterBooks);
console.log(booksTitle);
console.log(`Total books = ${Book.totalBooks}`);

const addBooks = myBooks.reduce((prev, next) => {
  return prev + next.price;
}, 0);
console.log(addBooks);

//getter = special method that makes a property readable
//setter = special method that makes a property writeable

//getter and setter can be used to validate a value when reading/writing a property

class Rectangle {
  constructor(width, height) {
    this.width = width;
    this.height = height;
  }
  set width(newWidth) {
    if (newWidth > 0) {
      this._width = newWidth;
    } else {
      console.error("Width must be positive");
    }
  }
  set height(newHeight) {
    if (newHeight > 0) {
      this._height = newHeight;
    } else {
      console.error("Height must be positive");
    }
  }
  get width() {
    return this._width.toFixed(1);
  }
  get height() {
    return this._height.toFixed(1);
  }
  get area() {
    return (this._width * this._height).toFixed(1);
  }
}

const rectangle = new Rectangle(12, 20);

// rectangle.width = -5;

console.log(rectangle.height);
console.log(rectangle.width);
console.log(rectangle.area);

class People {
  constructor(firstName, lastName, age) {
    this.firstName = firstName;
    this.lastName = lastName;
    this.age = age;
  }
  set firstName(newFirstName) {
    if (typeof newFirstName === "string" && newFirstName.length > 0) {
      this._firstName = newFirstName;
    } else {
      console.error(`First Name must be a non-empty string`);
    }
  }
  set lastName(newLastName) {
    if (typeof newLastName === "string" && newLastName.length > 0) {
      this._lastName = newLastName;
    } else {
      console.error(`Last name must be a non-empty string`);
    }
  }
  set age(newAge) {
    if (typeof newAge === "number" && newAge >= 0) {
      this._age = newAge;
    } else {
      console.error(`Age must be great than 0.`);
    }
  }
  get firstName() {
    return this._firstName;
  }
  get lastName() {
    return this._lastName;
  }
  get age() {
    return this._age;
  }
  get fullName() {
    return this._firstName + " " + this._lastName;
  }
}

const pple1 = new People("Patrick", "Ngunjiri", 22);
console.log(pple1.firstName);
console.log(pple1.lastName);
console.log(pple1.fullName);
console.log(pple1.age);

//Destructuring  = extract values from arrays and objects ,
//                 then assign them to variables in a convinient way
//                 [] = to perfom array destructuring
//                 {} = to perfom object destructuring
//

// ========swap value of two variables =======
let a = 1;
let b = 2;

[a, b] = [b, a];
console.log(a);
console.log(b);

// ---------swap two elements in an array -------
const colors = ["red", "green", "black", "blue"];

[colors[0], colors[3]] = [colors[3], colors[0]];
console.log(colors);

//=========assign array elements to  variables =====
// const [firstColor,secondColor,thirdColor,...extraColors] = colors;
// console.log(firstColor,secondColor,thirdColor);
// console.log(extraColors);

// ==== extract values from objects =====

const worker1 = {
  firstWorkerName: "Patrick",
  lastWorkerName: "Ngunjiri",
  workerAge: 22,
  job: "Developer",
};
const worker2 = {
  firstWorkerName: "Hebron",
  lastWorkerName: "Amena",
  workerAge: 20,
};
// const {firstWorkerName,lastWorkerName,workerAge,job = "Unemployed"} = worker2;
// console.log(job);

// ====== Destructure in function parameters =====
function displayWorker({
  firstWorkerName,
  lastWorkerName,
  workerAge,
  job = "Unemployed",
}) {
  console.log(`Name: ${firstWorkerName} ${lastWorkerName}`);
  console.log(`Age: ${workerAge} ${job}`);
}
displayWorker(worker2);

//CHALLENGE 2 Classes

//NESTED OBJECTS = Objects inside other objects.
//                 Allows you you to represent more complex data structures
//                 Child object is enclosed by a parant object.

//                Person{Address{},ContactInfo{}}
//                ShoppingCart{keyboard{},Mouse{},Monitor{}}

const personObject = {
  fullName: "Patrick Ngunjiri",
  age: 22,
  isStudent: true,
  hobbies: ["Karate", "Running", "Singing"],
  address: {
    street: "124 Cherika st.",
    city: "Nyahururu",
    country: "Kenya",
  },
};

// console.log(personObject.fullName);
// console.log(personObject.age);
// console.log(personObject.hobbies);
// console.log(personObject.address.street);
// console.log(personObject.address.city);
// console.log(personObject.address.country);

// for(const property in personObject.address){
//   console.log(personObject.address[property]);
// }

class StudentsLearning {
  constructor(name, age, ...address) {
    this.name = name;
    this.age = age;
    this.address = new Address(...address);
  }
}

class Address {
  constructor(street, city, country) {
    this.street = street;
    this.city = city;
    this.country = country;
  }
}

const std1 = new StudentsLearning(
  "Oscar",
  23,
  "205 Bingwa",
  "Nanyuki",
  "Kenya",
);
const std2 = new StudentsLearning("Muli", 33, "723 Kalau", "Kamba", "Kenya");
const std3 = new StudentsLearning(
  "Wesonga",
  19,
  "250 Kimocho",
  "Surari",
  "Kenya",
);

// console.log(std1.name);
// console.log(std2.address.city);

const { street, country } = std1.address;
console.log(street);
console.log(country);

const fruitsArray = [
  { name: "Apple", color: "red", calories: 95 },
  { name: "Banana", color: "yellow", calories: 45 },
  { name: "Passion", color: "purple", calories: 26 },
  { name: "Orange", color: "Orange", calories: 154 },
  { name: "Mango", color: "green", calories: 37 },
];

fruitsArray.push({ name: "Grapes", color: "red", calories: 53 });

// fruitsArray.splice(1, 2);
// console.log(fruitsArray);

// fruitsArray.forEach(fruit => console.log(fruit.name + " = " + fruit.color));
const fruitName = fruitsArray.map((fruit) => fruit.color);
const greenFruits = fruitsArray
  .filter((fruit) => fruit.color === "green")
  .map((fruit) => fruit.name);
const lowCalo = fruitsArray
  .filter((fruit) => fruit.calories < 70)
  .map((fruit) => fruit.name);
const highCalo = fruitsArray
  .filter((fruit) => fruit.calories >= 70)
  .map((fruit) => fruit.name);
// console.log(lowCalo);
// console.log(highCalo);
// console.log(greenFruits);
// console.log(fruitName);

//reduce

const maxClor = fruitsArray.reduce((accumulator, next) =>
  next.calories > accumulator.calories ? next : accumulator,
);
// console.log(maxClor);

const minCalo = fruitsArray.reduce((min, fruit) =>
  fruit.calories < min.calories ? fruit : min,
);
// console.log(minCalo);

//SORT METHOD = Method used to sort elements of an array in place.
//              sorts elements as strings in lexicograpgic order, not alphabetical
//              lexicographic = (alphabetic + numbers + symbols) as strings

let sortFruits = ["apple", "orange", "banana", "pineaple"];
// sortFruits.sort();
// console.log(sortFruits);
let sortNumbers = [1, 10, 45, 32, 89, 3, 0];

// sortNumbers.sort((a,b) => a-b);

// console.log(sortNumbers);

const poeples = [
  { name: "Partick", age: 22, gpa: 5.0 },
  { name: "Esther", age: 21, gpa: 4.0 },
  { name: "Gladys", age: 24, gpa: 4.5 },
  { name: "Ruth", age: 20, gpa: 5.1 },
];

// poeples.sort((a,b) =>  b.age - a.age);
// console.log(...poeples);
// poeples.sort((a,b) => a.name.localeCompare(b.name));
// console.log(...poeples);

//shuffle elements of an array = SHUFFLE GAME
//Fisher - Yates algorithm

const cards = ["A", 2, 3, 4, 5, 6, 7, 8, 9, 10, "J", "K", "Q"];

shuffle(cards);
function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const rand = Math.floor(Math.random() * (i + 1));

    [array[i], array[rand]] = [array[rand], array[i]];
  }
}

// console.log(cards);

//Date objects = objects that contain values that represent dates and times
//               These date objects can be changed and formatted

//Date(year,month,day,hour,minute,second,ms)

// const date = new Date("2026-10-31T11:21:00Z");
const date1 = new Date("2025-12-31");
const date2 = new Date();

// const month = date.getMonth();
// const year = date.getFullYear();
// const dayDate = date.getDate();
// const Today = date.getDay();
// const hour = date.getHours();
// const minutes = date.getMinutes();
// const seconds = date.getSeconds();
// date.setFullYear(2022);
// date.setDate(11);

// if(date2 > date1){
//   console.log("Happy New Year!");
// }

console.log(date2);

//CLOSURE = A function defined inside of another function,
//          the inner function has access to the variables
//          and scope of the outer function.
//          Allow for private variables and state maintenance
//          Used frequently in Js frameworks: React,Vue,Angular

function outer() {
  let mess = "Hello";
  function inner() {
    console.log(mess);
  }
  inner();
}
outer();

function increment() {
  let count = 0;
  function counting() {
    count++;
    console.log(`Count increased to ${count}`);
  }
  function getCount() {
    return count;
  }
  return { counting, getCount };
}
// const countre = increment();
// countre.counting();
// console.log(`Current count is ${countre.getCount()}`);

//bank balance tracker

function createAccount() {
  let balance = 1000;
  function deposit(amount) {
    balance += amount;
    console.log(`Deposited ${amount} successfully. Balance is ${balance} `);
  }
  function withdraw(amount) {
    balance -= amount;
    console.log(`Withdrew ${amount} successfully. Balance is ${balance} `);
  }
  return { deposit, withdraw };
}

const Account = createAccount();
// Account.deposit(5000);
// Account.withdraw(4430);

//setTimeout() = function in javascript that allows you to schedule
//               the execution of a function after an amount of time (millisseconds)
//               Times are approximate (varies based on the workload of the Javascript runtime env.)

//               setTimeout(callback,delay);

//clearTimeout(timeoutId) = can cancel a timeout before it triggers

// setTimeout(() => {window.alert("Hello Pato")},2000);
// const timeoutId = setTimeout(() => {window.alert("Hello Pato")},2000);
// clearTimeout(timeoutId);

let timeoutId;
function setTimer() {
  timeoutId = setTimeout(() => window.alert("Hello Developer!"), 2000);
  console.log("STARTED");
}
function stopTimer() {
  clearTimeout(timeoutId);
  console.log("CLEARED");
}

//CLOCK RUNNING

function updateClock() {
  const now = new Date();
  const hours = now.getHours().toString().padStart(2, 0);
  // const twelve_hours = hours >= 12 ? "PM":"AM";
  // hours = hours % 12 || 12
  // hours = hours.toString().padStart(2,0);
  const minutes = now.getMinutes().toString().padStart(2, 0);
  const seconds = now.getSeconds().toString().padStart(2, 0);
  const timeString = `${hours}:${minutes}:${seconds}`;
  document.getElementById("clock").textContent = timeString;
}
updateClock();
setInterval(updateClock, 1000);

//stopWatch

const display = document.getElementById("display");

let timer = null;
let startTime = 0;
let elapsedTime = 0;
let Running = false;

function start() {
  if (!Running) {
    startTime = Date.now() - elapsedTime;
    timer = setInterval(updat, 10);
    Running = true;
  }
}
function stop() {
  if (Running) {
    clearInterval(timer);
    elapsedTime = Date.now() - startTime;
    Running = false;
  }
}
function reset() {
  clearInterval(timer);
  startTime = 0;
  elapsedTime = 0;
  Running = false;
  display.textContent = "00:00:00:00";
}
function updat() {
  const currentTime = Date.now();
  elapsedTime = currentTime - startTime;
  let hours = Math.floor(elapsedTime / (1000 * 60 * 60));
  let minute = Math.floor((elapsedTime / (1000 * 60)) % 60);
  let second = Math.floor(elapsedTime / (1000 % 60));
  let millisseconds = Math.floor((elapsedTime % 1000) / 10);
  hours = String(hours).padStart(2, 0);
  minute = String(minute).padStart(2, "0");
  second = String(second).padStart(2, "0");
  millisseconds = String(millisseconds).padStart(2, "0");
  display.textContent = `${hours}:${minute}:${second}:${millisseconds}`;
}

//ES6 MODULE = An external file that contains reusable code
//             that can be imported into other javascript files.
//             Write reusable code for many different apps.
//             It can contain variabls,classes, functions .... and more
//             Introduced as part of ECMAScript 2015 update

// import { py, getCircum, getA } from './mathUtil.js';
// console.log(getCircum(7));
// console.log(getA(14));

// import { myStudent } from './student.js';
// console.log(myStudent.name);

// import { getAverage } from './calculation.js';

// console.log(getAverage(myStudent.marks));

// import { newGrades } from './getGrade.js';
// myStudent.marks.forEach(mark => {console.log(mark + " = " + newGrades(mark))});

//synchronous  = Executes line by line consecutively in a sequential manner
//               Code that waits for an operation to complete.

//asychronous  = Allows multiple operations to be perfomed concurrently without waiting
//               Doesn't block the execution flow and allows the program to continue
//               (I/O operations, network requests, fetching)
//               Handled with: callback, Promises, Async/Await

// console.log("Registration  started.");

// function registerStudent(){
//   console.log("Saving student details...");
//   setTimeout(() => {console.log("Student registered successfully")},3000);
//   console.log("Preparing student dashboard...");
// }
// registerStudent();
// console.log("Registration process submitted.");

//======== ERROR HANDLING ========

//Error = An object that is created to represent a problem that occurs
//        Occur often with user input or establishing a connection

// Errors are brought by:
//      1.Network Errors
//      2.Promises rejection
//      3.Securoty Errors

//try {}    = Encloses code that might potentially cause an error
//catch {}  = Catch and handle any thrown Errors from try { }
//finally {} = (optional) Always executes. Used mostly for clean up
//             example close files, close connections, release resources

// try {
//   console.log(f);
// }
// catch(error){
//   console.error(error);
// }
// finally{
//   //close files
//   //close connections
//   //release resources
//   console.log("This goes");
// }

// try {
//   const dividend = Number(window.prompt("Enter a dividend: "));
//   const divisor = Number(window.prompt("Enter a divisor: "));
//   if (divisor == 0) {
//     throw new Error("You cant divide by 0");
//   }
//   if(isNaN(dividend) || isNaN(divisor)){
//     throw new Error("Those are not numbers");
//   }
//   const division = dividend / divisor;
//   console.log(division);
// }
// catch (error) {
//   console.error(error);
// }

// function errorTry() {

//   const errName = document.getElementById("errName").value;
//   const errAge = document.getElementById("errAge").value;
//   if (errName === "") {
//     throw new Error("Name cannot empty");
//   }
//   else if(errAge === ""){
//     throw new Error("Age cannot be empty.")
//   }
//   else if (errAge < 18) {
//     throw new Error("You are under age");
//   }
//   document.getElementById("errPar").textContent = `Welcome ${errName}!`;
// }
// document.getElementById("errorTry").onclick = function () {
//   try {
//     errorTry();
//   }
//   catch (error) {
//     document.getElementById("errPar").textContent = error.message;
//   }
// }

//CALCULATOR  PROGRAM

const dispText = document.getElementById("displayTt");

function appendToDisplay(input) {
  dispText.value += input;
}
function clearDisplay() {
  dispText.value = "";
}
function calculator() {
  try {
    dispText.value = eval(dispText.value);
  } catch (error) {
    dispText.value = "Error";
  }
}

// DOM MANIPULATION = DOCUMENT OBJECT MODEL
//                    object{} that represents the page you see in the web browser
//                    and provides you with an API  to interact with it.
//                    Web browser constructs the DOM when it loads an HTML document,
//                    and structures all the elements in a tree-like representation.
//                    Javascript can access the DOM to dynamically change the content,
//                    structure, and style of a web page.

//Element selectors = Method used to target and manipulate HTML elements
//                    They allow you to select one or mutiple HTML elements
//                    from the DOM (Document object Model)

//1. document.getElementById()        // ELEMENT OR NULL
//2. document.getElementsClassName()  // HTML COLLECTION
//3. document.getElementsByTagName()  // HTML COLLECTION
//4. document.querySelector()         // ELEMENT OR NULL
//5. document.querySelectorAll()      // NODELIST

//CLASSNAME SELECTOR

const arrFruits = document.getElementsByClassName("fruits");

for (let fruit of arrFruits) {
  fruit.style.color = "red";
}

//TAGNAME SLECTOR

const h4Elements = document.getElementsByTagName("h4");
const liElements = document.getElementsByTagName("li");
// const ulElements = document.getElementsByTagName("ul");
// for (let h4 of liElements){
//   h4.style.listStyle = "none";
// }
// for(let ul of ulElements){
//   ul.style.display = "flex";
//   ul.style.justifyContent = "space-around";
//   ul.style.padding = "20px";
//   ul.style.backgroundColor = "lightGreen";
// }
// Array.from(liElements).forEach(liElements =>{
//   liElements.style.color = "red";
// });

//QUERYSELECTOR = returns the first single element

const elements = document.querySelector(".fruit");
elements.style.color = "orange";

//QUERYSELECTORALL = NODELIST

const fruitsElements = document.querySelectorAll(".fruits");
fruitsElements[0].style.backgroundColor = "Green";
fruitsElements.forEach((fruit) => {
  fruit.style.backgroundColor = "green";
});

//DOM Navigation = The process of navigating through the structure of an
//                 HTML document using Javascript

//.fisrtElementChild
//.lastElementChild
//.nextElementSibling
//.previousElementSibling
//.parentElement
//.children

//=========firstChild=====
const child = document.getElementById("fruit");
const chld1 = child.firstElementChild;
chld1.style.backgroundColor = "purple";

const ulChild = document.querySelectorAll("ul");
ulChild.forEach((ulChild) => {
  const child1 = (ulChild.firstElementChild.style.backgroundColor = "red");
});

//=======.nextElementSibling ======

const sibling = document.getElementById("beets");
sibling.nextElementSibling.style.backgroundColor = "pink";

//======.previousElementSibling ====

const prevSibling = document.getElementById("tomato");
prevSibling.previousElementSibling.style.backgroundColor = "pink";

//=======.parentElement ====

const parent = document.getElementById("beets");
parent.parentElement.style.backgroundColor = "pink";

// =====.children =====

const elementChildren = document.getElementById("vegen");
const Children = elementChildren.children;

Array.from(Children).forEach((Child) => {
  Child.style.backgroundColor = "green";
});

// eventlistener = Listen for specific events to create interactive web pages
//                 events: click, mouseover, mouseout
//                 .addEventListener(event, callback);

//events : keydown, keyup

// nodelist = Static collection of HTML elements by (id, class, element)
//            Can be created by using queryselectorAll()
//            similar to an array, but no (map, filter, reduce)
//            NodeList won't update to automatically reflect changes

let myButt = document.querySelectorAll(".myButton");

// ADD HTML/CSS PROPERTIES

myButt.forEach((button) => {
  button.style.backgroundColor = "red";
});
myButt.forEach((button) => {
  button.addEventListener("mouseover", () => {
    button.style.backgroundColor = "green";
    // button.textContent += "😄";
  });
  button.addEventListener("mouseout", () => {
    button.style.backgroundColor = "tomato";
  });
  button.addEventListener("click", () => {
    button.style.backgroundColor = "blue";
    button.textContent = "Clicked";
  });
});

//STEP 1
// const newBtn = document.createElement("button");
// // STEP 2
// newBtn.textContent = "Button 5";
// newBtn.classList = "myButton";

// step 3
// document.body.appendChild(newBtn);

myButt = document.querySelectorAll(".myButton");
console.log(myButt);
myButt.forEach((button) => {
  button.addEventListener("click", () => {
    button.remove();
    myButt = document.querySelectorAll(".myButton");
    console.log(myButt);
  });
});

// classlist = Element property in javascript used to interact with
//             an element's list of classes (css classes)
//             Allows you to make reusable classes for many elements
//             across your webpage

// add()
// remove()

const classListBtn = document.getElementById("classListBtn");
classListBtn.classList.add("enabledBtn");
classListBtn.classList.remove("enabledBtn");

// classListBtn.addEventListener("mouseover",() => {
//   classListBtn.classList.add("hover");
// });

// toggle()
classListBtn.addEventListener("mouseover", () => {
  classListBtn.classList.toggle("hover");
});

// replace()
classListBtn.addEventListener("click", () => {
  // contains
  if (classListBtn.classList.contains("disabled")) {
    classListBtn.textContent += "👌";
  } else {
    classListBtn.classList.replace("hover", "disabled");
  }
});

// const classListHead = document.getElementById("classListHead");
// classListHead.classList.add("hover");

const Btn1 = document.querySelectorAll(".Btn1");
Btn1.forEach((button) => {
  button.addEventListener("mouseover", () => {
    if (button.classList.contains("Btn1")) {
      button.classList.toggle("hover");
    } else {
      button.classList.toggle("hover");
    }
  });
  button.addEventListener("click", () => {
    if (button.classList.contains("Btn1")) {
      button.classList.replace("Btn1", "disabled");
    } else {
      button.classList.replace("disabled", "Btn1");
    }
  });
});

const addCart = document.querySelectorAll("#addCart");
let addedCart = document.getElementById("addedCart");
let countCart = 0;
const notification = document.getElementById("notification");
addCart.forEach((button) => {
  button.addEventListener("click", () => {
    countCart += 1;
    button.textContent = "Adding";
    setTimeout(function () {
      addedCart.style.display = "block";
      addedCart.textContent = countCart;
      button.textContent = "Add to Cart";
      notification.style.display = "block";
    }, 500);
    setTimeout(() => {
      notification.style.display = "none";
    }, 2000);
  });
});

// IMAGE SLIDER PROJECT

const slides = document.querySelectorAll(".slides img");
let slideIndex = 0;

let intervalId = null;
// initializeSlider();

// Display  the image after all the content is loaded
document.addEventListener("DOMContentLoaded", initializeSlider);
function initializeSlider() {
  if (slides.length > 0) {
    slides[slideIndex].classList.add("displaySlide");
    intervalId = setInterval(nextSlide, 5000);
  }
}
function showSlide(index) {
  if (index >= slides.length) {
    slideIndex = 0;
  } else if (index < 0) {
    slideIndex = slides.length - 1;
  }
  slides.forEach((slide) => {
    slide.classList.remove("displaySlide");
  });
  slides[slideIndex].classList.add("displaySlide");
}
function prevSlide() {
  slideIndex--;
  showSlide(slideIndex);
  clearInterval(intervalId);
}
function nextSlide() {
  slideIndex++;
  showSlide(slideIndex);
}

// CALLBACK HELL = Situation in javascript where callbacks are nested within
//                 other callbacks to the degree where the code is difficult to read.
//                 Old pattern to handle asynchronous functions.
//                 Use promises + async/await to avoid Callback Hell.

// function task1(callback) {
//   setTimeout(() => {
//     console.log("Task 1 complete");
//     callback();
//   }, 1000);
// }
// function task2(callback) {
//   setTimeout(() => {
//     console.log("Task 2 complete");
//     callback();
//   }, 1000);
// }
// function task3() {
//   console.log("Task 3 complete");
// }
// function task4() {
//   console.log("Task 4 complete");
// }
// task1(() => {
//   task2(() => {
//     task3();
//   });
// });
// console.log("All task complete");

// PROMISE = An object that manages asynchronous operations.
//           Wrap a Promise object around (asynchronous code)
//           "I promise to return a value"
//           PENDING -> RESOLVED OR REJECTED
//           new Promise ((resolved, rejected) => {asynchronous code})

// EXAMPLE

function walkDog(callback) {
  setTimeout(() => {
    console.log("You walk the Dog");
    callback();
  }, 1000);
}
function cleanKitchen(callback) {
  setTimeout(() => {
    console.log("You clean the kitchen");
    callback();
  }, 1500);
}
function trashOut(callback) {
  setTimeout(() => {
    console.log("You take trash out");
    callback();
  }, 500);
}

walkDog(() => cleanKitchen(() => trashOut(() => console.log("You are done!"))));
