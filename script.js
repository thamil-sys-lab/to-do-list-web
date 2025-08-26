document.addEventListener('DOMContentLoaded', () => {
    // --- DOM Element References ---
    const taskForm = document.getElementById('task-form');
    const taskInput = document.getElementById('task-input');
    const taskList = document.getElementById('task-list');
    const emptyState = document.getElementById('empty-state');

    // --- State Management ---
    let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

    // --- Functions ---
    const saveTasks = () => {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    };

    const checkEmptyState = () => {
        if (tasks.length === 0) {
            emptyState.classList.remove('hidden');
            taskList.classList.add('hidden');
        } else {
            emptyState.classList.add('hidden');
            taskList.classList.remove('hidden');
        }
    };

    const renderTasks = () => {
        taskList.innerHTML = ''; 
        tasks.forEach(task => {
            const li = document.createElement('li');
            li.className = `task-item ${task.completed ? 'completed' : ''}`;
            li.dataset.id = task.id;

            if (task.isNew) {
                li.classList.add('task-item-enter');
                delete task.isNew;
            }

            li.innerHTML = `
                <div class="task-item-content">
                    <input type="checkbox" class="custom-checkbox" ${task.completed ? 'checked' : ''}>
                    <span class="task-text">${task.text}</span>
                </div>
                <button class="delete-button">
                    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                </button>
            `;
            taskList.appendChild(li);
        });
        checkEmptyState();
    };

    const addTask = (text) => {
        if (text.trim() === '') return;

        const newTask = {
            id: Date.now(),
            text: text,
            completed: false,
            isNew: true
        };
        tasks.unshift(newTask);
        saveTasks();
        renderTasks();
        taskInput.value = '';
        taskInput.focus();
    };

    const deleteTask = (id) => {
        const taskElement = document.querySelector(`[data-id='${id}']`);
        if (taskElement) {
            taskElement.classList.add('task-item-exit');
            setTimeout(() => {
                tasks = tasks.filter(task => task.id !== id);
                saveTasks();
                renderTasks();
            }, 500);
        }
    };

    const toggleComplete = (id) => {
        tasks = tasks.map(task =>
            task.id === id ? { ...task, completed: !task.completed } : task
        );
        saveTasks();
        renderTasks();
    };

    // --- Event Listeners ---
    taskForm.addEventListener('submit', (e) => {
        e.preventDefault();
        addTask(taskInput.value);
    });

    taskList.addEventListener('click', (e) => {
        const target = e.target;
        const taskItem = target.closest('.task-item');
        if (!taskItem) return;
        
        const taskId = Number(taskItem.dataset.id);

        if (target.matches('.custom-checkbox')) {
            toggleComplete(taskId);
        }

        if (target.closest('.delete-button')) {
            deleteTask(taskId);
        }
    });

    // --- Initial Load ---
    renderTasks();
});