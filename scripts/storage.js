const STORAGE_KEY = 'todo_tasks';

function getTasks() {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
}

function saveTasks(tasks) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function addTask(text) {
    const tasks = getTasks();
    const task = {
        id: Date.now(),
        text: text.trim(),
        completed: false,
    };
    tasks.push(task);
    saveTasks(tasks);
    return tasks;
}

function deleteTask(id) {
    const tasks = getTasks().filter((t) => t.id !== id);
    saveTasks(tasks);
    return tasks;
}

function toggleTask(id) {
    const tasks = getTasks().map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
    );
    saveTasks(tasks);
    return tasks;
}

function editTask(id, newText) {
    const tasks = getTasks().map((t) =>
        t.id === id ? { ...t, text: newText.trim() } : t
    );
    saveTasks(tasks);
    return tasks;
}