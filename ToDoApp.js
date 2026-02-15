//  elements that we need
const todoList = document.getElementById('todo-list');
const addButton = document.getElementById('add-button');
const newTodoInput = document.getElementById('new-todo');

// Create a new todo item and add it to the list
function addTodo(text, completed = false) {
  const li = document.createElement('li');
  li.className = 'todo-item';
  if (completed) li.classList.add('completed');

  li.innerHTML = `
    <input type="checkbox" ${completed ? 'checked' : ''}>
    <label>${text}</label>
    <div class="todo-actions">
      <div class="icon edit-icon"><img src="edit.png" alt="Edit"></div>
      <div class="icon delete-icon"><img src="delete.png" alt="Delete"></div>
    </div>
  `;

  todoList.appendChild(li);
}

// button click handler function
function handleAddButtonClick() {
  const text = newTodoInput.value.trim();
  if (text) {
    addTodo(text);
    newTodoInput.value = '';
  }
}

// Toggle completed state for when the checkbox is clickedd
function toggleTodoCompleted(checkbox) {
  const item = checkbox.closest('.todo-item');
  item.classList.toggle('completed', checkbox.checked);
}

// Delete a todo list item
function deleteTodoItem(element) {
  element.closest('.todo-item').remove();
}

// Edit a item in todo using a prompt
function editTodoItem(element) {
  const item = element.closest('.todo-item');
  const label = item.querySelector('label');
  const newText = prompt('Edit task:', label.textContent);  //
  if (newText && newText.trim() !== '') {
    label.textContent = newText.trim();
  }
}

// Event use to delete for clicks inside the todo list
function handleTodoListClick(e) {
  const target = e.target;

  if (target.type === 'checkbox') {
    toggleTodoCompleted(target);
  } else if (target.closest('.delete-icon')) {
    deleteTodoItem(target);
  } else if (target.closest('.edit-icon')) {
    editTodoItem(target);
  }
}

//  adding with Enter key
newTodoInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') handleAddButtonClick();
});

// Attach main event listeners
addButton.addEventListener('click', handleAddButtonClick);
todoList.addEventListener('click', handleTodoListClick);

// Some sample tasks to start with
const sampleTasks = [
  '1hr Exercise',
  'NEWS Paper Reading',
  'English Communication Practice',
  'JAVA Tutorials',
  'HackerRank + LEETCode Problems',
  'Mini Project work',
  'Python Practice',
  'NODE JS Lectures'
];

sampleTasks.forEach(task => addTodo(task, false));