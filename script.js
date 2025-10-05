const todoInput = document.getElementById("todoInput");
const addBtn = document.getElementById("addBtn");
const todoList = document.getElementById("todoList");

let todos = [];
let editIndex = null;

function renderTodos() {
  todoList.innerHTML = "";
  todos.forEach((todo, index) => {
    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = todo.text;
    if (todo.completed) span.classList.add("completed");
    li.appendChild(span);

    const actions = document.createElement("div");
    actions.classList.add("actions");

    const editBtn = document.createElement("button");
    editBtn.textContent = "Sửa";
    editBtn.classList.add("edit");
    editBtn.onclick = () => editTodo(index);

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Xóa";
    deleteBtn.classList.add("delete");
    deleteBtn.onclick = () => deleteTodo(index);

    const doneBtn = document.createElement("button");
    doneBtn.textContent = "Hoàn thành";
    doneBtn.classList.add("done");
    doneBtn.onclick = () => toggleComplete(index);

    actions.append(editBtn, deleteBtn, doneBtn);
    li.appendChild(actions);

    todoList.appendChild(li);
  });
}

function addTodo() {
  const text = todoInput.value.trim();
  if (text === "") return;

  if (editIndex !== null) {
    todos[editIndex].text = text;
    editIndex = null;
    addBtn.textContent = "Thêm";
    addBtn.className = "add-btn";
  } else {
    todos.push({ text, completed: false });
  }

  todoInput.value = "";
  renderTodos();
}

function editTodo(index) {
  todoInput.value = todos[index].text;
  editIndex = index;
  addBtn.textContent = "Cập nhật";
  addBtn.className = "update-btn";
}

function deleteTodo(index) {
  todos.splice(index, 1);
  renderTodos();
}

function toggleComplete(index) {
  todos[index].completed = !todos[index].completed;
  renderTodos();
}

addBtn.addEventListener("click", addTodo);
renderTodos();
