const form = document.getElementById("form");
const input = document.getElementById("input");
const list = document.getElementById("list");
const message = document.getElementById("message");
const count = document.getElementById("count");


// Array som innehåller alla todos
const todos = [];


// Lägg till todo
form.addEventListener("submit", function (event) {

    // Förhindrar att sidan laddas om
    event.preventDefault();

    const text = input.value.trim();


    // Om input är tom
    if (text === "") {

        message.textContent = "Input must not be empty";

        // Starta om animationen
        message.classList.remove("error-animation");
        void message.offsetWidth;
        message.classList.add("error-animation");

        return;
    }


    // Ta bort eventuellt felmeddelande
    message.textContent = "";


    // Skapa objektet som sparas i arrayen
    const todo = {
        text: text,
        done: false
    };

    todos.push(todo);


    // Skapa li
    const li = document.createElement("li");


    // Skapa texten
    const todoText = document.createElement("button");

    todoText.textContent = todo.text;
    todoText.classList.add("todo-text");

    todoText.setAttribute("aria-pressed", "false");


    // Skapa delete-knappen
    const deleteButton = document.createElement("button");

    deleteButton.textContent = "🗑️";
    deleteButton.classList.add("delete-button");

    deleteButton.setAttribute("aria-label", "Delete " + text);


    // Lägg till text och papperskorg i li
    li.appendChild(todoText);
    li.appendChild(deleteButton);


    // Lägg till uppgiften i listan
    list.appendChild(li);


    // Klick på todo = completed
    todoText.addEventListener("click", function () {

        todo.done = !todo.done;

        li.classList.toggle("done", todo.done);

        todoText.setAttribute("aria-pressed", todo.done);

        updateCount();
    });


    // Radera todo
    deleteButton.addEventListener("click", function () {

        const index = todos.indexOf(todo);

        if (index !== -1) {
            todos.splice(index, 1);
        }

        li.remove();

        updateCount();
    });


    // Töm input
    input.value = "";

    // Placera markören i input igen
    input.focus();
});


// Uppdatera räknaren
function updateCount() {

    const completedTodos = todos.filter(function (todo) {
        return todo.done === true;
    });

    count.textContent = completedTodos.length;
}