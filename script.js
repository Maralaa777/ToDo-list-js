// script.js

const todoInput = document.querySelector("#todoInput");
const addBtn = document.querySelector("#addBtn");
const todoList = document.querySelector("#todoList");

let todos = JSON.parse(localStorage.getItem("todos")) || [];

renderTodos();

addBtn.addEventListener("click", addTodo);

todoInput.addEventListener("keydown", function(e){
  if(e.key === "Enter"){
    addTodo();
  }
});

function addTodo(){

  const text = todoInput.value.trim();

  if(text === ""){
    alert("할 일을 입력하세요!");
    return;
  }

  const todo = {
    id: Date.now(),
    text: text,
    completed: false
  };

  todos.push(todo);

  saveTodos();

  renderTodos();

  todoInput.value = "";
}

function renderTodos(){

  todoList.innerHTML = "";

  todos.forEach(todo => {

    const li = document.createElement("li");

    if(todo.completed){
      li.classList.add("completed");
    }

    li.innerHTML = `
      <span>${todo.text}</span>

      <div class="button-group">
        <button class="complete-btn" onclick="toggleComplete(${todo.id})">
          완료
        </button>

        <button class="edit-btn" onclick="editTodo(${todo.id})">
          수정
        </button>

        <button class="delete-btn" onclick="deleteTodo(${todo.id})">
          삭제
        </button>
      </div>
    `;

    todoList.appendChild(li);
  });
}

function toggleComplete(id){

  todos = todos.map(todo => {
    if(todo.id === id){
      todo.completed = !todo.completed;
    }
    return todo;
  });

  saveTodos();
  renderTodos();
}

function editTodo(id){

  const newText = prompt("수정할 내용을 입력하세요.");

  if(newText === null || newText.trim() === ""){
    return;
  }

  todos = todos.map(todo => {
    if(todo.id === id){
      todo.text = newText;
    }
    return todo;
  });

  saveTodos();
  renderTodos();
}

function deleteTodo(id){

  todos = todos.filter(todo => todo.id !== id);

  saveTodos();
  renderTodos();
}

function saveTodos(){
  localStorage.setItem("todos", JSON.stringify(todos));
}