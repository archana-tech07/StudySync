let tasks = JSON.parse(localStorage.getItem("studyTasks")) || [];

function addTask() {

    const input = document.getElementById("taskInput");
    const taskText = input.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    tasks.push({
        text: taskText,
        completed: false
    });

    localStorage.setItem("studyTasks", JSON.stringify(tasks));
    input.value = "";

    displayTasks();
    updateStats();
}


function displayTasks() {

    const taskList = document.getElementById("taskList");

    taskList.innerHTML = "";

    tasks.forEach(function(task, index) {

        const li = document.createElement("li");

        const span = document.createElement("span");

        span.textContent =
            (task.completed ? "✅ " : "⬜ ") + task.text;

        span.style.cursor = "pointer";

        span.onclick = function() {
            toggleTask(index);
        };

        li.appendChild(span);

        taskList.appendChild(li);
        const deleteButton = document.createElement("button");

deleteButton.textContent = "Delete";

deleteButton.onclick = function() {
    deleteTask(index);
};

li.appendChild(deleteButton);
    });
}


function toggleTask(index) {

    tasks[index].completed = !tasks[index].completed;

    localStorage.setItem("studyTasks", JSON.stringify(tasks));
    displayTasks();
    updateStats();
}
function deleteTask(index) {

    tasks.splice(index, 1);
    localStorage.setItem("studyTasks", JSON.stringify(tasks));

    displayTasks();
    updateStats();
}
let timer = null;
let timeLeft = 25 * 60;
function updateTimer() {

    const minutes = Math.floor(timeLeft / 60);

    const seconds = timeLeft % 60;

    document.getElementById("timer").textContent =
        String(minutes).padStart(2, "0") +
        ":" +
        String(seconds).padStart(2, "0");
}
function startTimer() {

    if (timer !== null) {
        return;
    }
    function pauseTimer() {

    clearInterval(timer);

    timer = null;
}
function resetTimer() {

    clearInterval(timer);

    timer = null;

    timeLeft = 25 * 60;

    updateTimer();
}

    timer = setInterval(function() {

        if (timeLeft <= 0) {

            clearInterval(timer);
            timer = null;

            alert("🎉 Study session completed!");

            timeLeft = 25 * 60;

            updateTimer();

            return;
        }

        timeLeft--;

        updateTimer();

    }, 1000);
}
function updateStats() {

    const total = tasks.length;

    let completed = 0;

    tasks.forEach(function(task) {

        if (task.completed) {
            completed++;
        }

    });

    let percentage = 0;

    if (total > 0) {
        percentage = Math.round(
            (completed / total) * 100
        );
    }

    document.getElementById("totalTasks").textContent = total;

    document.getElementById("completedTasks").textContent = completed;

    document.getElementById("progress").textContent =
        percentage + "%";
}
document.getElementById("themeToggle").onclick = function() {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        this.textContent = "☀️";
    } else {
        this.textContent = "🌙";
    }
};
const notes = document.getElementById("notes");

notes.value = localStorage.getItem("studyNotes") || "";

notes.oninput = function() {

    localStorage.setItem(
        "studyNotes",
        notes.value
    );

};
displayTasks();
updateStats();
updateTimer();