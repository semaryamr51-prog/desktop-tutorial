const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const todoList = document.getElementById("todoList");
const itemsLeft = document.getElementById("itemsLeft");
const clearCompleted = document.getElementById("clearCompleted");
const clearAll = document.getElementById("clearAll");
const filterButtons = document.querySelectorAll(".filter-btn");
let todos = [];
let currentFilter = "all";
function addTodo() {
    const text = taskInput.value.trim();
    if (text === "") {
        return;
    }
    const newTodo = {
        id: Date.now(),
        text: text,
        completed: false
    };
    todos.push(newTodo);
    taskInput.value = "";
    renderTodos();
}
function renderTodos() {
    todoList.innerHTML = "";
    let filteredTodos = todos;
    if (currentFilter === "active") {
        filteredTodos = todos.filter(todo => !todo.completed);
    }
    else if (currentFilter === "completed") {
        filteredTodos = todos.filter(todo => todo.completed);
    }
    filteredTodos.forEach(todo => {
        const li = document.createElement("li");
        li.classList.add("todo-item");
        if (todo.completed) {
            li.classList.add("completed");
        }
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = todo.completed;
        checkbox.addEventListener("change", () => {
            todo.completed = checkbox.checked;
            renderTodos();
        });
        const span = document.createElement("span");
        span.textContent = todo.text;
        span.classList.add("todo-text");
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "×";
        deleteBtn.classList.add("delete-btn");
        deleteBtn.addEventListener("click", () => {
            todos = todos.filter(item => item.id !== todo.id);
            renderTodos();
        });
        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(deleteBtn);
        todoList.appendChild(li);
    });
    updateItemsLeft();
}
function updateItemsLeft() {
    const activeTodos = todos.filter(todo => !todo.completed);
    itemsLeft.textContent = `${activeTodos.length} items left`;
}
addBtn.addEventListener("click", addTodo);
taskInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        addTodo();
    }
});
filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        filterButtons.forEach(btn => {
            btn.classList.remove("active-filter");
        });
        button.classList.add("active-filter");
        currentFilter =
            button.dataset.filter || "all";
        renderTodos();
    });
});
clearCompleted.addEventListener("click", () => {
    todos = todos.filter(todo => !todo.completed);
    renderTodos();
});
clearAll.addEventListener("click", () => {
    todos = [];
    renderTodos();
});
renderTodos();
export {};
//# sourceMappingURL=scripts.js.map