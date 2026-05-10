let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let current = new Date();

document.addEventListener("DOMContentLoaded", renderAll);

/* add task */
document.getElementById("addTaskBtn").onclick = () => {
  const title = document.getElementById("taskTitle").value;
  const date = document.getElementById("taskDate").value;

  if (!title || !date) return;

  tasks.push({
    id: Date.now(),
    title,
    date,
    done: false
  });

  save();
  renderAll();
};

/* toggle */
function toggleTask(id) {
  tasks = tasks.map(t =>
    t.id === id ? { ...t, done: !t.done } : t
  );

  save();
  renderAll();
}

/* delete */
function deleteTask(id) {
  tasks = tasks.filter(t => t.id !== id);
  save();
  renderAll();
}

/* reset */
function resetTasks() {
  tasks = [];
  save();
  renderAll();
}

/* render tasks */
function renderTasks() {
  const active = document.getElementById("activeTasks");
  const completed = document.getElementById("completedTasks");

  active.innerHTML = "";
  completed.innerHTML = "";

  tasks.forEach(t => {
    const el = document.createElement("div");
    el.className = "task";

    el.innerHTML = `
      <span class="${t.done ? "strike" : ""}">${t.title}</span>
      <div>
        <button class="star ${t.done ? "done" : ""}" onclick="toggleTask(${t.id})">
          ${t.done ? "★" : "☆"}
        </button>
        <button class="delete" onclick="deleteTask(${t.id})">✕</button>
      </div>
    `;

    (t.done ? completed : active).appendChild(el);
  });
}

/* calendar navigation */
function changeMonth(dir) {
  current.setMonth(current.getMonth() + dir);
  renderCalendar();
}

/* calendar render */
function renderCalendar() {
  const grid = document.getElementById("calendarGrid");
  const label = document.getElementById("monthLabel");

  const y = current.getFullYear();
  const m = current.getMonth();

  const today = new Date();
  const todayStr =
    `${today.getFullYear()}-${String(today.getMonth()+1).padStart(2,'0')}-${String(today.getDate()).padStart(2,'0')}`;

  label.textContent =
    current.toLocaleString("default", { month: "long", year: "numeric" });

  grid.innerHTML = "";

  const first = new Date(y, m, 1).getDay();
  const days = new Date(y, m + 1, 0).getDate();

  for (let i = 0; i < first; i++) grid.innerHTML += `<div></div>`;

  for (let d = 1; d <= days; d++) {
    const dateStr =
      `${y}-${String(m+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`;

    const dayTasks = tasks.filter(t => t.date === dateStr);

    grid.innerHTML += `
      <div class="day ${dateStr === todayStr ? "today" : ""}"
        onclick="openDay('${dateStr}')">

        <div class="day-number">${d}</div>
        ${dayTasks[0] ? `<div class="day-task">• ${dayTasks[0].title}</div>` : ""}
      </div>
    `;
  }
}

/* popup */
function openDay(dateStr) {
  const dayTasks = tasks.filter(t => t.date === dateStr);

  const popup = document.createElement("div");
  popup.className = "popup";

  popup.innerHTML = `
    <div class="popup-inner">
      <h3>${dateStr}</h3>

      ${
        dayTasks.length
          ? dayTasks.map(t => `
              <div style="display:flex;justify-content:space-between;">
                <span class="${t.done ? "strike" : ""}">${t.title}</span>
                <div>
                  <button onclick="toggleTask(${t.id}); closePopup();">☆</button>
                  <button onclick="deleteTask(${t.id}); closePopup();">✕</button>
                </div>
              </div>
            `).join("")
          : "<p>No tasks</p>"
      }

      <button onclick="closePopup()">Close</button>
    </div>
  `;

  document.body.appendChild(popup);
}

function closePopup() {
  document.querySelector(".popup")?.remove();
}

/* storage + init */
function save() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderAll() {
  renderTasks();
  renderCalendar();
}