// Cargar datos del localStorage al inicializar
let todoList = JSON.parse(localStorage.getItem('todoList')) || [];

renderTodoList()

function renderTodoList() {
  let todoListHTML = ``;

  todoList.forEach(function(todoObject, index) {
    const { name, dueDate } = todoObject;
    const html = `
      <div>${name}</div>
      <div>${dueDate}</div>
      <button onclick="
        deleteTodo(${index});
      " class="delete-todo-button">Delete</button> 
    `;
    todoListHTML += html;
  });
  document.querySelector(`.js-todo-list`).innerHTML = todoListHTML;
}

function addTodo() {
  const inputElement = document.querySelector(`.js-name-input`);
  const name = inputElement.value;

  const dateInputElement = document.querySelector(`.js-due-date-input`);
  const dueDate = dateInputElement.value;
  
  if (!inputElement.value || !dateInputElement.value) {
    alert('Por favor completa todos los campos');
    return;
  }

  todoList.push({
    name, 
    dueDate
  });

  // Guardar en localStorage
  saveToLocalStorage();

  inputElement.value = ``;
  dateInputElement.value = '';

  renderTodoList();
}

function deleteTodo(index) {
  todoList.splice(index, 1);
  // Guardar en localStorage después de eliminar
  saveToLocalStorage();
  renderTodoList();
}

function saveToLocalStorage() {
  localStorage.setItem('todoList', JSON.stringify(todoList));
}

// Función opcional para limpiar todo el localStorage
function clearAllTodos() {
  todoList = [];
  saveToLocalStorage();
  renderTodoList();
}