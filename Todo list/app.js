// Variable global para la lista de tareas
let todoList = [];

// Esperar a que el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', async function() {
  // Cargar datos del localStorage al inicializar
  const stored = localStorage.getItem('todoList');
  if (stored) {
    todoList = JSON.parse(stored);
  }
  
  // Renderizar la lista inicial
  await renderTodoList();
});

async function renderTodoList() {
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

async function addTodo() {
  const inputElement = document.querySelector(`.js-name-input`);
  const name = inputElement.value;

  const dateInputElement = document.querySelector(`.js-due-date-input`);
  const dueDate = dateInputElement.value;
  
  if (!inputElement.value || !dateInputElement.value) {
    // Notificación de advertencia
    Toastify({
      text: "⚠️ Por favor completa todos los campos",
      duration: 3000,
      gravity: "top",
      position: "center",
      style: {
        background: "linear-gradient(to right, #ff6b6b, #ee5a6f)",
      }
    }).showToast();
    return;
  }

  todoList.push({
    name, 
    dueDate
  });

  // Guardar en localStorage de forma asíncrona
  await saveToLocalStorage();

  inputElement.value = ``;
  dateInputElement.value = '';

  await renderTodoList();
  
  // Notificación de éxito
  Toastify({
    text: "¡Tarea agregada con éxito!",
    duration: 3000,
    gravity: "top",
    position: "center",
    style: {
      background: "linear-gradient(to right, #00b09b, #96c93d)",
    }
  }).showToast();
}

async function deleteTodo(index) {
  todoList.splice(index, 1);
  // Guardar en localStorage después de eliminar
  await saveToLocalStorage();
  await renderTodoList();
  
  // Notificación de eliminación
  Toastify({
    text: "Tarea eliminada",
    duration: 3000,
    gravity: "top",
    position: "center",
    style: {
      background: "linear-gradient(to right, #f52032ff, #f75206ff)",
    }
  }).showToast();
}

async function saveToLocalStorage() {
  return new Promise((resolve) => {
    localStorage.setItem('todoList', JSON.stringify(todoList));
    resolve();
  });
}

// Función opcional para limpiar todo el localStorage
async function clearAllTodos() {
  todoList = [];
  await saveToLocalStorage();
  await renderTodoList();
}