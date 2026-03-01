const API_URL = "http://localhost:5000/api/todos";

document.addEventListener("DOMContentLoaded", fetchTodos);

async function fetchTodos() {
  const res = await fetch(API_URL);
  const todos = await res.json();

  const list = document.getElementById("todoList");
  list.innerHTML = "";

  todos.forEach(todo => {
    const li = document.createElement("li");
    li.className = todo.completed ? "completed" : "";

    li.innerHTML = `
      ${todo.title}
      <div>
        <button onclick="toggleComplete('${todo._id}', ${todo.completed})">✔</button>
        <button onclick="editTodo('${todo._id}', '${todo.title}')">Edit</button>
        <button onclick="deleteTodo('${todo._id}')">X</button>
      </div>
    `;

    list.appendChild(li);
  });
}

async function addTodo() {
  const input = document.getElementById("todoInput");
  const title = input.value;

  if (!title) return;

  await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title })
  });

  input.value = "";
  fetchTodos();
}

async function toggleComplete(id, completed) {
  await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ completed: !completed })
  });

  fetchTodos();
}

async function editTodo(id, oldTitle) {
  const newTitle = prompt("Edit todo:", oldTitle);
  if (!newTitle) return;

  await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title: newTitle })
  });

  fetchTodos();
}

async function deleteTodo(id) {
  await fetch(`${API_URL}/${id}`, {
    method: "DELETE"
  });

  fetchTodos();
}