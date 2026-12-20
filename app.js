const todoForm = document.querySelector("form");
const todoInput = document.getElementById("todo-input");
const todoListUL = document.getElementById("todo-list");

// Load any saved tasks and show them immediately
let allTodos = getTodos();
updateTodoList();

todoForm.addEventListener("submit", function (e) {
  e.preventDefault(); // stop page refresh on submit
  addTodo();
});

// Reads the input, adds a new task object, clears the input, saves and re-renders
function addTodo() {
  const todoText = todoInput.value.trim();

  if (todoText.length > 0) {
    const todoObject = {
      text: todoText,
      completed: false,
    };

    allTodos.unshift(todoObject); // new tasks go to the top
    todoInput.value = "";
    updateTodoList();
    saveTodos();
  } else {
    alert("Oops! You need to enter a task before adding it to the list.");
  }
}

// Rebuilds the whole list in the UI from the array
function updateTodoList() {
  todoListUL.innerHTML = "";
  allTodos.forEach((todo, todoIndex) => {
    const todoItem = createTodoItem(todo, todoIndex);
    todoListUL.append(todoItem);
  });
}

// Builds one <li> with checkbox, text, edit and delete buttons
function createTodoItem(todo, todoIndex) {
  const todoId = "todo-" + todoIndex;
  const todoLI = document.createElement("li");
  const todoText = todo.text;
  todoLI.className = "todo";

  todoLI.innerHTML = `    
    <input type="checkbox" id="${todoId}">
    <label class="custom-checkbox" for="${todoId}">
        <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="transparent">
            <path d="M382-240 154-468l57-57 171 171 367-367 57 57-424 424Z" />
        </svg>
    </label>
    <label for="${todoId}" class="todo-txt">${todoText}</label>
    <button class="edit-btn">
        <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px">
        <path d="M200-200h57l391-391-57-57-391 391v57Zm-80 80v-170l528-527q12-11 26.5-17t30.5-6q16 0 31 6t26 18l55 56q12 11 17.5 26t5.5 30q0 16-5.5 30.5T817-647L290-120H120Zm640-584-56-56 56 56Zm-141 85-28-29 57 57-29-28Z"/></svg>
    </button> 
    <button class="delete-btn">
        <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px">
            <path d="M280-120q-33 0-56.5-23.5T200-200v-520h-40v-80h200v-40h240v40h200v80h-40v520q0 33-23.5 56.5T680-120H280Zm400-600H280v520h400v-520ZM360-280h80v-360h-80v360Zm160 0h80v-360h-80v360ZM280-720v520-520Z" />
        </svg>
    </button>
`;

  const deleteBtn = todoLI.querySelector(".delete-btn");
  deleteBtn.addEventListener("click", () => {
    if (confirm("Delete this task?")) {
      deleteTodoItem(todoIndex);
    }
  });

  const editBtn = todoLI.querySelector(".edit-btn");
  editBtn.addEventListener("click", () => {
    editTodoItem(todoIndex);
  });

  // Prompts for new text and updates the task if valid
  function editTodoItem(todoIndex) {
    const currentText = allTodos[todoIndex].text;
    const newText = prompt("Edit your task:", currentText);

    if (newText !== null && newText.trim().length > 0) {
      allTodos[todoIndex].text = newText.trim();
      saveTodos();
      updateTodoList();
    }
  }

  const checkbox = todoLI.querySelector("input");
  // Updates completion status when the checkbox is toggled
  checkbox.addEventListener("change", () => {
    allTodos[todoIndex].completed = checkbox.checked;
    saveTodos();
  });

  checkbox.checked = todo.completed; // reflect saved status on load

  return todoLI;
}

// Removes the task at todoIndex, then saves and re-renders
function deleteTodoItem(todoIndex) {
  allTodos = allTodos.filter((_, i) => i !== todoIndex); // keep everything except the clicked index; "_" ignores the unused item value
  saveTodos();
  updateTodoList();
}

// Writes the current task array to localStorage
function saveTodos() {
  localStorage.setItem("todos", JSON.stringify(allTodos));
}

// Reads the saved task array from localStorage, or starts empty
function getTodos() {
  return JSON.parse(localStorage.getItem("todos") || "[]");
}
