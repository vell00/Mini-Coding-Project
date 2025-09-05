document.addEventListener("DOMContentLoaded", () => {
  const todoForm = document.getElementById("todo-form");
  const todoInput = document.getElementById("todo-input");
  const todoDate = document.getElementById("todo-date");
  const todoList = document.getElementById("todo-list");
  const deleteAllBtn = document.getElementById("delete-all-btn");
  const filterBtn = document.getElementById("filter-btn");

  let todos = [];

  function renderTodos(filter = false) {
    todoList.innerHTML = "";
    let displayTodos = filter ? todos.filter(t => !t.completed) : todos;

    if (displayTodos.length === 0) {
      todoList.innerHTML = `<tr><td colspan="4" class="empty">No task found</td></tr>`;
      return;
    }

    displayTodos.forEach((todo, index) => {
      const row = document.createElement("tr");

      row.innerHTML = `
        <td>${todo.text}</td>
        <td>${todo.date || "-"}</td>
        <td>${todo.completed ? "Done" : "Pending"}</td>
        <td>
          <button onclick="toggleStatus(${index})">✔</button>
          <button onclick="deleteTodo(${index})">🗑</button>
        </td>
      `;
      todoList.appendChild(row);
    });
  }

  todoForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = todoInput.value.trim();
    const date = todoDate.value;

    if (!text) {
      alert("Please enter a task!");
      return;
    }

    todos.push({ text, date, completed: false });
    todoInput.value = "";
    todoDate.value = "";
    renderTodos();
  });

  filterBtn.addEventListener("click", () => renderTodos(true));

  deleteAllBtn.addEventListener("click", () => {
    if (confirm("Delete all tasks?")) {
      todos = [];
      renderTodos();
    }
  });

  window.toggleStatus = (index) => {
    todos[index].completed = !todos[index].completed;
    renderTodos();
  };

  window.deleteTodo = (index) => {
    todos.splice(index, 1);
    renderTodos();
  };

  renderTodos();
});
