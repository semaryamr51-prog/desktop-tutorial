type Todo = {
    id: number;
    text: string;
    completed: boolean;
};

const taskInput = document.getElementById("taskInput") as HTMLInputElement;
const addBtn = document.getElementById("addBtn") as HTMLButtonElement;
const todoList = document.getElementById("todoList") as HTMLUListElement;
const itemsLeft = document.getElementById("itemsLeft") as HTMLSpanElement;

const clearCompleted = document.getElementById("clearCompleted") as HTMLButtonElement;
const clearAll = document.getElementById("clearAll") as HTMLButtonElement;

const filterButtons = document.querySelectorAll(".filter-btn");

let todos: Todo[] = [];
let currentFilter: string = "all";

function addTodo(): void {
    const text = taskInput.value.trim();

    if (text === "") {
        return;
    }

    const newTodo: Todo = {
        id: Date.now(),
        text: text,
        completed: false
    };

    todos.push(newTodo);

    taskInput.value = "";

    renderTodos();
}

function renderTodos(): void {
    todoList.innerHTML = "";

    let filteredTodos: Todo[] = todos;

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

function updateItemsLeft(): void {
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
            (button as HTMLElement).dataset.filter || "all";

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