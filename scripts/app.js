let currentFilter = 'all';

function init() {
    const tasks = getTasks();
    renderTasks(tasks, currentFilter);
    updateStats(tasks);
}

function handleAdd() {
    const input = document.getElementById('taskInput');
    const text = input.value.trim();
    if (!text) return;
    const tasks = addTask(text);
    input.value = '';
    renderTasks(tasks, currentFilter);
    updateStats(tasks);
}

function handleToggle(id) {
    const tasks = toggleTask(id);
    renderTasks(tasks, currentFilter);
    updateStats(tasks);
}

function handleDelete(id) {
    const tasks = deleteTask(id);
    renderTasks(tasks, currentFilter);
    updateStats(tasks);
}

function handleEditStart(li, textSpan) {
    const currentText = textSpan.textContent;
    const input = document.createElement('input');
    input.type = 'text';
    input.value = currentText;
    textSpan.replaceWith(input);
    input.focus();

    const actions = li.querySelector('.task-actions');
    actions.innerHTML = `
    <button class="save-btn">Save</button>
    <button class="cancel-btn">Cancel</button>
  `;

    const saveBtn = actions.querySelector('.save-btn');
    const cancelBtn = actions.querySelector('.cancel-btn');

    function save() {
        const newText = input.value.trim();
        if (newText && newText !== currentText) {
            const id = Number(li.dataset.id);
            const tasks = editTask(id, newText);
            renderTasks(tasks, currentFilter);
            updateStats(tasks);
        } else {
            renderTasks(getTasks(), currentFilter);
        }
    }

    function cancel() {
        renderTasks(getTasks(), currentFilter);
    }

    saveBtn.addEventListener('click', save);
    cancelBtn.addEventListener('click', cancel);
    input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') save();
        if (e.key === 'Escape') cancel();
    });
}

document.getElementById('addBtn').addEventListener('click', handleAdd);

document.getElementById('taskInput').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') handleAdd();
});

document.getElementById('taskList').addEventListener('click', (e) => {
    const li = e.target.closest('.task-item');
    if (!li) return;
    const id = Number(li.dataset.id);

    if (e.target.type === 'checkbox') {
        handleToggle(id);
    }

    if (e.target.classList.contains('delete-btn')) {
        handleDelete(id);
    }

    if (e.target.classList.contains('edit-btn')) {
        const textSpan = li.querySelector('.task-text');
        handleEditStart(li, textSpan);
    }
});

document.querySelectorAll('.filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        currentFilter = btn.dataset.filter;
        const tasks = getTasks();
        renderTasks(tasks, currentFilter);
    });
});

init();