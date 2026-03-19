// ─── MUSCLE GROUPS ────────────────────────────────
(function() {
  const B = '#4a6355';  // body silhouette color
  const H = '#ffffff';  // highlighted muscle color

  function base() {
    return `
      <ellipse cx="40" cy="11" rx="9" ry="10" fill="${B}"/>
      <rect x="37" y="20" width="6" height="7" rx="3" fill="${B}"/>
      <ellipse cx="18" cy="30" rx="9" ry="7" fill="${B}" transform="rotate(-15,18,30)"/>
      <ellipse cx="62" cy="30" rx="9" ry="7" fill="${B}" transform="rotate(15,62,30)"/>
      <path d="M26,27 L54,27 L52,63 L28,63 Z" fill="${B}"/>
      <rect x="10" y="27" width="12" height="22" rx="6" fill="${B}"/>
      <rect x="58" y="27" width="12" height="22" rx="6" fill="${B}"/>
      <rect x="11" y="50" width="10" height="15" rx="5" fill="${B}"/>
      <rect x="59" y="50" width="10" height="15" rx="5" fill="${B}"/>
      <rect x="27" y="64" width="12" height="21" rx="6" fill="${B}"/>
      <rect x="41" y="64" width="12" height="21" rx="6" fill="${B}"/>
      <rect x="28" y="86" width="11" height="13" rx="5" fill="${B}"/>
      <rect x="42" y="86" width="11" height="13" rx="5" fill="${B}"/>`;
  }

  function svg(hi) {
    return `<svg viewBox="0 0 80 100" xmlns="http://www.w3.org/2000/svg">${base()}${hi}</svg>`;
  }

  window.MUSCLE_GROUPS = [
    { id: 'pectoral', label: 'Pectoral', svg: svg(`
      <path d="M38,29 C32,27 22,31 20,39 C19,45 24,49 30,46 C37,44 40,40 38,29 Z" fill="${H}"/>
      <path d="M42,29 C48,27 58,31 60,39 C61,45 56,49 50,46 C43,44 40,40 42,29 Z" fill="${H}"/>
    `) },
    { id: 'espalda', label: 'Espalda', svg: svg(`
      <path d="M26,28 C22,34 20,45 22,56 C23,62 28,64 32,62 L32,46 C30,40 27,34 26,28 Z" fill="${H}"/>
      <path d="M54,28 C58,34 60,45 58,56 C57,62 52,64 48,62 L48,46 C50,40 53,34 54,28 Z" fill="${H}"/>
      <rect x="31" y="28" width="18" height="13" rx="3" fill="${H}"/>
    `) },
    { id: 'abdominales', label: 'Abdominales', svg: svg(`
      <ellipse cx="34" cy="45" rx="5" ry="4" fill="${H}"/>
      <ellipse cx="46" cy="45" rx="5" ry="4" fill="${H}"/>
      <ellipse cx="34" cy="52" rx="5" ry="4" fill="${H}"/>
      <ellipse cx="46" cy="52" rx="5" ry="4" fill="${H}"/>
      <ellipse cx="34" cy="59" rx="5" ry="4" fill="${H}"/>
      <ellipse cx="46" cy="59" rx="5" ry="4" fill="${H}"/>
    `) },
    { id: 'hombros', label: 'Hombros', svg: svg(`
      <ellipse cx="18" cy="30" rx="9" ry="7" fill="${H}" transform="rotate(-15,18,30)"/>
      <ellipse cx="62" cy="30" rx="9" ry="7" fill="${H}" transform="rotate(15,62,30)"/>
    `) },
    { id: 'biceps', label: 'Bíceps', svg: svg(`
      <ellipse cx="16" cy="36" rx="5" ry="8" fill="${H}"/>
      <ellipse cx="64" cy="36" rx="5" ry="8" fill="${H}"/>
    `) },
    { id: 'triceps', label: 'Tríceps', svg: svg(`
      <path d="M10,28 Q9,38 10,46 Q14,51 22,47 Q23,38 21,28 Z" fill="${H}"/>
      <path d="M70,28 Q71,38 70,46 Q66,51 58,47 Q57,38 59,28 Z" fill="${H}"/>
    `) },
    { id: 'antebrazos', label: 'Antebrazos', svg: svg(`
      <rect x="11" y="50" width="10" height="15" rx="5" fill="${H}"/>
      <rect x="59" y="50" width="10" height="15" rx="5" fill="${H}"/>
    `) },
    { id: 'trapecio', label: 'Trapecio', svg: svg(`
      <path d="M40,21 L21,32 L35,48 L45,48 L59,32 Z" fill="${H}"/>
    `) },
    { id: 'gluteos', label: 'Glúteos', svg: svg(`
      <path d="M28,57 C26,61 26,68 29,71 C33,74 38,72 39,68 C40,64 39,58 37,57 Z" fill="${H}"/>
      <path d="M52,57 C54,61 54,68 51,71 C47,74 42,72 41,68 C40,64 41,58 43,57 Z" fill="${H}"/>
    `) },
    { id: 'cuadriceps', label: 'Cuádriceps', svg: svg(`
      <ellipse cx="30" cy="73" rx="4" ry="9" fill="${H}"/>
      <ellipse cx="37" cy="74" rx="3.5" ry="8" fill="${H}"/>
      <ellipse cx="43" cy="73" rx="3.5" ry="8" fill="${H}"/>
      <ellipse cx="50" cy="73" rx="4" ry="9" fill="${H}"/>
    `) },
    { id: 'isquiotibiales', label: 'Isquiotibiales', svg: svg(`
      <ellipse cx="31" cy="74" rx="4.5" ry="9" fill="${H}"/>
      <ellipse cx="38" cy="74" rx="4" ry="9" fill="${H}"/>
      <ellipse cx="42" cy="74" rx="4" ry="9" fill="${H}"/>
      <ellipse cx="49" cy="74" rx="4.5" ry="9" fill="${H}"/>
    `) },
    { id: 'gemelos', label: 'Gemelos', svg: svg(`
      <path d="M28,87 Q33,84 38,87 Q38,94 33,99 Q28,94 28,87 Z" fill="${H}"/>
      <path d="M42,87 Q47,84 52,87 Q52,94 47,99 Q42,94 42,87 Z" fill="${H}"/>
    `) },
  ];
})();

function renderMuscleGroupPicker(containerId, selected) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = MUSCLE_GROUPS.map(mg => `
    <div class="muscle-group-item${selected.includes(mg.id) ? ' selected' : ''}" data-mg-id="${mg.id}">
      <div class="muscle-group-icon">${mg.svg}</div>
      <div class="muscle-group-label">${mg.label}</div>
    </div>
  `).join('');
  container.querySelectorAll('.muscle-group-item').forEach(item => {
    item.addEventListener('click', () => item.classList.toggle('selected'));
  });
}

function getSelectedMuscleGroups(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return [];
  return Array.from(container.querySelectorAll('.muscle-group-item.selected'))
    .map(el => el.dataset.mgId);
}

// ─── AUTH STATE ───────────────────────────────────
const auth = {
  get token() { return localStorage.getItem("userToken"); },
  get user()  {
    try { return JSON.parse(localStorage.getItem("userInfo")); } catch { return null; }
  },
  save(token, user) {
    localStorage.setItem("userToken", token);
    localStorage.setItem("userInfo", JSON.stringify(user));
  },
  clear() {
    localStorage.removeItem("userToken");
    localStorage.removeItem("userInfo");
  }
};

// ─── STATE ────────────────────────────────────────
const state = {
  routines: [],
  currentRoutineId: null,
  currentRoutine: null
};

// ─── DOM REFS ─────────────────────────────────────
const views = {
  routines: document.getElementById("view-routines"),
  create:   document.getElementById("view-create"),
  detail:   document.getElementById("view-detail")
};

const routinesGrid  = document.getElementById("routines-grid");
const detailContent = document.getElementById("detail-content");
const exerciseModal = document.getElementById("exercise-modal");
const toast         = document.getElementById("toast");

// ─── API ──────────────────────────────────────────
async function api(method, path, body) {
  const headers = { "Content-Type": "application/json" };
  if (auth.token) headers["Authorization"] = `Bearer ${auth.token}`;

  const res = await fetch(`/api${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || "Error en la solicitud");
  }
  return res.json().catch(() => null);
}

// ─── TOAST ────────────────────────────────────────
function showToast(message, type = "success") {
  toast.textContent = message;
  toast.className = `toast ${type}`;
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.add("hidden"), 3000);
}

// ─── NAVIGATION ───────────────────────────────────
function showView(name) {
  Object.values(views).forEach(v => v.classList.remove("active"));
  views[name].classList.add("active");
  document.querySelectorAll(".sidebar-nav-btn").forEach(b => {
    b.classList.toggle("active-nav", b.dataset.view === name);
  });
  closeSidebar();
}


document.getElementById("back-btn").addEventListener("click", () => {
  showView("routines");
  loadRoutines();
});

document.getElementById("cancel-create").addEventListener("click", () => {
  renderMuscleGroupPicker("r-muscle-groups", []);
  showView("routines");
});

// ─── SIDEBAR NAV BUTTONS ──────────────────────────
document.querySelectorAll(".sidebar-nav-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    showView(btn.dataset.view);
    if (btn.dataset.view === "routines") loadRoutines();
    if (btn.dataset.view === "create") renderMuscleGroupPicker("r-muscle-groups", []);
  });
});

// ─── SIDEBAR MOBILE TOGGLE ────────────────────────
const sidebarEl  = document.getElementById("user-sidebar");
const overlayEl  = createOverlay();

function createOverlay() {
  const el = document.createElement("div");
  el.className = "sidebar-overlay";
  el.addEventListener("click", closeSidebar);
  document.body.appendChild(el);
  return el;
}

document.getElementById("sidebar-toggle").addEventListener("click", () => {
  const isOpen = sidebarEl.classList.contains("open");
  isOpen ? closeSidebar() : openSidebar();
});

function openSidebar()  { sidebarEl.classList.add("open"); overlayEl.classList.add("open"); }
function closeSidebar() { sidebarEl.classList.remove("open"); overlayEl.classList.remove("open"); }

// ─── LOGOUT ───────────────────────────────────────
document.getElementById("sidebar-logout-btn").addEventListener("click", () => {
  auth.clear();
  window.location.replace("/login");
});

// ─── WEEKLY CALENDAR ──────────────────────────────
const DAYS_ES = ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"];

function todayStr() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function getWeekDays() {
  const today = new Date();
  const dow = today.getDay();
  const diff = dow === 0 ? -6 : 1 - dow;
  const monday = new Date(today);
  monday.setDate(today.getDate() + diff);
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  });
}

function calendarKey() {
  const u = auth.user;
  return `trainedDays_${u._id || u.id || u.username}`;
}

function getTrainedDays() {
  if (!auth.user) return [];
  try { return JSON.parse(localStorage.getItem(calendarKey())) || []; } catch { return []; }
}

function saveTrainedDay(dateStr) {
  if (!auth.user) return;
  const days = getTrainedDays();
  if (!days.includes(dateStr)) {
    days.push(dateStr);
    localStorage.setItem(calendarKey(), JSON.stringify(days));
  }
}

function renderCalendar() {
  const calEl = document.getElementById("weekly-calendar");
  if (!auth.token || !auth.user) { calEl.classList.add("hidden"); return; }
  calEl.classList.remove("hidden");

  const week    = getWeekDays();
  const trained = getTrainedDays();
  const today   = todayStr();

  const row = document.getElementById("calendar-days-row");
  row.innerHTML = week.map((dateStr, i) => {
    const isToday   = dateStr === today;
    const isTrained = trained.includes(dateStr);
    let cls = "cal-day cal-day-clickable";
    if (isToday)   cls += " cal-today";
    if (isTrained) cls += " cal-trained";
    const dayNum = dateStr.slice(8);
    return `<div class="${cls}" data-open-cal="1">
      <span class="cal-day-name">${DAYS_ES[i]}</span>
      <span class="cal-day-num">${dayNum}</span>
      ${isTrained ? '<span class="cal-check">&#10003;</span>' : ""}
    </div>`;
  }).join("");

  row.querySelectorAll("[data-open-cal]").forEach(el => {
    el.addEventListener("click", openFullCalendar);
  });
}

// ─── FULL CALENDAR MODAL ──────────────────────────
const MONTHS_ES = ["Enero","Febrero","Marzo","Abril","Mayo","Junio",
                   "Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre"];

let fcalDate = new Date(); // mes que se está mostrando

function openFullCalendar() {
  fcalDate = new Date();
  renderFullCalendar();
  document.getElementById("full-calendar-modal").classList.remove("hidden");
}

function closeFullCalendar() {
  document.getElementById("full-calendar-modal").classList.add("hidden");
}

function renderFullCalendar() {
  const trained = getTrainedDays();
  const today   = todayStr();
  const year    = fcalDate.getFullYear();
  const month   = fcalDate.getMonth();

  document.getElementById("fcal-month-label").textContent =
    `${MONTHS_ES[month]} ${year}`;

  // Primer día del mes (ajustado a lunes=0)
  const firstDay = new Date(year, month, 1);
  const startDow = firstDay.getDay(); // 0=Dom
  const offset   = startDow === 0 ? 6 : startDow - 1;

  // Último día del mes
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  let cells = "";

  // Celdas vacías al inicio
  for (let i = 0; i < offset; i++) {
    cells += `<div class="fcal-cell fcal-empty"></div>`;
  }

  for (let d = 1; d <= daysInMonth; d++) {
    const dateStr = `${year}-${String(month + 1).padStart(2,"0")}-${String(d).padStart(2,"0")}`;
    let cls = "fcal-cell fcal-day-cell";
    if (dateStr === today)           cls += " fcal-today";
    if (trained.includes(dateStr))   cls += " fcal-trained";
    cells += `<div class="${cls}">${d}</div>`;
  }

  document.getElementById("fcal-grid").innerHTML = cells;
}

document.getElementById("fcal-prev").addEventListener("click", () => {
  fcalDate.setMonth(fcalDate.getMonth() - 1);
  renderFullCalendar();
});

document.getElementById("fcal-next").addEventListener("click", () => {
  fcalDate.setMonth(fcalDate.getMonth() + 1);
  renderFullCalendar();
});

document.getElementById("fcal-close").addEventListener("click", closeFullCalendar);

document.getElementById("full-calendar-modal").addEventListener("click", (e) => {
  if (e.target === document.getElementById("full-calendar-modal")) closeFullCalendar();
});

document.getElementById("open-full-calendar").addEventListener("click", openFullCalendar);

document.getElementById("register-day-btn").addEventListener("click", () => {
  const today = todayStr();
  if (getTrainedDays().includes(today)) {
    showToast("¡Ya registraste el entrenamiento de hoy!", "success");
    return;
  }
  saveTrainedDay(today);
  renderCalendar();
  showToast("¡Entrenamiento registrado!");
});

// ─── RENDER SIDEBAR STATES ────────────────────────
function renderAuthPanel() {
  document.getElementById("auth-panel").classList.remove("hidden");
  document.getElementById("user-panel").classList.add("hidden");
  document.getElementById("weekly-calendar").classList.add("hidden");
}

function renderUserPanel(user) {
  document.getElementById("auth-panel").classList.add("hidden");
  document.getElementById("user-panel").classList.remove("hidden");

  document.getElementById("user-avatar-lg").textContent = user.username[0].toUpperCase();
  document.getElementById("user-profile-name").textContent = user.username;

  const roleBadge = document.getElementById("user-role-badge");
  const adminBtn  = document.getElementById("btn-go-admin");
  if (user.role === "admin") {
    roleBadge.textContent = "Administrador";
    roleBadge.classList.add("admin");
    if (adminBtn) adminBtn.classList.remove("hidden");
  } else {
    roleBadge.textContent = "Usuario";
    roleBadge.classList.remove("admin");
    if (adminBtn) adminBtn.classList.add("hidden");
  }

  renderCalendar();
}

// ─── SIDEBAR STATS ────────────────────────────────
async function loadSidebarStats() {
  try {
    const routines = await api("GET", "/routines");
    const totalExercises = routines.reduce((s, r) => s + r.exercises.length, 0);
    document.getElementById("ss-routines").textContent = routines.length;
    document.getElementById("ss-exercises").textContent = totalExercises;
  } catch {}
}

// ─── DIFFICULTY BADGE ─────────────────────────────
function difficultyBadge(d) {
  const cls = { Beginner: "badge-beginner", Intermediate: "badge-intermediate", Advanced: "badge-advanced" }[d] || "badge-beginner";
  const label = { Beginner: "Principiante", Intermediate: "Intermedio", Advanced: "Avanzado" }[d] || d;
  return `<span class="badge ${cls}">${label}</span>`;
}

// ─── LOAD ROUTINES ────────────────────────────────
async function loadRoutines() {
  try {
    routinesGrid.innerHTML = '<div class="loading">Cargando rutinas...</div>';
    state.routines = await api("GET", "/routines");
    renderRoutines();
  } catch (e) {
    routinesGrid.innerHTML = `<div class="loading">Error: ${e.message}</div>`;
  }
}

function renderRoutines() {
  const cat  = document.getElementById("filter-category").value;
  const diff = document.getElementById("filter-difficulty").value;

  let filtered = state.routines;
  if (cat)  filtered = filtered.filter(r => r.category === cat);
  if (diff) filtered = filtered.filter(r => r.difficulty === diff);

  if (filtered.length === 0) {
    routinesGrid.innerHTML = `
      <div class="empty-state">
        <span>&#127947;</span>
        ¡No se encontraron rutinas. Crea tu primera rutina!
      </div>`;
    return;
  }

  routinesGrid.innerHTML = filtered.map(r => {
    const cardMuscles = r.muscleGroups && r.muscleGroups.length > 0
      ? `<div class="card-muscle-groups">
          ${r.muscleGroups.slice(0, 5).map(mgId => {
            const mg = MUSCLE_GROUPS.find(m => m.id === mgId);
            if (!mg) return '';
            return `<div class="card-muscle-badge" title="${mg.label}">${mg.svg}</div>`;
          }).join('')}
          ${r.muscleGroups.length > 5 ? `<span class="card-muscle-more">+${r.muscleGroups.length - 5}</span>` : ''}
         </div>`
      : '';
    return `
    <div class="routine-card" data-id="${r.id}">
      <div class="card-header">
        <div class="card-title">${escHtml(r.name)}</div>
        <button class="card-delete" data-id="${r.id}" title="Eliminar rutina">&#10005;</button>
      </div>
      <div class="card-desc">${escHtml(r.description || "Sin descripción.")}</div>
      <div class="card-meta">
        <span class="badge badge-category">${escHtml(r.category)}</span>
        ${difficultyBadge(r.difficulty)}
      </div>
      ${cardMuscles}
      <div class="card-stats">
        <div class="card-stat"><span class="card-stat-icon">&#9201;</span> ${r.duration} min</div>
        <div class="card-stat"><span class="card-stat-icon">&#128170;</span> ${r.exercises.length} ejercicios</div>
      </div>
    </div>`;
  }).join("");

  routinesGrid.querySelectorAll(".routine-card").forEach(card => {
    card.addEventListener("click", (e) => {
      if (e.target.closest(".card-delete")) return;
      openDetail(card.dataset.id);
    });
  });

  routinesGrid.querySelectorAll(".card-delete").forEach(btn => {
    btn.addEventListener("click", async (e) => {
      e.stopPropagation();
      if (!confirm("¿Eliminar esta rutina?")) return;
      try {
        await api("DELETE", `/routines/${btn.dataset.id}`);
        showToast("Rutina eliminada");
        loadRoutines();
        loadSidebarStats();
      } catch (err) {
        showToast(err.message, "error");
      }
    });
  });
}

document.getElementById("filter-category").addEventListener("change", renderRoutines);
document.getElementById("filter-difficulty").addEventListener("change", renderRoutines);

// ─── DETAIL VIEW ──────────────────────────────────
async function openDetail(id) {
  state.currentRoutineId = id;
  showView("detail");
  detailContent.innerHTML = '<div class="loading">Cargando...</div>';
  try {
    const routine = await api("GET", `/routines/${id}`);
    renderDetail(routine);
  } catch (e) {
    detailContent.innerHTML = `<div class="loading">Error: ${e.message}</div>`;
  }
}

function renderDetail(routine) {
  state.currentRoutine = routine;
  const totalSets = routine.exercises.reduce((s, e) => s + e.sets, 0);
  const totalReps = routine.exercises.reduce((s, e) => s + e.sets * e.reps, 0);

  const muscleGroupsHtml = routine.muscleGroups && routine.muscleGroups.length > 0
    ? `<div class="detail-muscle-groups">
        ${routine.muscleGroups.map(mgId => {
          const mg = MUSCLE_GROUPS.find(m => m.id === mgId);
          if (!mg) return '';
          return `<div class="muscle-group-badge">
            <div class="muscle-group-badge-icon">${mg.svg}</div>
            <span>${mg.label}</span>
          </div>`;
        }).join('')}
       </div>`
    : '';

  detailContent.innerHTML = `
    <div class="detail-header">
      <div class="detail-header-top">
        <h1 class="detail-title">${escHtml(routine.name)}</h1>
        <button class="btn btn-ghost btn-sm" id="edit-routine-btn">&#9998; Editar Rutina</button>
      </div>
      <p class="detail-desc">${escHtml(routine.description || "Sin descripción.")}</p>
      <div class="detail-meta">
        <span class="badge badge-category">${escHtml(routine.category)}</span>
        ${difficultyBadge(routine.difficulty)}
      </div>
      ${muscleGroupsHtml}
      <div class="detail-stats">
        <div class="detail-stat"><strong>${routine.duration}</strong><span>Minutos</span></div>
        <div class="detail-stat"><strong>${routine.exercises.length}</strong><span>Ejercicios</span></div>
        <div class="detail-stat"><strong>${totalSets}</strong><span>Series Totales</span></div>
        <div class="detail-stat"><strong>${totalReps}</strong><span>Reps Totales</span></div>
      </div>
    </div>
    <div class="exercises-section">
      <div class="exercises-header">
        <h2>Ejercicios</h2>
        <button class="btn btn-primary btn-sm" id="add-exercise-btn">+ Agregar Ejercicio</button>
      </div>
      <div class="exercise-list" id="exercise-list">
        ${renderExerciseList(routine.exercises)}
      </div>
    </div>
  `;

  document.getElementById("add-exercise-btn").addEventListener("click", openExerciseModal);
  document.getElementById("edit-routine-btn").addEventListener("click", () => openEditRoutineModal(routine));
  attachExerciseDeleteListeners(routine.id);
}

function renderExerciseList(exercises) {
  if (exercises.length === 0) {
    return `<div class="no-exercises">¡Sin ejercicios aún. Agrega el primero!</div>`;
  }
  return exercises.map((ex, i) => `
    <div class="exercise-item exercise-item-clickable" data-ex-id="${ex.id}">
      <div class="exercise-number">${i + 1}</div>
      <div class="exercise-info">
        <div class="exercise-name">${escHtml(ex.name)}</div>
        ${ex.notes ? `<div class="exercise-notes">${escHtml(ex.notes)}</div>` : ""}
      </div>
      <div class="exercise-stats">
        <div class="exercise-stat"><strong>${ex.sets}</strong><span>Series</span></div>
        <div class="exercise-stat"><strong>${ex.reps}</strong><span>Reps</span></div>
        <div class="exercise-stat"><strong>${ex.rest}s</strong><span>Descanso</span></div>
        <div class="exercise-stat"><strong>${ex.weight || 0}kg</strong><span>Peso</span></div>
      </div>
      <button class="exercise-delete" data-ex-id="${ex.id}" title="Eliminar ejercicio">&#10005;</button>
    </div>
  `).join("");
}

function attachExerciseDeleteListeners(routineId) {
  document.querySelectorAll(".exercise-delete").forEach(btn => {
    btn.addEventListener("click", async (e) => {
      e.stopPropagation();
      if (!confirm("¿Eliminar este ejercicio?")) return;
      try {
        await api("DELETE", `/routines/${routineId}/exercises/${btn.dataset.exId}`);
        showToast("Ejercicio eliminado");
        openDetail(routineId);
      } catch (err) {
        showToast(err.message, "error");
      }
    });
  });

  document.querySelectorAll(".exercise-item-clickable").forEach(item => {
    item.addEventListener("click", (e) => {
      if (e.target.closest(".exercise-delete")) return;
      openEditExerciseModal(item.dataset.exId, routineId);
    });
  });
}

// ─── EXERCISE MODAL ───────────────────────────────
function openExerciseModal() {
  document.getElementById("exercise-form").reset();
  exerciseModal.classList.remove("hidden");
}

function closeExerciseModal() {
  exerciseModal.classList.add("hidden");
}

document.getElementById("cancel-exercise").addEventListener("click", closeExerciseModal);

exerciseModal.addEventListener("click", (e) => {
  if (e.target === exerciseModal) closeExerciseModal();
});

document.getElementById("exercise-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const data = {
    name:   document.getElementById("ex-name").value.trim(),
    sets:   document.getElementById("ex-sets").value,
    reps:   document.getElementById("ex-reps").value,
    rest:   document.getElementById("ex-rest").value,
    weight: document.getElementById("ex-weight").value,
    notes:  document.getElementById("ex-notes").value.trim()
  };
  try {
    await api("POST", `/routines/${state.currentRoutineId}/exercises`, data);
    closeExerciseModal();
    showToast("¡Ejercicio agregado!");
    openDetail(state.currentRoutineId);
    loadSidebarStats();
  } catch (err) {
    showToast(err.message, "error");
  }
});

// ─── EDIT EXERCISE MODAL ──────────────────────────
const editExerciseModal = document.getElementById("edit-exercise-modal");

function openEditExerciseModal(exId, routineId) {
  const ex = state.currentRoutine && state.currentRoutine.exercises.find(e => e.id === exId);
  if (!ex) return;

  document.getElementById("edit-ex-name").value   = ex.name;
  document.getElementById("edit-ex-sets").value   = ex.sets;
  document.getElementById("edit-ex-reps").value   = ex.reps;
  document.getElementById("edit-ex-rest").value   = ex.rest;
  document.getElementById("edit-ex-weight").value = ex.weight || 0;
  document.getElementById("edit-ex-notes").value  = ex.notes || "";

  editExerciseModal.dataset.exId      = exId;
  editExerciseModal.dataset.routineId = routineId;
  editExerciseModal.classList.remove("hidden");
}

function closeEditExerciseModal() {
  editExerciseModal.classList.add("hidden");
}

document.getElementById("cancel-edit-exercise").addEventListener("click", closeEditExerciseModal);

editExerciseModal.addEventListener("click", (e) => {
  if (e.target === editExerciseModal) closeEditExerciseModal();
});

document.getElementById("edit-exercise-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const routineId = editExerciseModal.dataset.routineId;
  const exId      = editExerciseModal.dataset.exId;
  const data = {
    name:   document.getElementById("edit-ex-name").value.trim(),
    sets:   document.getElementById("edit-ex-sets").value,
    reps:   document.getElementById("edit-ex-reps").value,
    rest:   document.getElementById("edit-ex-rest").value,
    weight: document.getElementById("edit-ex-weight").value,
    notes:  document.getElementById("edit-ex-notes").value.trim()
  };
  try {
    await api("PUT", `/routines/${routineId}/exercises/${exId}`, data);
    closeEditExerciseModal();
    showToast("¡Ejercicio actualizado!");
    openDetail(routineId);
  } catch (err) {
    showToast(err.message, "error");
  }
});

// ─── CREATE ROUTINE ───────────────────────────────
document.getElementById("create-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const data = {
    name:         document.getElementById("r-name").value.trim(),
    description:  document.getElementById("r-desc").value.trim(),
    category:     document.getElementById("r-category").value,
    difficulty:   document.getElementById("r-difficulty").value,
    duration:     document.getElementById("r-duration").value,
    muscleGroups: getSelectedMuscleGroups("r-muscle-groups")
  };
  try {
    const created = await api("POST", "/routines", data);
    showToast("¡Rutina creada!");
    document.getElementById("create-form").reset();
    renderMuscleGroupPicker("r-muscle-groups", []);
    openDetail(created.id);
    loadSidebarStats();
  } catch (err) {
    showToast(err.message, "error");
  }
});

// ─── EDIT ROUTINE MODAL ───────────────────────────
const editRoutineModal = document.getElementById("edit-routine-modal");

function openEditRoutineModal(routine) {
  document.getElementById("er-name").value       = routine.name;
  document.getElementById("er-desc").value       = routine.description || "";
  document.getElementById("er-category").value   = routine.category || "General";
  document.getElementById("er-difficulty").value = routine.difficulty || "Beginner";
  document.getElementById("er-duration").value   = routine.duration || 30;
  renderMuscleGroupPicker("er-muscle-groups", routine.muscleGroups || []);
  editRoutineModal.dataset.routineId = routine.id;
  editRoutineModal.classList.remove("hidden");
}

function closeEditRoutineModal() {
  editRoutineModal.classList.add("hidden");
}

document.getElementById("cancel-edit-routine").addEventListener("click", closeEditRoutineModal);

editRoutineModal.addEventListener("click", (e) => {
  if (e.target === editRoutineModal) closeEditRoutineModal();
});

document.getElementById("edit-routine-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const routineId = editRoutineModal.dataset.routineId;
  const data = {
    name:         document.getElementById("er-name").value.trim(),
    description:  document.getElementById("er-desc").value.trim(),
    category:     document.getElementById("er-category").value,
    difficulty:   document.getElementById("er-difficulty").value,
    duration:     parseInt(document.getElementById("er-duration").value),
    muscleGroups: getSelectedMuscleGroups("er-muscle-groups")
  };
  try {
    await api("PUT", `/routines/${routineId}`, data);
    closeEditRoutineModal();
    showToast("¡Rutina actualizada!");
    openDetail(routineId);
  } catch (err) {
    showToast(err.message, "error");
  }
});

// ─── UTILS ────────────────────────────────────────
function escHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;")
    .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

// ─── INIT ─────────────────────────────────────────
const savedUser = auth.user;
if (savedUser && auth.token) {
  renderUserPanel(savedUser);
  loadSidebarStats();
} else {
  auth.clear();
  renderAuthPanel();
}

loadRoutines();
renderMuscleGroupPicker("r-muscle-groups", []);
