let listItem = document.getElementById("list_item");
let addButton = document.getElementById("add_button");
let inputValue = document.getElementById("input_val");

function getTasks() {
  //[{...}]
  return JSON.parse(localStorage.getItem("tasks")) || [];
}

function saveTasks(tasks) {
  //{...}

  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks(filter = "all") {
  let tasks = getTasks();
  listItem.innerHTML = "";

  tasks.forEach((task, index) => {

    if (filter === "all" || filter === task.status) {

      listItem.innerHTML += `
        <li class="list_unity">
          <input
            type="checkbox"
            class="check"
            data-index="${index}"
            ${task.status === "completed" ? "checked" : ""}
          >
          ${task.task}
          <i class="fa-solid fa-circle-xmark delete" data-index="${index}"></i>
        </li>
      `;

    }

  });
}

// Load tasks when page opens
renderTasks();

// Add Task
addButton.addEventListener("click", () => {
  let task = inputValue.value.trim(); // value from input

  if (task === "") return; // if input box is empty then return nothing

  let tasks = getTasks(); //[{...}] called

  tasks.push({
    task: task,
    status: "pending",
  }); //pushed new task to the tasks(getTask()) with default pending state

  saveTasks(tasks); //{...} saved this task in localStorage
  inputValue.value = ""; //input box ko empty kr diya
  renderTasks();
});

// Update Status
listItem.addEventListener("change", (e) => {
  // console.log(e) it provide Event object where checked unchecked values present
  if (!e.target.classList.contains("check")) return; // if value="check" present then don't return anything

  let tasks = getTasks(); //[{...}] called

  let index = e.target.dataset.index; //take out index
  console.log(e);

  tasks[index].status = e.target.checked ? "completed" : "pending";
  //{} it means tasks{0}usme jo status= true?completed:"pending"
  saveTasks(tasks);
});
//Delete Task
listItem.addEventListener("click", (e) => {
  if (!e.target.classList.contains("delete")) return;

  let tasks = getTasks();
  let index = e.target.dataset.index;

  tasks.splice(index, 1);

  saveTasks(tasks);
  renderTasks();
});

// All
document.getElementById("all_button").addEventListener("click", () => {
  renderTasks("all");
});

// Pending
document.getElementById("pending_button").addEventListener("click", () => {
  renderTasks("pending");
});

// Completed
document.getElementById("completed_button").addEventListener("click", () => {
  renderTasks("completed");
});

// Clear All
document.getElementById("clear_all_button").addEventListener("click", () => {
  localStorage.removeItem("tasks");
  renderTasks();
});
