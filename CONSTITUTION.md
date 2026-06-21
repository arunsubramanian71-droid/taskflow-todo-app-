# Project Constitution

Welcome to the **Simple To-Do List Web App** project. This document defines the core principles, technology stack, and coding standards that govern this project. Our goal is to keep things simple, clean, and educational.

---

## 1. Technical Stack

To keep this project lightweight, accessible, and simple, we will use **pure frontend technologies** without any modern build pipelines or bundlers:

*   **HTML5**: Semantic and accessible markup.
*   **CSS3**: Standard Vanilla CSS for responsive layout and custom styles. No Tailwind CSS or CSS preprocessors.
*   **JavaScript (ES6+)**: Plain, vanilla JavaScript for DOM manipulation, event handling, and data persistence.
*   **Data Persistence**: `localStorage` in the browser to save/load tasks.
*   **Hosting/Execution**: Running locally in the browser with no build steps required.

---

## 2. Coding Guidelines & Philosophy

### Keep It Simple & Beginner-Friendly
*   Avoid overly complex design patterns (e.g., state machines, complex class hierarchies) unless absolutely necessary.
*   Prefer readable and verbose code over clever but cryptic one-liners.
*   Write clear, explanatory comments explaining *why* something is done, not just *what* it is doing.

### Modern but Simple JavaScript
*   Use standard ES6 features (const/let, arrow functions, template literals, array methods like `.filter()`, `.map()`, `.forEach()`).
*   Separate concerns: Keep data structure manipulation separate from UI rendering logic.
*   Use semantic variable and function names (e.g., `createTaskElement` instead of `makeLi`).

### Clean, Scalable Vanilla CSS
*   Use CSS variables for theme consistency (colors, spacing, fonts).
*   Employ modern layouts (Flexbox, Grid) rather than old layout hacks.
*   Ensure the design is fully responsive across mobile, tablet, and desktop screens.
*   Use smooth transition animations for button hovers, task completion toggles, and item deletions to make the app feel dynamic and professional.

### Accessiblity (a11y)
*   Ensure form controls have labels.
*   Use semantic HTML tags like `<main>`, `<header>`, `<footer>`, `<section>`.
*   Maintain keyboard navigability (using `<button>`, correct focus indicators, and `aria` attributes where applicable).
