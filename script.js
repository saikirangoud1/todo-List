// ---------- ELEMENTS ----------
let inp = document.getElementById("taskInput");
let addBtn = document.getElementById("add");
let completedSpan = document.getElementById("completedCount");
let unCompletedSpan = document.getElementById("unCompletedCount");
let taskList = document.getElementById("taskList");

// ---------- LOCAL STORAGE ----------
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let completedCount = 0;
let unCompletedCount = 0;

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}



// ---------- CREATE TASK FUNCTION ----------
function createTask(text, isCompleted) {

    let taskItem = document.createElement("div");
    taskItem.classList.add("task-enter");
    setTimeout(() => taskItem.classList.add("task-enter-active"), 10);

    let checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = isCompleted;

    let taskText = document.createElement("span");
    taskText.textContent = text;

    let editBtn = document.createElement("button");
    editBtn.textContent = "Edit";

    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";

    // ---- Apply completed style when loading ----
    if (isCompleted) {
        taskText.classList.add("completedTask");
        completedCount++;
    } else {
        unCompletedCount++;
    }

    completedSpan.textContent = completedCount;
    unCompletedSpan.textContent = unCompletedCount;



    // ---------- CHECKBOX EVENT ----------
    checkbox.addEventListener("change", () => {

        const taskObj = tasks.find(t => t.text === text);
        taskObj.completed = checkbox.checked;
        saveTasks();

        if (checkbox.checked) {
            taskText.classList.add("completedTask");
            completedCount++;
            unCompletedCount--;
        } else {
            taskText.classList.remove("completedTask");
            completedCount--;
            unCompletedCount++;
        }

        completedSpan.textContent = completedCount;
        unCompletedSpan.textContent = unCompletedCount;
    });



    // ---------- EDIT ----------
    editBtn.addEventListener("click", () => {
        let newText = prompt("Edit task:", taskText.textContent);

        if (newText && newText.trim() !== "") {
            const taskObj = tasks.find(t => t.text === text);
            taskObj.text = newText.trim();
            saveTasks();
            taskText.textContent = newText.trim();
        }
    });



    // ---------- DELETE ----------
    deleteBtn.addEventListener("click", () => {

        tasks = tasks.filter(t => t.text !== taskText.textContent);
        saveTasks();

        if (checkbox.checked) {
            completedCount--;
        } else {
            unCompletedCount--;
        }

        completedSpan.textContent = completedCount;
        unCompletedSpan.textContent = unCompletedCount;

        taskItem.classList.add("task-exit");
        setTimeout(() => taskItem.remove(), 300);
    });



    // ---------- ADD ALL ELEMENTS ----------
    taskItem.appendChild(checkbox);
    taskItem.appendChild(taskText);
    taskItem.appendChild(editBtn);
    taskItem.appendChild(deleteBtn);

    taskList.appendChild(taskItem);
}



// ---------- ADD BUTTON ----------
addBtn.addEventListener("click", () => {
    let text = inp.value.trim();
    if (text === "") return;

    tasks.push({ text: text, completed: false });
    saveTasks();

    createTask(text, false);
    inp.value = "";
});



// ---------- LOAD SAVED TASKS ON PAGE START ----------
tasks.forEach(task => createTask(task.text, task.completed));




// ---------- DARK MODE ----------
let toggleBtn = document.getElementById("toggleTheme");

toggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    toggleBtn.textContent =
        document.body.classList.contains("dark-mode")
            ? "☀️ Light Mode"
            : "🌙 Dark Mode";
});
