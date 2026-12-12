// --- 1. Grab HTML Elements ---
const taskInput = document.getElementById('task-input');
const timeInput = document.getElementById('time-input');
const addBtn = document.getElementById('add-btn');
const taskList = document.getElementById('task-list');
const taskCount = document.getElementById('task-count');
const emptyMsg = document.getElementById('empty-msg');

// --- 2. Load Saved Tasks from localStorage ---
// JSON.parse converts the saved string back into a JS array
let tasks = JSON.parse(localStorage.getItem('myTasks')) || [];

function saveTasks() {
  // localStorage only stores text, so JSON.stringify converts our array to a string
  localStorage.setItem('myTasks', JSON.stringify(tasks));
}

// --- 3. Render (Draw) the List on Screen ---
function renderTasks() {
  taskList.innerHTML = ''; // Clear current list before redrawing

  // Show/hide the "No tasks yet" message
  emptyMsg.classList.toggle('hidden', tasks.length > 0);

  // Update the pending counter
  const pending = tasks.filter((t) => !t.done).length;
  taskCount.textContent = `${pending} pending`;

  tasks.forEach((task) => {
    const li = document.createElement('li');
    li.className = `task-item ${task.done ? 'done' : ''} ${task.reminded ? 'due' : ''}`;

    // Left side: checkbox + task text (clicking toggles done)
    const leftDiv = document.createElement('div');
    leftDiv.className = 'task-left';
    leftDiv.addEventListener('click', () => toggleTask(task.id));

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = task.done;

    const span = document.createElement('span');
    span.className = 'task-text';
    span.textContent = task.text;

    leftDiv.appendChild(checkbox);
    leftDiv.appendChild(span);
    li.appendChild(leftDiv);

    // Optional reminder badge
    if (task.time) {
      const badge = document.createElement('span');
      badge.className = 'reminder-badge';
      badge.textContent = task.time;
      li.appendChild(badge);
    }

    // Delete button
    const delBtn = document.createElement('button');
    delBtn.className = 'delete-btn';
    delBtn.textContent = '✕';
    delBtn.addEventListener('click', () => deleteTask(task.id));
    li.appendChild(delBtn);

    taskList.appendChild(li);
  });
}

// --- 4. Add, Toggle, and Delete Functions ---
function addTask() {
  const text = taskInput.value.trim();
  if (!text) return; // Ignore empty clicks

  const newTask = {
    id: Date.now(),         // Unique ID using current timestamp
    text: text,
    time: timeInput.value,  // "HH:MM" or empty string
    done: false,
    reminded: false
  };

  tasks.unshift(newTask); // Add to top of the list
  saveTasks();
  renderTasks();

  // Clear inputs
  taskInput.value = '';
  timeInput.value = '';
  taskInput.focus();
}

function toggleTask(id) {
  tasks = tasks.map((task) =>
    task.id === id ? { ...task, done: !task.done, reminded: false } : task
  );
  saveTasks();
  renderTasks();
}

function deleteTask(id) {
  tasks = tasks.filter((task) => task.id !== id);
  saveTasks();
  renderTasks();
}

// --- 5. Event Listeners ---
addBtn.addEventListener('click', addTask);

// Also add task when pressing Enter inside the text box
taskInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') addTask();
});

// --- 6. Simple Reminder Checker (runs every 10 seconds) ---
function checkReminders() {
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  const currentTime = `${hh}:${mm}`;

  let updated = false;
  tasks.forEach((task) => {
    if (task.time === currentTime && !task.done && !task.reminded) {
      task.reminded = true;
      updated = true;
      alert(`Reminder: ${task.text}`);
    }
  });

  if (updated) {
    saveTasks();
    renderTasks();
  }
}

setInterval(checkReminders, 10000);

// Draw saved tasks when the page first loads
renderTasks();

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js');
  });
}