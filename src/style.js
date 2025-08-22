// Select elements
const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

// Add task when button clicked
addBtn.addEventListener("click", addTask);

function addTask() {
  const taskText = input.value.trim();

  if (taskText === "") {
    alert("Please enter a task!");
    return;
  }

  // Create <li>
  const li = document.createElement("li");
  li.innerHTML = `
    <span onclick="toggleComplete(this)">${taskText}</span>
    <button class="delete" onclick="deleteTask(this)">X</button>
  `;

  taskList.appendChild(li);
  input.value = ""; // clear input
}

// Toggle completed task
function toggleComplete(task) {
  task.parentElement.classList.toggle("completed");
}

// Delete task
function deleteTask(button) {
  button.parentElement.remove();
}
