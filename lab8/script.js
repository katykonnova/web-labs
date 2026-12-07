let tasks = [];
let currentFilter = 'all';

const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');
const filterAll = document.getElementById('filterAll');
const filterCompleted = document.getElementById('filterCompleted');
const filterUncompleted = document.getElementById('filterUncompleted');

function render() {
    taskList.innerHTML = '';

    let filteredTasks;
    if (currentFilter === 'completed') {
        filteredTasks = tasks.filter(t => t.done);
    } else if (currentFilter === 'uncompleted') {
        filteredTasks = tasks.filter(t => !t.done);
    } else {
        filteredTasks = tasks;
    }

    filteredTasks.forEach(function (task) {
        const li = document.createElement('li');
        li.textContent = task.text;
        if (task.done === true) li.classList.add('completed');
        li.dataset.id = task.id;

        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Удалить';
        li.appendChild(deleteBtn);

        deleteBtn.addEventListener('click', function (event) {
            event.stopPropagation();
            tasks = tasks.filter(t => t.id !== task.id);
            render();
        });

        li.addEventListener('click', function () {
            const found = tasks.find(t => t.id === task.id);
            if (found) {
                found.done = !found.done;
                render();
            }
        });

        taskList.appendChild(li);
    });

    saveTasks();
}

function addTask() {
    const text = taskInput.value.trim();
    if (text === '') return;

    const taskObj = {
        id: Date.now(),
        text: text,
        done: false
    };

    tasks.push(taskObj);
    taskInput.value = '';
    render();
}

function setFilter(filter) {
    currentFilter = filter;

    filterAll.classList.remove('active');
    filterCompleted.classList.remove('active');
    filterUncompleted.classList.remove('active');

    if (filter === 'all') filterAll.classList.add('active');
    if (filter === 'completed') filterCompleted.classList.add('active');
    if (filter === 'uncompleted') filterUncompleted.classList.add('active');

    render();
}

function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function loadTasks() {
    const saved = localStorage.getItem('tasks');
    if (saved) {
        tasks = JSON.parse(saved);
    }
}

addTaskBtn.addEventListener('click', addTask);
filterAll.addEventListener('click', () => setFilter('all'));
filterCompleted.addEventListener('click', () => setFilter('completed'));
filterUncompleted.addEventListener('click', () => setFilter('uncompleted'));

loadTasks();
render();