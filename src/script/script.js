const itemsArray = localStorage.getItem("items")
  ? JSON.parse(localStorage.getItem("items"))
  : [];
console.log(itemsArray);

// Display date
function displayDate() {
  let date = new Date();
  date = date.toString().split(" ");
  document.querySelector("#date").innerHTML =
    `${date[0]}, ${date[1]} ${date[2]}`;
}

// Display tasks stored in localStorage
function displayItems() {
  const taskContainer = document.querySelector(".tasks-list-cont");
  taskContainer.innerHTML = "";

  itemsArray.forEach((task, index) => {
    const taskDiv = createTaskElement(task, index);
    taskContainer.appendChild(taskDiv);
  });
}

// Create task element
function createTaskElement(taskValue, index) {
  const taskDiv = document.createElement("div");
  taskDiv.classList.add("tasks-list");
  taskDiv.setAttribute("data-index", index);

  const taskName = document.createElement("span");
  taskName.classList.add("task-name");
  taskName.textContent = taskValue.text;
  if (taskValue.completed) {
    taskName.classList.add("completed");
  }

  const btnUp = document.createElement("button");
  btnUp.classList.add("btn-up");
  btnUp.innerHTML = `<i class="nf up-task nf-cod-fold_up"></i>`;

  const btnDown = document.createElement("button");
  btnDown.classList.add("btn-down");
  btnDown.innerHTML = `<i class="nf down-task nf-cod-fold_down"></i>`;

  const btnEdit = document.createElement("button");
  btnEdit.classList.add("btn-edit");
  btnEdit.innerHTML = `<i class="nf edit-task nf-fa-edit"></i>`;

  const btnDel = document.createElement("button");
  btnDel.classList.add("btn-del");
  btnDel.innerHTML = `<i class="nf del-task nf-fa-trash_o"></i>`;

  taskDiv.appendChild(taskName);
  taskDiv.appendChild(btnUp);
  taskDiv.appendChild(btnDown);
  taskDiv.appendChild(btnEdit);
  taskDiv.appendChild(btnDel);

  return taskDiv;
}

window.onload = function () {
  displayDate();
  displayItems();
};

// Tasks menu event listener
const menuBar = document.querySelector(".cont-menu-bar");
menuBar.addEventListener("click", (e) => {
  const taskNames = document.querySelectorAll(".task-name");
  const taskItem = document.querySelector(".tasks-list");
  const taskIndex = Array.from(taskContainer.children).indexOf(taskItem);

  // Mark all as completed
  if (e.target.closest(".mark-done")) {
    taskNames.forEach((task) => {
      task.classList.add("completed");
    });

    itemsArray.forEach((item) => {
      item.completed = true;
    });
    localStorage.setItem("items", JSON.stringify(itemsArray));
    console.log(itemsArray);
  }

  // Delete all completed
  if (e.target.closest(".delete-done")) {
    taskNames.forEach((task) => {
      if (task.classList.contains("completed")) {
        const taskItem = task.parentNode;
        taskItem.remove();
        itemsArray.forEach((item) => {
          item.completed = itemsArray.splice(taskIndex, 1);
        });
        localStorage.setItem("items", JSON.stringify(itemsArray));
      }
    });
  }

  // Delete all
  if (e.target.closest(".delete-all")) {
    localStorage.removeItem("items");
    taskNames.forEach((task) => {
      const taskItem = task.parentNode;
      taskItem.remove();
    });
  }
  // NOTE: need to add export as pdf,txt and md feature
  //
  // Dropdown
  // toggle between hiding and showing the dropdown content
  if (e.target.closest(".dropdown-btn")) {
    document.getElementById("dropdown-list").classList.toggle("show");
  }
}),
  // Close dropdown when clicked outside
  (window.onclick = function (e) {
    if (!e.target.matches(".dropdown-btn")) {
      let dropdowns = document.getElementsByClassName("dropdown-list");

      let i;

      for (i = 0; i < dropdowns.length; i++) {
        let openDropdown = dropdowns[i];
        if (openDropdown.classList.contains("show")) {
          openDropdown.classList.remove("show");
        }
      }
    }
  });

// Tasks container event listener
const taskContainer = document.querySelector(".tasks-list-cont");
taskContainer.addEventListener("click", (e) => {
  const taskItem = e.target.closest(".tasks-list");
  if (!taskItem) return;

  const taskIndex = Array.from(taskContainer.children).indexOf(taskItem);
  // NOTE: add feature: edit note
  // Edit note
  //
  //

  //Move task up the list
  if (e.target.closest(".btn-up") && taskIndex > 0) {
    const previousTask = taskItem.previousElementSibling;

    taskItem.parentNode.insertBefore(taskItem, previousTask);
    const taskValue = itemsArray.splice(taskIndex, 1)[0];
    itemsArray.splice(taskIndex - 1, 0, taskValue);

    localStorage.setItem("items", JSON.stringify(itemsArray));
  }

  // Move task down the list
  if (
    e.target.closest(".btn-down") &&
    taskIndex < taskContainer.children.length - 1
  ) {
    const nextTask = taskItem.nextElementSibling;

    taskItem.parentNode.insertBefore(nextTask, taskItem);
    const taskValue = itemsArray.splice(taskIndex, 1)[0];
    itemsArray.splice(taskIndex + 1, 0, taskValue);

    localStorage.setItem("items", JSON.stringify(itemsArray));
  }

  // Delete single task
  if (e.target.closest(".btn-del")) {
    itemsArray.splice(taskIndex, 1);
    localStorage.setItem("items", JSON.stringify(itemsArray));
    taskItem.remove();
  }

  //  Mark single task as completed
  if (e.target.classList.contains("task-name")) {
    e.target.classList.toggle("completed");
    const taskIndex = Array.from(taskContainer.children).indexOf(taskItem);
    itemsArray[taskIndex].completed = !itemsArray[taskIndex].completed;

    // Save the updated items array back to localStorage
    localStorage.setItem("items", JSON.stringify(itemsArray));
  }
}),
  // Add new task
  (document.querySelector("#add").onclick = function () {
    const taskValue = document.querySelector(".tasks-input").value.trim();
    if (!taskValue) {
      alert("Please enter a task");
      return;
    }

    const newTask = { text: taskValue, completed: false };
    // Store new item in the localStorage
    itemsArray.push(newTask);
    localStorage.setItem("items", JSON.stringify(itemsArray));

    displayItems();

    //Clear input field after add task
    document.querySelector(".tasks-input").value = "";
  });

const toggleBtn = document.getElementById("toggle-btn");

function enableDarkMode() {
  let element = document.body;
  element.classList.add("dark-mode");
  localStorage.setItem("dark-mode", "enabled");
}

function disableDarkMode() {
  let element = document.body;
  element.classList.remove("dark-mode");
  localStorage.setItem("dark-mode", "disabled");
}
let darkMode = localStorage.getItem("dark-mode");
if (darkMode === "enabled") {
  enableDarkMode();
}

//TODO:
//create a custom alert
function closeCustomAlert() {
  document.getElementById("customAlert").classList.add("hide-alert");
}
//
