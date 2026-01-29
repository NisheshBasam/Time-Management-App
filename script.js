// --------------------
// TASK TIME TRACKER
// --------------------

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

const taskList = document.getElementById("taskList");
const totalTimeEl = document.getElementById("totalTime");

document.getElementById("addTaskBtn").addEventListener("click", addTask);

function save() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {
  const input = document.getElementById("taskInput");
  if (!input.value.trim()) return;

  tasks.push({
    id: Date.now(),
    name: input.value,
    timeSpent: 0,
    startTime: null
  });

  input.value = "";
  save();
  render();
}

function toggleTimer(id) {
  const task = tasks.find(t => t.id === id);

  if (task.startTime) {
    task.timeSpent += Date.now() - task.startTime;
    task.startTime = null;
  } else {
    task.startTime = Date.now();
  }

  save();
  render();
}

function deleteTask(id) {
  tasks = tasks.filter(t => t.id !== id);
  save();
  render();
}

function format(ms) {
  const s = Math.floor(ms / 1000);
  const m = Math.floor(s / 60);
  return `${m}m ${s % 60}s`;
}

function render() {
  taskList.innerHTML = "";
  let total = 0;

  tasks.forEach(task => {
    const currentTime =
      task.timeSpent +
      (task.startTime ? Date.now() - task.startTime : 0);

    total += currentTime;

    const li = document.createElement("li");
    li.innerHTML = `
      <div>
        <strong>${task.name}</strong><br/>
        <small>${format(currentTime)}</small>
      </div>
      <div class="task-actions">
        <button onclick="toggleTimer(${task.id})">
          ${task.startTime ? "Stop" : "Start"}
        </button>
        <button onclick="deleteTask(${task.id})">❌</button>
      </div>
    `;
    taskList.appendChild(li);
  });

  totalTimeEl.textContent = format(total);
}

setInterval(render, 1000);
render();

// --------------------
// POMODORO TIMER
// --------------------

let pomodoroTime = 25 * 60;
let pomodoroRunning = false;
let pomodoroInterval;

const pomodoroDisplay = document.getElementById("pomodoroTime");
const pomodoroBtn = document.getElementById("pomodoroBtn");

pomodoroBtn.addEventListener("click", () => {
  if (pomodoroRunning) {
    stopPomodoro();
  } else {
    startPomodoro();
  }
});

function startPomodoro() {
  pomodoroRunning = true;
  pomodoroBtn.textContent = "Stop";

  pomodoroInterval = setInterval(() => {
    pomodoroTime--;
    updatePomodoro();

    if (pomodoroTime <= 0) {
      alert("Pomodoro complete! Take a break 🍵");
      stopPomodoro();
      pomodoroTime = 25 * 60;
      updatePomodoro();
    }
  }, 1000);
}

function stopPomodoro() {
  pomodoroRunning = false;
  pomodoroBtn.textContent = "Start";
  clearInterval(pomodoroInterval);
}

function updatePomodoro() {
  const m = Math.floor(pomodoroTime / 60);
  const s = pomodoroTime % 60;
  pomodoroDisplay.textContent = `${m}:${s.toString().padStart(2, "0")}`;
}

updatePomodoro();
