/**
 * app.js - TaskFlow Application Logic
 * Implements To-Do functionality using vanilla JS & localStorage.
 */

// -----------------------------------------------------------------------------
// 1. Core State
// -----------------------------------------------------------------------------
let tasks = [];
const STORAGE_KEY = 'todo_app_tasks';

// -----------------------------------------------------------------------------
// 2. DOM Elements
// -----------------------------------------------------------------------------
const todoForm = document.getElementById('todo-form');
const todoInput = document.getElementById('todo-input');
const todoList = document.getElementById('todo-list');
const remainingCountEl = document.getElementById('remaining-count');

// -----------------------------------------------------------------------------
// 3. Helper / Storage Functions
// -----------------------------------------------------------------------------

/**
 * Save current state to localStorage
 */
function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  updateRemainingCount();
}

/**
 * Load tasks from localStorage, or initialize with defaults if empty
 */
function loadTasks() {
  const storedTasks = localStorage.getItem(STORAGE_KEY);
  if (storedTasks) {
    tasks = JSON.parse(storedTasks);
  } else {
    // Default interactive placeholder tasks for first-time load
    tasks = [
      {
        id: 'default-1',
        text: 'Welcome to TaskFlow! 👋',
        completed: false,
        createdAt: Date.now() - 3000
      },
      {
        id: 'default-2',
        text: 'Click the checkbox on the left to complete a task',
        completed: false,
        createdAt: Date.now() - 2000
      },
      {
        id: 'default-3',
        text: 'Try editing me by clicking the edit icon on the right',
        completed: false,
        createdAt: Date.now() - 1000
      }
    ];
    saveTasks();
  }
}

/**
 * Calculate and render the remaining tasks count
 */
function updateRemainingCount() {
  const remainingCount = tasks.filter(task => !task.completed).length;
  remainingCountEl.textContent = `${remainingCount} task${remainingCount === 1 ? '' : 's'} left`;
}

// -----------------------------------------------------------------------------
// 4. UI Rendering Functions
// -----------------------------------------------------------------------------

/**
 * Render the task list dynamically based on local tasks array
 */
function render() {
  // Clear list contents
  todoList.innerHTML = '';

  if (tasks.length === 0) {
    const emptyMessage = document.createElement('li');
    emptyMessage.style.textAlign = 'center';
    emptyMessage.style.color = 'var(--text-muted)';
    emptyMessage.style.padding = '32px 0';
    emptyMessage.style.fontSize = '0.95rem';
    emptyMessage.textContent = 'All caught up! No tasks left.';
    todoList.appendChild(emptyMessage);
    return;
  }

  // Sort tasks: incomplete first, then completed. Secondary sort by creation time (newest first).
  const sortedTasks = [...tasks].sort((a, b) => {
    if (a.completed !== b.completed) {
      return a.completed ? 1 : -1;
    }
    return b.createdAt - a.createdAt;
  });

  sortedTasks.forEach(task => {
    const taskItem = createTaskDOMElement(task);
    todoList.appendChild(taskItem);
  });
}

/**
 * Helper to build single task element DOM tree
 */
function createTaskDOMElement(task) {
  const li = document.createElement('li');
  li.className = `todo-item ${task.completed ? 'completed' : ''}`;
  li.dataset.id = task.id;

  // Custom Checkbox Status Button
  const checkboxBtn = document.createElement('button');
  checkboxBtn.className = 'checkbox-btn';
  checkboxBtn.setAttribute('aria-label', task.completed ? 'Mark task incomplete' : 'Mark task complete');
  checkboxBtn.type = 'button';

  // Text container
  const textWrapper = document.createElement('div');
  textWrapper.className = 'todo-text-wrapper';

  const textSpan = document.createElement('span');
  textSpan.className = 'todo-text';
  textSpan.textContent = task.text;
  textWrapper.appendChild(textSpan);

  // Action Buttons Group
  const actionsDiv = document.createElement('div');
  actionsDiv.className = 'todo-actions';

  // Edit/Save Button
  const editBtn = document.createElement('button');
  editBtn.className = 'action-btn edit-btn';
  editBtn.setAttribute('aria-label', 'Edit task text');
  editBtn.type = 'button';
  editBtn.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
      <path d="M12.146.146a.5.5 0 0 1 .708 0l3 3a.5.5 0 0 1 0 .708l-10 10a.5.5 0 0 1-.168.11l-5 2a.5.5 0 0 1-.65-.65l2-5a.5.5 0 0 1 .11-.168l10-10zM11.207 2.5 13.5 4.793 14.793 3.5 12.5 1.207 11.207 2.5zm1.586 3L10.5 3.207 4 9.707V10h.5a.5.5 0 0 1 .5.5v.5h.5a.5.5 0 0 1 .5.5v.5h.293l6.5-6.5zm-9.761 5.175-.106.106-1.528 3.821 3.821-1.528.106-.106A.5.5 0 0 1 5 12.5V12h-.5a.5.5 0 0 1-.5-.5V11h-.5a.5.5 0 0 1-.468-.325z"/>
    </svg>
  `;

  // Delete Button
  const deleteBtn = document.createElement('button');
  deleteBtn.className = 'action-btn delete-btn';
  deleteBtn.setAttribute('aria-label', 'Delete task');
  deleteBtn.type = 'button';
  deleteBtn.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
      <path d="M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5zm2.5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5zm3 .5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0V6z"/>
      <path fill-rule="evenodd" d="M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1H6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1h3.5a1 1 0 0 1 1 1v1zM4.118 4 4 4.059V13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4.059L11.882 4H4.118zM2.5 3V2h11v1h-11z"/>
    </svg>
  `;

  actionsDiv.appendChild(editBtn);
  actionsDiv.appendChild(deleteBtn);

  li.appendChild(checkboxBtn);
  li.appendChild(textWrapper);
  li.appendChild(actionsDiv);

  return li;
}

// -----------------------------------------------------------------------------
// 5. Task Actions (State Mutators)
// -----------------------------------------------------------------------------

/**
 * Add a new task to the array
 */
function addTask(text) {
  const trimmed = text.trim();
  if (!trimmed) return;

  const newTask = {
    id: 'task-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9),
    text: trimmed,
    completed: false,
    createdAt: Date.now()
  };

  tasks.push(newTask);
  saveTasks();
  render();
}

/**
 * Toggle task completion status
 */
function toggleTask(id) {
  tasks = tasks.map(task => {
    if (task.id === id) {
      return { ...task, completed: !task.completed };
    }
    return task;
  });
  saveTasks();
  render();
}

/**
 * Update text of a specific task
 */
function updateTaskText(id, newText) {
  const trimmed = newText.trim();
  if (!trimmed) return; // Ignore empty edits

  tasks = tasks.map(task => {
    if (task.id === id) {
      return { ...task, text: trimmed };
    }
    return task;
  });
  saveTasks();
  render();
}

/**
 * Delete a task with visual animation fade-out
 */
function deleteTask(id, taskElement) {
  // Add deleting animation class
  taskElement.classList.add('deleting');

  // Wait for the slideOut CSS animation to finish
  taskElement.addEventListener('animationend', () => {
    tasks = tasks.filter(task => task.id !== id);
    saveTasks();
    render();
  }, { once: true });
}

/**
 * Toggle between editing input and static display text
 */
function startEditTask(id, taskElement) {
  const textWrapper = taskElement.querySelector('.todo-text-wrapper');
  const textSpan = textWrapper.querySelector('.todo-text');
  const editBtn = taskElement.querySelector('.edit-btn');
  const isEditing = taskElement.classList.contains('editing');

  if (isEditing) {
    // If already editing, save current value
    const input = textWrapper.querySelector('.edit-input');
    updateTaskText(id, input.value);
  } else {
    // Start editing mode
    taskElement.classList.add('editing');
    
    // Save original text
    const originalText = textSpan.textContent;

    // Replace text span with input element
    const input = document.createElement('input');
    input.type = 'text';
    input.className = 'edit-input';
    input.value = originalText;
    
    textWrapper.innerHTML = '';
    textWrapper.appendChild(input);

    // Swap edit icon to check/save icon
    editBtn.innerHTML = `
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
        <path d="M13.854 3.646a.5.5 0 0 1 0 .708l-7 7a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 1 1 .708-.708L6.5 10.293l6.646-6.647a.5.5 0 0 1 .708 0z"/>
      </svg>
    `;
    editBtn.setAttribute('aria-label', 'Save task text');

    input.focus();

    // Key handlers for editing input
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        updateTaskText(id, input.value);
      } else if (e.key === 'Escape') {
        // Cancel edits - re-render list to undo DOM modifications
        render();
      }
    });

    // Handle blur event to save text changes when user clicks away
    input.addEventListener('blur', () => {
      // Small timeout to allow potential button clicks to resolve first
      setTimeout(() => {
        // Make sure the element is still in the document and is in edit mode
        if (document.body.contains(input)) {
          updateTaskText(id, input.value);
        }
      }, 150);
    });
  }
}

// -----------------------------------------------------------------------------
// 6. Event Handlers
// -----------------------------------------------------------------------------

// Form submit event (add new task)
todoForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const text = todoInput.value;
  addTask(text);
  todoInput.value = '';
  todoInput.focus();
});

// Click delegation on list container (for edit, delete, complete)
todoList.addEventListener('click', (e) => {
  const target = e.target;
  const taskElement = target.closest('.todo-item');
  if (!taskElement) return;

  const id = taskElement.dataset.id;

  // Complete status button clicked
  if (target.closest('.checkbox-btn')) {
    toggleTask(id);
    return;
  }

  // Delete button clicked
  if (target.closest('.delete-btn')) {
    deleteTask(id, taskElement);
    return;
  }

  // Edit / Save button clicked
  if (target.closest('.edit-btn')) {
    startEditTask(id, taskElement);
    return;
  }
});

// -----------------------------------------------------------------------------
// 7. Initialization
// -----------------------------------------------------------------------------
loadTasks();
render();
updateRemainingCount();
