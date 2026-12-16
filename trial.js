const currentYear = Number(2026);

const submitBtn = document.getElementById("submitBtn");
submitBtn.onclick = function () {
  const Name = document.getElementById("Name").value;
  const course = document.getElementById("course").value;
  const birthYear = Number(document.getElementById("age").value);
  age = currentYear - birthYear;
  document.getElementById("students-name").textContent = `${Name}`;
  document.getElementById("students-course").textContent = `${course}`;
  document.getElementById("students-age").textContent = `${age}`;
  const monthlyIncome = Number(document.getElementById("monthlyIncome").value);
  const rent = Number(document.getElementById("rent").value);
  const food = Number(document.getElementById("food").value);
  const transport = Number(document.getElementById("transport").value);
  const otherExpenses = Number(document.getElementById("otherExpenses").value);
  const expenses = rent + food + transport + otherExpenses;
  const remainingMoney = monthlyIncome - expenses;
  const spentPercentage = Math.floor((expenses / monthlyIncome) * 100);
  document.getElementById("totalExpenses").textContent = `ksh ${expenses}`;
  document.getElementById("remainingMoney").textContent = `ksh ${remainingMoney}`;
  document.getElementById("spentPercentage").textContent = `${spentPercentage}%`;
  const score = document.getElementById("score").value;
  if (score > 100) {
    document.getElementById("invalid").textContent = `Invalid input enter score between (0 - 100)`;
    document.getElementById("invalid").style.color = "red";
  }
  else if (score >= 85) {
    document.getElementById("students-score").textContent = `A`;
    document.getElementById("students-performance").textContent = `Excellent!`;
    if (spentPercentage <= 50) {
      document.getElementById("finalMessage").textContent = `You Passed and still managed money.Great Job!`;
    }
    else {
      document.getElementById("finalMessage").textContent = `You Passed but try to manage well money.Good!`;
    }
  }
  else if (score >= 65) {
    document.getElementById("students-score").textContent = `B`;
    document.getElementById("students-performance").textContent = `Very Good!`;
    if (spentPercentage <= 50) {
      document.getElementById("finalMessage").textContent = `You Passed and still managed money.Good Job!`;
    }
    else {
      document.getElementById("finalMessage").textContent = `You Passed but can improve in managing money.Good Job!`;
    }
  }
  else if (score >= 50) {
    document.getElementById("students-score").textContent = `C`;
    document.getElementById("students-performance").textContent = `Average!`;
    if (spentPercentage <= 50) {
      document.getElementById("finalMessage").textContent = `You can do better in studies but you managed well money.Good trial!`;
    }
    else {
      document.getElementById("finalMessage").textContent = `You tried and Passed but try to also manage money.Try harder!`;
    }
  }
  else if (score >= 35) {
    document.getElementById("students-score").textContent = `D`;
    document.getElementById("students-performance").textContent = `Poor!`;
    if (spentPercentage <= 50) {
      document.getElementById("finalMessage").textContent = `Improve on your studies but you managed money.Try to improve!`;
    }
    else {
      document.getElementById("finalMessage").textContent = `You have to improve on studies and managing money.Poor results!`;
    }
  }
  else {
    document.getElementById("students-score").textContent = `F`;
    document.getElementById("students-performance").textContent = `Fail!`;
    if (spentPercentage <= 50) {
      document.getElementById("finalMessage").textContent = `You failed in your studies but you managed money.Can do better!`;
    }
    else {
      document.getElementById("finalMessage").textContent = `You failed and did not manage money.Very poor!`;
    }
  }

  document.getElementById("reportbar").style.display = "block";
}

//Game payment

let customersName;
const customersAge = document.getElementById("customersAge");
const customersAmount = document.getElementById("customersAmount");
const buyGame = document.getElementById("buyGame");
const buyerPayment = document.getElementById("buyerPayment");
const terms = document.getElementById("terms");
const warning = document.getElementById("warning");
const gameSummary = document.querySelector(".game-summary");
const games = document.querySelector("#games");
const payment = document.getElementById("payment");
let price = 0;
let balance;

buyGame.onclick = function () {
  customersName = document.getElementById("customersName").value;
  if (customersName.value == "") {
    document.getElementById("emptyName").textContent = "Please fill in your Name!";
    document.getElementById("emptyName").style.color = "red";
  }
  else if (customersAge.value == "") {
    document.getElementById("emptyName1").textContent = "Please fill in your Age!";
    document.getElementById("emptyName1").style.color = "red";
  }
  else if (payment.value == "") {
    document.getElementById("emptyName3").textContent = "Please select a method of payment!";
    document.getElementById("emptyName3").style.color = "red";
  }
  else if (games.value == "") {
    document.getElementById("emptyName4").textContent = "Please select a game!";
    document.getElementById("emptyName4").style.color = "red";

  }
  else if (customersAmount.value == "") {
    document.getElementById("emptyName5").textContent = "Please enter amount you want to pay!";
    document.getElementById("emptyName5").style.color = "red";

  }
  else if (terms.checked) {
    warning.style.display = "none";
    document.querySelector(".gameSummary").style.display = "block";
  }
  else {
    document.querySelector(".gameSummary").style.display = "none";
    warning.textContent = `You must accept to the terms and conditions!`;
    warning.style.color = "red";
  }

  //GAMES PRICES 
  switch (games.value) {
    case "Fifa":
      price = 2000;
      break;
    case "Minecraft":
      price = 1000;
      break;
    case "Fortnite":
      price = 500;
      break;
    case "Gta":
      price = 1500;
      break;
    default:
      price = 0;
      break;
  }

  // if (games.value === "Fifa") {
  //   price = 2000;
  // }
  // else if (games.value === "Minecraft") {
  //   price = 1000;
  // }
  // else if (games.value === "Fortnite") {
  //   price = 500;
  // }
  // else if (games.value === "Gta") {
  //   price = 1500;
  // }
  // else if (games.value === "Gta"){
  //   price = 0;
  // }

  let customerName = customersName.trim().charAt(0).toUpperCase() + customersName.slice(1).trim().toLowerCase();
  document.getElementById("buyerPayment").textContent = `${payment.value}`;
  document.getElementById("buyerName").textContent = `${customerName}`;
  document.getElementById("buyerGame").textContent = `${games.value}`;
  document.getElementById("buyerAge").textContent = `${customersAge.value}`;
  document.getElementById("buyerGame").textContent = `${games.value}`;
  document.getElementById("buyerPayment").textContent = `${payment.value}`;
  document.getElementById("buyerPrice").textContent = `ksh ${Number(price)}`;
  document.getElementById("buyerpaid").textContent = `ksh ${Number(customersAmount.value)}`;
  balance = Number(price) - Number(customersAmount.value);
  balance > 0 ? document.getElementById("buyerBalance").textContent = `ksh ${balance}` : document.getElementById("buyerBalance").textContent = `None`;
}

//PROFILE CREATOR

const studentsName = document.getElementById("studentsName");
const studentsCourse = document.getElementById("studentsCourse");
const studentsYear = document.getElementById("studentsYear");
const studentsAge = document.getElementById("studentsAge");
const favourite = document.getElementById("favourite");
const skills = document.getElementById("skills");
const checkbox = document.getElementById("checkbox");
const profile = document.getElementById("profile");

profile.onclick = function () {
  let dp = document.querySelector(".dp");
  dp.textContent = studentsName.value.trim().charAt(0).toUpperCase();
  let myNames = document.getElementById("myNames");
  myNames.textContent = `${studentsName.value.trim().slice(0, studentsName.value.indexOf(" ")).toUpperCase()}...`;
  let myCourse = document.getElementById("myCourse");
  myCourse.textContent = studentsCourse.value.trim().charAt(0).toUpperCase() + studentsCourse.value.trim().slice(studentsCourse.value.indexOf(" ") + 1).charAt(0).toUpperCase();
  let myStudy = document.getElementById("myStudy");
  let skill = document.getElementById("mySkills");
  skill.textContent = skills.value.trim().charAt(0).toUpperCase() + skills.value.slice(1).toLowerCase();
  myStudy.textContent = studentsYear.value;
  let age = Number(studentsAge.value);
  switch (true) {
    case age <= 0:
      document.getElementById("myAge").textContent = "Enter a valid age.";
      break;
    case age <= 15:
      document.getElementById("myAge").textContent = "You are not a campus student.";
      break;
    case age >= 50:
      document.getElementById("myAge").textContent = "You are too old to be a campus student.";
      break;
    case age <= 18:
      document.getElementById("myAge").textContent = "Young student.";
      break;
    case age >= 25:
      document.getElementById("myAge").textContent = "Mature Student.";
      break;
    case age >= 19:
      document.getElementById("myAge").textContent = "Student.";
      break;
    default:
      document.getElementById("myAge").textContent = `${studentsAge.value} is not a valid age.`;
      break;
  }
  let favouriteLanguage = favourite.value;
  switch (true) {
    case favouriteLanguage == "Python":
      document.getElementById("myLanguage").textContent = `${favouriteLanguage} is a beginner friendly Language.`;
      break;
    case favouriteLanguage == "Javascript":
      document.getElementById("myLanguage").textContent = `${favouriteLanguage} is a web Language.`;
      break;
    case favouriteLanguage == "PHP":
      document.getElementById("myLanguage").textContent = `${favouriteLanguage} is a web backened Language.`;
      break;
    case favouriteLanguage == "Java":
      document.getElementById("myLanguage").textContent = `${favouriteLanguage} is an object-riented Language.`;
      break;
  }
  if (checkbox.checked) {
    document.getElementById("Ready").textContent = `You are Project ready.`
  }
  else {
    document.getElementById("Ready").textContent = `You are not Project ready.`
  }
}

// SHOP CHECKOUT 

const custName = document.getElementById("custName");
const custAge = document.getElementById("custAge");
const product = document.getElementById("products");
const quantity = document.getElementById("quantity");
const custAmount = document.getElementById("custAmount");
const discount = document.getElementById("discount");
const code = document.getElementById("code");
const complete = document.getElementById("complete");
complete.onclick = function () {
  let Price;
  let Discount;
  let status;
  switch (product.value) {
    case "Keyboard":
      Price = 45000;
      break;
    case "Speaker":
      Price = 30000;
      break;
    case "Microphone":
      Price = 5000;
      break;
    case "Headphones":
      Price = 2500;
      break;
  }



  let total = Price * Number(quantity.value);

  if (discount.checked = true && Number(code.value) === 1234) {
    Discount = (5 / 100) * total;
  }
  else {
    Discount = 0;
  }
  Number(custAmount.value) >= total ? status = "Purchase Approved" : status = "Insufficient Funds";
  let customName = custName.value.trim().charAt(0).toUpperCase() + custName.value.trim().slice(1,).toLowerCase();

  let balance = (total - Discount) - Number(custAmount.value);

  if (custName.value === "" || custAmount.value === "" || custAge.value === "" || quantity.value === ""
    || product.value === "") {
    document.getElementById("errors").textContent = "Please fill in all the spaces necessary.";
    document.querySelector(".resultShop").style.display = "none";
    document.getElementById("errors").style.color = "red";
  }
  else if (Number(custAge.value) < 18 && product.value === "Keyboard") {
    document.getElementById("errors").textContent = "You cannot Purchase this product you are Under age.";
    document.querySelector(".resultShop").style.display = "none";
    document.getElementById("errors").style.color = "red";
  }
  else {
    document.getElementById("errors").style.display = "none";
    document.querySelector(".resultShop").style.display = "block";
  }

  document.getElementById("custname").textContent = `Customer: ${customName}`;
  document.getElementById("prod").textContent = `Product: ${product.value}`;
  document.getElementById("quant").textContent = `Quantity: ${quantity.value}`;
  document.getElementById("unitprice").textContent = `Unit Price: ${Price}`;
  document.getElementById("subtotal").textContent = `Subtotal: ${total}`;
  document.getElementById("disc").textContent = `Discount: ${Discount}`;
  document.getElementById("total").textContent = `Total: ${(total - Discount)}`;
  document.getElementById("paym").textContent = `Paid: ${custAmount.value}`;
  document.getElementById("balance").textContent = `Balance: ${balance}`;
  document.getElementById("status").textContent = `Status: ${status}`;
}
let user_name = "Patrick";
let new_name = user_name.trim().charAt(0).toUpperCase() + user_name.slice(1, 2).toLowerCase() + user_name.slice(2, 3).toUpperCase()
  + user_name.slice(3).toLowerCase();
console.log(new_name);

//ARRAYS 

let marks = [20, 45, 65, 70];
let total = 0;
let average;
let higher = marks[0];
let smaller = marks[0];
for (let mark = 0; mark < marks.length; mark++) {
  total += marks[mark];
  if (marks[mark] > higher) {
    higher = marks[mark];
  }
  else if (marks[mark] < smaller) {
    smaller = marks[mark];
  }
  console.log(marks[mark]);
}

average = total / marks.length;
console.log(total);
console.log(average);
console.log(`${higher}`);
console.log(`${smaller}`);


let score1 = 0;
let score2 = 0;
function diceRoller() {
  // const numOfDice = document.getElementById("numOfDice").value;
  const diceResult = document.getElementById("diceResult");
  const diceImages = document.getElementById("diceImages");
  const winner = document.getElementById("winner");
  let win;
  const values = [];
  const images = [];
  for (let i = 1; i < 3; i++) {
    const rand = Math.floor(Math.random() * 6) + 1;
    values.push(rand);
    if (values[0] > values[1]) {
      win = "Player 1 won";
      score1++;
    }
    else if (values[1] > values[0]) {
      win = "Player 2 won";
      score2++;
    }
    else {
      win = "You are draw"
    }
    images.push(`<div class="imag"><h2>Player ${i}</h2><img src="pics/${rand}.jpg"></div>`);
  }
  document.getElementById("score1").textContent = `Player 1 score : ${score1} points`;
  document.getElementById("score2").textContent = `Player 2 score : ${score2} points`;
  winner.textContent = win;
  diceImages.innerHTML = images.join(" ");
  diceResult.textContent = `Dice: ${values.join(", ")}`;
}

//NUMBER GUESSING GAME
let computerGuess = Math.floor(Math.random() * 100) + 1;
let attemptTimes = 5;
function startGame() {
  attemptTimes = 5;
  computerGuess = Math.floor(Math.random() * 100) + 1;
  document.getElementById("guessMessage").textContent = "";
  attempts.textContent = "";
  document.getElementById("secret") = "";
}

function numbGuess() {
  let number = Number(document.getElementById("secret").value);
  let attempts = document.getElementById("attempts");
  let guessMessage;
  let store = [];
  if (attemptTimes === 0) {
    document.getElementById("guessMessage").textContent = `Incorrect!Attempts Over.The number was ${computerGuess}`;
    return;
  }

  if (number === computerGuess) {
    guessMessage = "Correct";
  } else {
    if (document.getElementById("secret").value == "") {
      guessMessage = "Enter a valid number";
    }
    else if (number > computerGuess) {
      guessMessage = "Too High";
      attemptTimes--;
    }
    else if (number < computerGuess) {
      guessMessage = "Too Low";
      attemptTimes--;
    }
  }
  store.push(number);
  document.getElementById("store").innerHTML = store.join(", ");
  document.getElementById("guessMessage").textContent = `${guessMessage}`;
  attempts.textContent = `Remaining ${attemptTimes} Attempts`;
}

//PASSWORD GENERATOR == TO BE REVISITED

let passUpper = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
let passLower = 'abcdefghijklmnopqrstuvwxyz';
let passNumber = '1234567890';
let passSymbols = '!@#$%^&*()_+}{:|?><';
let allPass = passUpper + passLower + passNumber + passSymbols;
// let hasUpper = false;
// let hasLower = false;
// let hasNumber = false;
// let hasSymbol = false;
let generatedPass = "";
for (let i = 0; i < 6; i++) {
  let randPass = Math.floor(Math.random() * allPass.length);
  generatedPass += allPass.charAt(randPass);
  // generatedPass += generatedPass.includes(passUpper[i]) ? generatedPass : '';
  // generatedPass += generatedPass.includes(passLower[i]) ? generatedPass : '';
  // generatedPass += generatedPass.includes(passNumber[i]) ? generatedPass : '';
  // generatedPass += generatedPass.includes(passSymbols[i]) ? generatedPass : '';


}
console.log(generatedPass);


// let ACount = 0;
// studentGrade.forEach(function (mark) {
//   function getGrade() {
//     if (mark.marks >= 70) {
//       return "A - GRADE";
//     }
//     else if (mark.marks >= 50) {
//       return "B - GRADE";
//     }
//     else if (mark.marks >= 30) {
//       return "C - GRADE";
//     }
//   }
//   let gradd = getGrade();
//   if (gradd === "A - GRADE") {
//     ACount++;
//   }
//   let stdName = mark.name.charAt(0).toUpperCase() + mark.name.slice(1).toLowerCase();
//   console.log(stdName + " = > " + mark.marks + " = > " + getGrade());
// }
// );
// console.log(ACount);


// Shop revenue analyzer

let revenueAdd = 0;
const products = [{ name: "Keyboard", price: 2500, sold: 2 },
{ name: "Piano", price: 3500, sold: 4 },
{ name: "Guitar", price: 1000, sold: 1 },
];



function productRevenue(product) {
  return product.price * product.sold;
}
const maps = products.map(productRevenue);
console.log(maps);

// products.forEach(function (product){
//   let productResult = productRevenue(product);
//   let capital = product.name.toUpperCase();
//   console.log(`${capital} = ${productResult} `);
//   revenueAdd += productResult;
// }
// );
// console.log("Total Revenue = "+ revenueAdd);

const removeBtn = document.getElementById("remove");
const popUp = document.querySelector(".welcoming");

// setTimeout(() => popUp.style.display = "block", 500);
// removeBtn.onclick = function () {
//   popUp.style.display = "none";
// }
// setTimeout(() => popUp.style.display = "none", 10000);

//CAMPUS EXPENSE TRACKER

const studentExpenses = [
  { item: "Lunch", amount: 150, category: "Food" },
  { item: "Printing", amount: 50, category: "School" },
  { item: "Transport", amount: 100, category: "Travel" },
  { item: "Snacks", amount: 80, category: "Food" },
  { item: "Books", amount: 300, category: "School" }
];

const above100 = studentExpenses.filter(function (student) {
  return student.amount > 100;
});
console.log(...above100);

const expenseName = studentExpenses.map(function (student) {
  return student.item;
});
console.log(expenseName);


const addExpenses = studentExpenses.map(function (student) {
  return student.amount;
}).reduce(function (prev, next) {
  return prev + next;
});
console.log(addExpenses);

function addFood(prev, next) {
  if (next.category === "Food") {
    prev = prev + 1;
  }
  return prev;
}
const addedFood = studentExpenses.reduce(addFood, 0);
console.log(addedFood);

function displayItems(student) {
  let statement = `${student.item} costs ksh ${student.amount} and is in ${student.category} category.`;
  console.log(statement);
}
studentExpenses.forEach(displayItems);


//CLASSES CHALLENGE
//Challenge 

class MobileMoney {
  static totalAccounts = 0;
  constructor(owner, balance) {
    this.owner = owner;
    this.balance = balance;
    MobileMoney.totalAccounts++;
  }
  set balance(newBalance) {
    if (newBalance >= 0) {
      this._balance = newBalance;
    }
    else {
      console.error("Invalid deposit");
    }
  }
  get balance() {
    return this._balance;
  }
  get accountStatus() {
    if (this._balance < 500) {
      return `Low Balance`;
    }
    else {
      return (`Normal Balance`);
    }
  }
  displayAccount() {
    console.log(`Name: ${this.owner} Balance: ${this.balance} = ${this.accountStatus}`);
  }
}

const account1 = new MobileMoney("Patrick", 500);
const account2 = new MobileMoney("Patrick", 500);
const account3 = new MobileMoney("Patrick", 500);
console.log(account1.balance);
console.log(MobileMoney.totalAccounts);

account1.displayAccount();

//online shopping order
const prdt = {
  name: "Piano",
  price: 2000,
  category: "Music",
}
// const {name,price} = prdt;
// console.log(price);

const custm = [{ name: "Patrick", town: "Nanyuki", number: "0716770241" }];

class ProductChallenge {
  static totalProducts = 0;
  constructor(name, price, stock) {
    this.name = name;
    this.price = price;
    this.stock = stock;
    ProductChallenge.totalProducts++;
  }
  set price(newPrice) {
    if (newPrice < 0) {
      console.error("Invalid price");
    }
    else {
      this._price = newPrice;
    }
  }
  get price() {
    return this._price;
  }
  get stockStatus() {
    if (this.stock <= 0) {
      return "Out of stock";
    }
    else if (this.stock < 5) {
      return "Low stock";
    }
    else {
      return "In stock";
    }
  }
  static displayTotal() {
    console.log(`Total Products = ${ProductChallenge.totalProducts}`);
  }
  purchase(customer) {
    let balance;
    if (customer.money >= (this.price * customer.order) && this.stock >= customer.order) {
      balance = customer.money - (this.price * customer.order);
      console.log(`Purchase of ${this.name} successful.Your balance is ${balance}.`)
    }
    else {

      if (customer.money < (this.price * customer.order)) {
        console.log("You have insufficient fund for the order");
      }
      else {
        console.log("Your order was unsuccessful we have low stock at the moment.");
      }
    }
  }
}

const prdtCh1 = new ProductChallenge("sugar", 120, 5);
const prdtCh2 = new ProductChallenge("Oil", 200, 2);
const prdtCh3 = new ProductChallenge("Flour", 300, 0);
console.log(prdtCh1.stockStatus);
console.log(prdtCh1.price);
ProductChallenge.displayTotal();

class digitalProduct extends ProductChallenge {
  constructor(name, price, stock, fileSize) {
    super(name, price, stock)
    this.fileSize = fileSize;
  }
}

const digitalP = new digitalProduct("Photoshop", 1000, 1, "2gb");

// const { name, price } = digitalP;
// console.log(name);

const prdcts = [prdtCh1, prdtCh2, prdtCh3, digitalP];

function showDetails(product) {
  console.log(`${product.name} = ${product.price} = ${product.stockStatus} `);
}

prdcts.forEach(showDetails);

// function cheapProducts(product) {
//   return product.price < 300;
// }
// const cheap = prdcts.filter(cheapProducts);
// console.log(cheap);

const cheap = prdcts.filter(product => product.price < 500);
const cheapName = cheap.map(product => product.name);
console.log(cheapName);
const addTotal = prdcts.reduce((total, product) => {
  return total + product.price;
}, 0);
console.log(addTotal);

//customer class
class Customers {
  constructor(money, order) {
    this.money = money;
    this.order = order;
  }
}

const cust1 = new Customers(2000, 1);
const cust2 = new Customers(500, 3);

digitalP.purchase(cust1);
prdtCh1.purchase(cust2);

//clock making

function runClock() {
  const date = new Date();
  const hours = date.getHours().toString().padStart(2, 0);
  const minutes = date.getMinutes().toString().padStart(2, 0);
  const seconds = date.getSeconds().toString().padStart(2, 0);
  document.getElementById("clock").textContent = `${hours}:${minutes}:${seconds}`;
}
runClock();
setInterval(runClock, 1000);

//CREATE ELEMENTS IN HTML DOCUMENT

//STEP 1 CREATE THE ELEMENT

const newH1 = document.createElement("h1");

//STEP 2 ADD ATTRIBUTES / PROPERTIES

newH1.textContent = "I am Patrick";
newH1.id = "myHead";
newH1.style.color = "tomato";
newH1.style.textAlign = "center";

//STEP 3 APPEND ELEMENT TO THE DOM

// document.body.prepend(newH1);
document.getElementById("box2").append(newH1);
// const box2 = document.getElementById("box2");
// document.body.insertBefore(newH1,box2);
// const boxes = document.querySelectorAll(".box");
// document.body.insertBefore(newH1,boxes[1]);

//REMOVE HTML ELEMENT

document.getElementById("box2").removeChild(newH1);
document.getElementById("box2").addEventListener("click",
  () => {
    document.getElementById("box2").style.backgroundColor = "red";
    document.getElementById("box2").textContent = "Clicked";
  }
);

// MOUSE OVER

document.getElementById("box2").addEventListener("mouseover",
  () => {
    document.getElementById("box2").style.backgroundColor = "red";
    document.getElementById("box2").textContent = "Hovered";
  }
);
document.getElementById("box2").addEventListener("mouseout",
  () => {
    document.getElementById("box2").style.backgroundColor = "white";
    document.getElementById("box2").textContent = "Hover me";
    document.getElementById("box2").style.transition = "1s";
  }
);

const colorChanger = document.getElementById("colorChanger");
const text_Change = document.getElementById("text_Change");
colorChanger.style.fontSize = "1.2rem";
colorChanger.style.backgroundColor = "rgba(96, 195, 214, 0.9)";
colorChanger.style.color = "rgba(200, 87, 2, 0.9)";
colorChanger.style.padding = "5px";
colorChanger.style.borderRadius = "10px";
text_Change.style.color = "green";
colorChanger.addEventListener("mouseover",
  () => {
    colorChanger.style.backgroundColor = "rgba(9, 193, 230, 0.9)";
    // colorChanger.style.transform = "rotateY(180deg)";
    colorChanger.style.transition = "1s";
  }
);
colorChanger.addEventListener("mouseout",
  () => {
    colorChanger.style.backgroundColor = "rgba(96, 195, 214, 0.9)";
    colorChanger.style.transition = "1s";
  }
);
const allBoxes = document.querySelectorAll(".box");
colorChanger.addEventListener("click", () => {
  for (box of allBoxes) {
    box.style.backgroundColor = "red";
  }
});

// keyup and keydown

const box1 = document.getElementById("box1");
const moveAmount = 10;
let x = 0;
let y = 0;

document.addEventListener("keydown", (event) => {
  if (event.key.startsWith("Arrow")) {
    box1.textContent = "YOOOH";
    box1.style.backgroundColor = "tomato";
    event.preventDefault();
    switch (event.key) {
      case "ArrowUp":
        y -= moveAmount;
        break;
      case "ArrowDown":
        y += moveAmount;
        break;
      case "ArrowLeft":
        x -= moveAmount;
        break;
      case "ArrowRight":
        x += moveAmount;
        break;
    }
    box1.style.top = `${y}px`;
    box1.style.left = `${x}px`;
  }
});

// hiding image

const hide_image = document.getElementById("hide_image");
const hide = document.getElementById("hide");

hide.addEventListener("click", () => {
  if (hide_image.style.visibility === "hidden") {
    hide.textContent = "HIDE";
    hide_image.style.visibility = "visible";
  }
  else {
    hide.textContent = "SHOW";
    hide_image.style.visibility = "hidden";
  }

});