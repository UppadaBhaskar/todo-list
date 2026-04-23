const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const taskList = document.getElementById("task-list");

async function fetchTasks() {
    const response = await fetch("/api/tasks");
    const tasks = await response.json();
    renderTasks(tasks);
}

function renderTasks(tasks) {
    taskList.innerHTML = "";

    tasks.forEach((task) => {
        const listItem = document.createElement("li");
        listItem.className = "task-item";

        const left = document.createElement("div");
        left.className = "task-left";

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = Boolean(task.completed);
        checkbox.addEventListener("change", async () => {
            await fetch(`/api/tasks/${task.id}`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ completed: checkbox.checked }),
            });
            fetchTasks();
        });

        const title = document.createElement("span");
        title.className = `task-title ${task.completed ? "completed" : ""}`;
        title.textContent = task.title;

        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-btn";
        deleteButton.textContent = "Delete";
        deleteButton.addEventListener("click", async () => {
            await fetch(`/api/tasks/${task.id}`, { method: "DELETE" });
            fetchTasks();
        });

        left.appendChild(checkbox);
        left.appendChild(title);
        listItem.appendChild(left);
        listItem.appendChild(deleteButton);
        taskList.appendChild(listItem);
    });
}

taskForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const title = taskInput.value.trim();

    if (!title) {
        return;
    }

    await fetch("/api/tasks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title }),
    });

    taskInput.value = "";
    fetchTasks();
});

fetchTasks();
