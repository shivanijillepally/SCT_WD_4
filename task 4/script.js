const form = document.getElementById('todo-form');
const taskList = document.getElementById('task-list');
const taskInput = document.getElementById('task-input');
const datetimeInput = document.getElementById('datetime');

form.addEventListener('submit', function (e) {
  e.preventDefault();

  const taskText = taskInput.value.trim();
  const dateTime = datetimeInput.value;

  if (taskText === '' || dateTime === '') return;

  const li = document.createElement('li');

  const taskInfo = document.createElement('div');
  taskInfo.className = 'task-info';
  taskInfo.innerHTML = `<strong>${taskText}</strong><small>${new Date(dateTime).toLocaleString()}</small>`;

  const actions = document.createElement('div');
  actions.className = 'task-actions';

  const completeBtn = document.createElement('button');
  completeBtn.textContent = '✅';
  completeBtn.onclick = () => {
    li.classList.toggle('completed');
  };

  const editBtn = document.createElement('button');
  editBtn.textContent = '✏️';
  editBtn.onclick = () => {
    const newTask = prompt('Edit task:', taskText);
    if (newTask) {
      taskInfo.querySelector('strong').textContent = newTask;
    }
  };

  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = '🗑️';
  deleteBtn.onclick = () => li.remove();

  actions.append(completeBtn, editBtn, deleteBtn);
  li.append(taskInfo, actions);
  taskList.appendChild(li);

  form.reset();
});
