# Application Specification

This document details the functional specifications, user interface guidelines, data schema, and structural layout of the **Simple To-Do List Web App**.

---

## 1. Project Structure

The project will consist of three files in the root folder:
*   `index.html`: Holds the page structure and semantic elements.
*   `style.css`: Contains CSS rules, theme variables, and responsive layout guidelines.
*   `app.js`: Contains JavaScript logic for task management, event listeners, rendering, and `localStorage` syncing.

---

## 2. UI/UX Design & Aesthetic Goals

Consistent with premium design expectations, the app will feature:
*   **Theme**: Modern dark mode by default with rich accent colors (indigo/violet gradients).
*   **Vibe**: Glassmorphism container (semi-transparent card with subtle backdrop-filter blur, border-radius, and light border highlights).
*   **Typography**: Clean sans-serif fonts (e.g., 'Inter' or 'Outfit' from Google Fonts).
*   **Interactions**:
    *   Smooth transitions for check/uncheck status.
    *   Fade-out/shrink animations when a task is deleted.
    *   Visual focus states for keyboard navigation.
    *   Delightful hover states on all interactive buttons.

---

## 3. Data Schema

A single task will be represented as a JavaScript object with the following properties:

```typescript
interface Task {
  id: string;        // Unique identifier (timestamp or UUID)
  text: string;      // The actual content of the task
  completed: boolean; // Status indicator
  createdAt: number; // Timestamp for sorting
}
```

The app's collection of tasks will be saved in `localStorage` under the key: `"todo_app_tasks"`.

---

## 4. Functional Requirements

### 4.1. Task Storage & Initialization
*   Upon page load, read tasks from `localStorage.getItem("todo_app_tasks")`.
*   If no tasks exist, initialize with an empty array or a couple of helpful default tasks (e.g., "Welcome to your To-Do list!", "Try checking/unchecking this task").
*   Whenever a task is added, edited, toggled, or deleted, save the updated task list to `localStorage`.

### 4.2. Add a New Task
*   **Input**: A text input field and an "Add Task" button (with a '+' icon or text).
*   **Validation**:
    *   Do not allow adding empty tasks or tasks containing only whitespace.
    *   Trim leading/trailing whitespace before saving.
*   **Behavior**: Pressing the Enter key inside the input field or clicking the "Add Task" button will add the task to the list, clear the input field, and refocus it.

### 4.3. List & Show Tasks
*   Display tasks in a vertical list.
*   Completed tasks should have:
    *   A visual checked state (e.g., a green checked circle).
    *   A line-through text decoration.
    *   Slightly faded text color to represent completion status.
*   Incomplete tasks should have:
    *   An unchecked circle state.
    *   Standard readable text.

### 4.4. Toggle Task Completion
*   Each task element will have a checkbox or custom toggle button.
*   Clicking this button toggles the completed status (`true` / `false`).
*   The UI and the remaining count will update immediately.

### 4.5. Edit a Task's Text
*   Each task will have an "Edit" button.
*   Clicking "Edit" will convert the static task text into an editable input field.
*   The "Edit" button will change to a "Save" button (or checkmark icon).
*   **Behavior**:
    *   Pressing Enter or clicking "Save" commits the change.
    *   Empty edits will not be allowed (and should revert or prompt validation).
    *   Pressing Escape cancels the edit and restores the original text.

### 4.6. Delete a Task
*   Each task will have a "Delete" button (with a trash icon or standard text).
*   Clicking the delete button triggers a slide-out or fade-out animation.
*   Upon animation end, the task is removed from the array, stored in `localStorage`, and the DOM is updated.

### 4.7. Remaining Tasks Count
*   Display a persistent label: `"X tasks remaining"` or `"X tasks left"`.
*   This count represents the number of tasks where `completed === false`.
*   It updates dynamically whenever a task is added, toggled, or deleted.
