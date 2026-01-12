
let input = document.getElementById('task-input');
let button = document.getElementById('Add-task-btn');
let list = document.getElementById('task-list');
let error = document.getElementById('error')

button.onclick = function () {
  let task = input.value.trim();
  if (task === "") {
    error.innerText = "please enter task first!";
    error.style.color = "red";
    return;

  }
  let tasks = document.querySelectorAll("#task-list li span");
  for (let i = 0; i < tasks.length; i++) {
    if (tasks[i].innerText.toLowerCase() === task.toLowerCase()) {
      error.innerText = "Task already exists!";
      error.style.color = "red";
      return;
    }
  }



  let li = document.createElement("li");

  let checkbox = document.createElement("input");
  checkbox.type = "checkbox";

  let span = document.createElement("span");
  span.innerText = task;

  let delBtn = document.createElement("button");
  delBtn.innerText = "Delete";

  let editBtn = document.createElement("button");
  editBtn.innerText = "Edit";

  li.appendChild(checkbox);
  li.appendChild(span);
  li.appendChild(delBtn);
  li.appendChild(editBtn);

  list.appendChild(li);
  input.value = "";
  error.innerText = "";

  checkbox.onclick = function () {
    if (checkbox.checked) {
      span.style.textDecoration = "line-through"
    }
    else {
      span.style.textDecoration = "none"
    }
  };
  delBtn.onclick = function () {
    li.remove();

  };

  editBtn.onclick = function () {
    input.value = span.innerText;
    li.remove();
    input.focus();
  };

};
function showAll() {
  let items = document.querySelectorAll("#task-list li");
  items.forEach(li => li.style.display = "flex");
}
function showCompleted() {
  let items = document.querySelectorAll("#task-list li");
  items.forEach(li => {
    let check = li.querySelector("input");
    li.style.display = check.checked ? "flex" : "none";
  });
}
function showPending() {
  let items = document.querySelectorAll("#task-list li");
  items.forEach(li => {
    let check = li.querySelector("input");
    li.style.display = !check.checked ? "flex" : "none";
  });
}
input.addEventListener("keypress", function (event) {
  if (event.key === "Enter") {
    event.preventDefault();
    button.click();
  }

});


function getTasks() {
  return localStorage.getItem("tasks")
    ? JSON.parse(localStorage.getItem("tasks"))
    : [];
}
function saveTask(task) {
  let tasks = getTasks();
  tasks.push(task);
  localStorage.setItem("tasks", JSON.stringify(tasks));
}
function loadTasks() {
  let tasks = getTasks();
  tasks.forEach(task => addTaskToUI(task));
}
function updateLocalStorage() {
  let tasks = [];
  document.querySelectorAll("#task-list li").forEach(li => {
    let checkbox = li.querySelector("input");
    let span = li.querySelector("span");

    tasks.push({
      text: span.innerText,
      completed: checkbox.checked
    });
  });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

