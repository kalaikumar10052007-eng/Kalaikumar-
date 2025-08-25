document.addEventListener("DOMContentLoaded", () => {

  const taskInput = document.getElementById("taskInput");

  const addTaskBtn = document.getElementById("addTaskBtn");

  const taskList = document.getElementById("taskList");

  // Add task function

  function addTask() {

    const taskText = taskInput.value.trim();

    if (taskText === "") return;

    // Create new task item

    const li = document.createElement("li");

    li.textContent = taskText;

    // Toggle complete on click

    li.addEventListener("click", () => {

      li.classList.toggle("completed");

    });

    // Delete button

    const deleteBtn = document.createElement("button");

    deleteBtn.textContent = "✖";

    deleteBtn.classList.add("deleteBtn");

    deleteBtn.addEventListener("click", (e) => {

      e.stopPropagation(); // Prevent completing when deleting

      li.remove();

    });

    li.appendChild(deleteBtn);

    taskList.appendChild(li);

    // Clear input

    taskInput.value = "";

  }

  // Add task with button

  addTaskBtn.addEventListener("click", addTask);

  // Add task with Enter key

  taskInput.addEventListener("keydown", (e) => {

    if (e.key === "Enter") addTask();

  });

});