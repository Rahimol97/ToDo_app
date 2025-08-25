// Select elements
const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

// Add Task Event
addTaskBtn.addEventListener("click", addTask);
taskInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") addTask();
});

function addTask() {
  const taskText = taskInput.value.trim();
  if (taskText === "") {
    alert("Please enter a task");
    return;
  }

  // Create list item
  const li = document.createElement("li");
  li.className = "list-group-item d-flex justify-content-between align-items-center";

  // Task text span
  const span = document.createElement("span");
  span.textContent = taskText;
  span.classList.add("task-text");

  // Buttons wrapper
  const btnGroup = document.createElement("div");

  // Complete button 
  const completeBtn = document.createElement("button");
  completeBtn.innerHTML = "✔"; 
  completeBtn.className = "btn btn-success btn-sm me-2";
  completeBtn.addEventListener("click", () => {
    markTaskCompleted(li);
  });

  // Edit
  const editBtn = document.createElement("button");
  editBtn.textContent = "Edit";
  editBtn.className = "btn btn-warning btn-sm me-2";
  editBtn.addEventListener("click", () => {
    const newTask = prompt("Edit your task:", span.textContent);
    if (newTask) span.textContent = newTask;
  });

  // Delete
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.className = "btn btn-danger btn-sm";
  deleteBtn.addEventListener("click", () => {
    li.remove();
  });

  // Append buttons
  btnGroup.appendChild(completeBtn);
  btnGroup.appendChild(editBtn);
  btnGroup.appendChild(deleteBtn);

  // Append list item
  li.appendChild(span);
  li.appendChild(btnGroup);
  taskList.appendChild(li);

  // Clear input
  taskInput.value = "";
}

// Mark task as completed 
function markTaskCompleted(taskItem) {
  taskItem.classList.toggle("completed");

}
