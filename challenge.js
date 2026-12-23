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
addItem.addEventListener("click", () => {
  let item = itemInput.value;
  if (item === "") {
    errorText.textContent = "No item added";
    errorText.style.color = "red";
    errorText.style.fontSize = "1rem";
    errorText.style.marginLeft = "20px";
  } else {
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
    itemSaved.classList = "list";
    deleteBtn.classList = "delete";
    item =
      item.charAt(0).toUpperCase().slice(0, 1) + item.toLowerCase().slice(1);
    itemSaved.textContent = item;
    deleteBtn.textContent = "Delete";
    buttonDiv.appendChild(cancelBtn);
    buttonDiv.appendChild(deleteBtn);
    itemSaved.appendChild(buttonDiv);
    document.body.appendChild(itemSaved);
    itemInput.value = "";
    itemInput.focus();
    deleteBtn.addEventListener("click", () => {
      itemSaved.remove();
      deleteBtn.remove();
      addedItemsCount -= 1;
      addedItems.textContent = addedItemsCount;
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
getAnswer.forEach((button) => {
  button.addEventListener("click", () => {
    const container = button.closest(".displayContainer");
    let displayedText = container.querySelector(".showText");

    let wasOpen = displayedText.classList.contains("blockShow");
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
  let btnClicked = false;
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
