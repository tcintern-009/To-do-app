# To-Do App

A simple interactive to-do list built with HTML, CSS, and Vanilla JavaScript.

## Live Link: 
Here you can access the app: https://tcintern-009.github.io/To-do-app/

## Features

- Add new tasks
- Mark tasks as completed
- Delete tasks
- Edit existing tasks (inline editing with Save/Cancel)
- Filter tasks by All / Completed / Pending
- Display total count of completed and pending tasks
- Tasks persist using LocalStorage (survive page refreshes)

## Project Structure

```
index.html          - Main HTML structure
style.css           - Styles and layout
scripts/
  storage.js        - LocalStorage CRUD operations
  todoUI.js         - DOM rendering and stats updates
  app.js            - Event handling and app initialization
```

## How to Use

1. Open `index.html` in any browser.
2. Type a task in the input box and click Add or press Enter.
3. Check the checkbox to mark a task as completed.
4. Click Edit to modify a task, then Save or Cancel.
5. Click Delete to remove a task.
6. Use the filter buttons to view All, Completed, or Pending tasks.

No build tools or dependencies required.
