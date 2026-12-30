// const { createElement } = require("react");

let header = document.getElementById("header");
let description = document.getElementById("description");
const changeProfile = document.getElementById("changeProfile");
const form = document.querySelector(".container1");

let firstName = document.getElementById("firstName");
let lastName = document.getElementById("lastName");
let submit = document.getElementById("submit");
let error = document.getElementById("error");
error.style.color = "red";
// getting the elements and values
changeProfile.addEventListener("click", () => {
  form.style.display = "block";
  firstName.focus();
  firstName.value = "";
  lastName.value = "";
  Details.value = "";
  submit.addEventListener("click", (e) => {
    firstName = firstName.value.trim();
    lastName = lastName.value.trim();
    Details = Details.value.trim();

    if (firstName == "" || lastName == "" || Details == "") {
      error.textContent = "Please fill in all the fields";
    } else {
      e.preventDefault();
      firstName =
        firstName.charAt(0).toUpperCase().slice() +
        firstName.toLowerCase().slice(1);
      lastName =
        lastName.charAt(0).toUpperCase().slice() +
        lastName.toLowerCase().slice(1);
      header.textContent = firstName + " " + lastName;
      description.textContent = Details;
      form.style.display = "none";
    }
  });
});
document.getElementById("remove").onclick = () => {
  form.style.display = "none";
};

// GROCERY PROGRAM

const addButton = document.createElement("button");
// addButton.textContent = "Button";
// addButton.classList = "li";
// document.body.append(addButton);
// const deleteBtn = document.getElementById("delete").value;

const addedItems = document.getElementById("addedItems");
let addedItemsCount = 0;
let boughtItemsCount = 0;
let boughtItems = document.getElementById("boughtItems");
const addItem = document.getElementById("addItem");
const itemInput = document.getElementById("item");
const errorText = document.getElementById("errorText");
const ulContainer = document.querySelector(".ulContainer");
if (addedItemsCount === 0) {
  ulContainer.style.display = "none";
}
addItem.addEventListener("click", () => {
  let item = itemInput.value;
  if (item === "") {
    errorText.textContent = "No item added";
    itemInput.focus();
  } else {
    ulContainer.style.display = "block";
    errorText.textContent = "";
    addedItemsCount += 1;
    addedItems.textContent = addedItemsCount;
    let itemSaved = document.createElement("li");
    let buttonDiv = document.createElement("div");
    buttonDiv.classList = "buttons";
    let deleteBtn = document.createElement("button");
    let cancelBtn = document.createElement("button");
    cancelBtn.textContent = "Done";
    cancelBtn.classList = "cancel";
    deleteBtn.classList = "delete";
    item =
      item.charAt(0).toUpperCase().slice(0, 1) + item.toLowerCase().slice(1);
    itemSaved.textContent = item;
    deleteBtn.textContent = "Delete";
    buttonDiv.appendChild(cancelBtn);
    buttonDiv.appendChild(deleteBtn);
    itemSaved.appendChild(buttonDiv);
    ulContainer.appendChild(itemSaved);
    itemInput.value = "";
    itemInput.focus();
    deleteBtn.addEventListener("click", () => {
      itemSaved.remove();
      deleteBtn.remove();
      addedItemsCount -= 1;
      addedItems.textContent = addedItemsCount;
      if (addedItemsCount === 0) {
        ulContainer.style.display = "none";
      }
    });
    cancelBtn.addEventListener("click", () => {
      itemSaved.style.textDecoration = "2px line-through red";
      itemSaved.style.color = "red";
    });
  }
});

// FAQ PROGRAM CODE

const getAnswer = document.querySelectorAll(".quiz");
const showText = document.querySelectorAll(".showText");
const showAll = document.getElementById("showAll");
const getAnswerBtn = document.querySelectorAll(".getAnswer");

getAnswer.forEach((button) => {
  let btnClicked = false;
  button.addEventListener("click", () => {
    const container = button.closest(".displayContainer");
    let displayedText = container.querySelector(".showText");
    let wasOpen = displayedText.classList.contains("blockShow");
    let rotateBtn = button.closest(".getAnswer");
    showText.forEach((text) => {
      if (text.classList.contains("blockShow")) {
        text.classList.remove("blockShow");
      }
    });
    if (!wasOpen) {
      displayedText.classList.add("blockShow");
      button.classList.remove();
    } else {
      displayedText.classList.add("showText");
      showAll.textContent = "Show all Answers";
    }
  });

  showAll.addEventListener("click", () => {
    if (btnClicked) {
      showText.forEach((text) => {
        text.classList.remove("blockShow");
        showAll.textContent = "Show all Answers";
        btnClicked = false;
      });
    } else {
      showText.forEach((text) => {
        text.classList.add("blockShow");
        showAll.textContent = "Hide Answers";
        btnClicked = true;
      });
    }
  });
});

// SHOPPING CART PROGRAM CODE

const shoppingCartBtn = document.getElementById("shoppingCartBtn");
const addedToCartCount = document.getElementById("addedToCartCount");
const cartItems = document.querySelector(".cartItems");
const addCartBtn = document.querySelectorAll(".addCartBtn");
const ItemsAddedDisplay = document.getElementById("ItemsAddedDisplay");
const cartContainer = document.querySelector(".cartContainer");
let itemsCount = 0;
let itemsAddedCartCount = 0;
const ItemArray = [];

// ADDING TO CART THE ITEMS PROGRAM

addCartBtn.forEach((button) => {
  button.addEventListener("click", () => {
    if (itemsCount === 1) {
      ItemsAddedDisplay.textContent = `${itemsCount} Item`;
    } else {
      ItemsAddedDisplay.textContent = `${itemsCount} Items`;
    }
    const container = button.closest(".cards");
    const objectName = container.querySelector(".objectName").textContent;
    const objectPic = container.querySelector(".objectPic").src;
    const objectDescription =
      container.querySelector(".objectDescription").textContent;
    const objectPrice =
      container.querySelector(".objectPrice span").textContent;

    let searchResult = ItemArray.find((item) => item.name === objectName);
    if (searchResult === undefined) {
      ItemArray.push({
        picture: objectPic,
        name: objectName,
        description: objectDescription,
        price: objectPrice,
        quantity: 1,
      });
      itemsCount += 1;
      itemsAddedCartCount += 1;
      addedToCartCount.style.display = "block";
      addedToCartCount.textContent = itemsCount;
      const cartDiv = document.createElement("div");
      cartDiv.dataset.product = objectName;
      const descriptionDiv = document.createElement("div");
      descriptionDiv.classList = "descriptionDiv";
      cartDiv.classList = "cart";
      const ItemImage = document.createElement("img");
      const ItemName = document.createElement("h3");
      const ItemDescription = document.createElement("p");
      const ItemPrice = document.createElement("h3");
      const quantityDiv = document.createElement("div");
      const addItemButton = document.createElement("button");
      const decreaseItemButton = document.createElement("button");
      const removeItemButton = document.createElement("button");
      const quantityAdded = document.createElement("p");
      ItemPrice.textContent = `Ksh.${objectPrice}`;
      ItemImage.src = objectPic;
      ItemName.textContent = objectName;
      ItemDescription.textContent = objectDescription;
      addItemButton.textContent = "+";
      decreaseItemButton.textContent = "-";
      removeItemButton.textContent = "x";
      removeItemButton.classList = "removeItemButton";
      quantityAdded.textContent = 1;
      cartItems.appendChild(cartDiv);
      cartDiv.appendChild(ItemImage);
      cartDiv.appendChild(descriptionDiv);
      descriptionDiv.appendChild(ItemName);
      descriptionDiv.appendChild(ItemDescription);
      descriptionDiv.appendChild(quantityDiv);
      quantityDiv.appendChild(decreaseItemButton);
      quantityDiv.appendChild(quantityAdded);
      quantityDiv.appendChild(addItemButton);
      cartDiv.appendChild(ItemPrice);
      cartDiv.appendChild(removeItemButton);
    } else {
      searchResult.quantity += 1;
      document.querySelector(".cart[data-product = ']");
      quantityAdded.textContent = searchResult.quantity;
    }
  });
});

// display the cart container

shoppingCartBtn.addEventListener("click", () => {
  cartContainer.classList.add("blockDisplay");
  const RemovecartBtn = document.querySelectorAll(".removeItemButton");
  RemovecartBtn.forEach((button) => {
    button.addEventListener("click", () => {
      const cartCard = button.closest(".cart");
      cartCard.remove();
      itemsCount -= 1;
      if (itemsCount === 1) {
        ItemsAddedDisplay.textContent = `${itemsCount} Item`;
      } else {
        ItemsAddedDisplay.textContent = `${itemsCount} Items`;
      }
      if (itemsCount === 0) {
        addedToCartCount.style.display = "none";
      } else {
        addedToCartCount.textContent = itemsCount;
      }
    });
  });
});

// REMOVE CART BUTTON

document
  .getElementById("removeCartContainer")
  .addEventListener("click", function removeCartContainer() {
    cartContainer.classList.remove("blockDisplay");
  });

// Image display

// const ImageContainer = document.querySelectorAll(".objectPic");
// ImageContainer.forEach((image) => {
//   image.addEventListener("click", () => {
//     const card = image.closest(".cards");
//     const picture = document.createElement("img");
//     picture.src = card.querySelector(".objectPic").src;
//     picture.classList = "picture";

//     document.body.append(picture);
//   });
// });

const Array = [
  { name: "Mouse", price: 200 },
  { name: "Keyboard", price: 250 },
];
const foundItem = Array.find((item) => item.name === "Mouse");
if (foundItem !== undefined) {
  foundItem.price += 200;
  console.log(foundItem.price);
}

// STUDENT RECORDS CODE

const stdName = document.getElementById("stdName");
const addStd = document.getElementById("addStd");
const addedStudentContainer = document.querySelector(".addedStd");
const noStudentError = document.querySelector("#noStudentError");
const studentStore = [];

addStd.addEventListener("click", () => {
  addStudent(stdName.value, studentStore, addedStudentContainer);
});

function addStudent(name, array, container) {
  array.push(name);
  displayStudent(name, container);
}

function displayStudent(name, container) {
  if (name.trim() === "") {
    container.querySelector("#noStudentError").style.color = "red";
    stdName.value = "";
    stdName.focus();
  } else {
    container.querySelector("#noStudentError").style.display = "none";
    const student = document.createElement("li");
    const studentName = document.createElement("p");
    const button = document.createElement("button");
    studentName.textContent = name.trim();
    button.textContent = "Remove";
    student.appendChild(studentName);
    student.appendChild(button);
    container.appendChild(student);
    stdName.value = "";
    stdName.focus();
    console.log(studentStore);

    button.addEventListener("click", () => {
      clearStudent(button);
    });
  }
}

function clearStudent(button) {
  let name = button.closest("li").querySelector("p");
  name = name.textContent;
  studentStore.splice(indexOf(name), 1);
  noStudentError.style.display = "block";
}

console.log(studentStore);
