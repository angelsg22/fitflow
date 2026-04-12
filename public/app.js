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
// El token JWT viaja en HttpOnly cookie (no accesible por JS).
// Solo guardamos userInfo (no sensible) en localStorage para la UI.
const auth = {
  get user() { try { return JSON.parse(localStorage.getItem("userInfo")); } catch { return null; } },
  save(token, refreshToken, user) {
    // token y refreshToken los gestiona el navegador vía cookie automáticamente
    localStorage.setItem("userInfo", JSON.stringify(user));
  },
  clear() {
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
  detail:   document.getElementById("view-detail"),
  progress: document.getElementById("view-progress"),
  workout:  document.getElementById("view-workout")
};

const routinesGrid  = document.getElementById("routines-grid");
const detailContent = document.getElementById("detail-content");
const exerciseModal = document.getElementById("exercise-modal");
const toast         = document.getElementById("toast");

// ─── API ──────────────────────────────────────────
// Las cookies HttpOnly se envían automáticamente con credentials: "include"
async function api(method, path, body, _isRetry = false) {
  const res = await fetch(`/api${path}`, {
    method,
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : undefined
  });

  if (res.status === 401 && !_isRetry) {
    // Intentar renovar con el refresh token (cookie enviada automáticamente)
    try {
      const rr = await fetch("/api/auth/refresh", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" }
      });
      if (rr.ok) return api(method, path, body, true);
    } catch {}
    auth.clear();
    window.location.replace("/login");
    return;
  }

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


document.getElementById("logo-btn").addEventListener("click", () => {
  showView("routines");
  loadRoutines();
});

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
    if (btn.dataset.view === "routines")  loadRoutines();
    if (btn.dataset.view === "create")    renderMuscleGroupPicker("r-muscle-groups", []);
    if (btn.dataset.view === "progress")  loadProgressView();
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

function openSidebar() {
  sidebarEl.classList.add("open");
  overlayEl.classList.add("open");
  document.getElementById("sidebar-toggle").setAttribute("aria-expanded", "true");
}
function closeSidebar() {
  sidebarEl.classList.remove("open");
  overlayEl.classList.remove("open");
  document.getElementById("sidebar-toggle").setAttribute("aria-expanded", "false");
}

// ─── LOGOUT ───────────────────────────────────────
document.getElementById("sidebar-logout-btn").addEventListener("click", async () => {
  try {
    await fetch("/api/auth/logout", { method: "POST", credentials: "include" });
  } catch {}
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

// Cache local de días entrenados (se carga desde la API al iniciar)
let _trainedDaysCache = null;

async function loadTrainedDays() {
  try {
    _trainedDaysCache = await api("GET", "/training-days"); // [{ date, routineName }]
  } catch (e) {
    console.error("Error cargando días entrenados:", e);
    _trainedDaysCache = [];
  }
}

// Devuelve array de strings "YYYY-MM-DD"
function getTrainedDates() {
  return (_trainedDaysCache || []).map(d => d.date);
}

// Devuelve el nombre de la rutina para una fecha, o "" si no hay
function getRoutineForDay(dateStr) {
  const entry = (_trainedDaysCache || []).find(d => d.date === dateStr);
  return entry ? (entry.routineName || "") : "";
}

async function saveTrainedDay(dateStr, routineName = "") {
  if (!auth.user) return;
  try {
    await api("POST", "/training-days", { date: dateStr, routineName });
    if (!getTrainedDates().includes(dateStr)) {
      _trainedDaysCache = [...(_trainedDaysCache || []), { date: dateStr, routineName }];
    }
  } catch (e) {
    if (!e.message.includes("ya registrado")) throw e;
  }
}

function renderCalendar() {
  const calEl = document.getElementById("weekly-calendar");
  if (!auth.user) { calEl.classList.add("hidden"); return; }
  calEl.classList.remove("hidden");

  const week    = getWeekDays();
  const trained = getTrainedDates();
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
  renderStreak();
}

// ─── STREAK ───────────────────────────────────────
function calcStreak(days) {
  if (!days || days.length === 0) return 0;
  const set = new Set(days);
  const d = new Date();
  // Si hoy no está entrenado, empieza desde ayer
  if (!set.has(todayStr())) d.setDate(d.getDate() - 1);
  let streak = 0;
  while (true) {
    const str = `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
    if (!set.has(str)) break;
    streak++;
    d.setDate(d.getDate() - 1);
  }
  return streak;
}

function renderStreak() {
  const badge = document.getElementById("streak-badge");
  if (!badge) return;
  const streak = calcStreak(getTrainedDates());
  if (streak >= 2) {
    document.getElementById("streak-count").textContent = streak;
    badge.classList.remove("hidden");
  } else {
    badge.classList.add("hidden");
  }
}

// ─── FULL CALENDAR MODAL ──────────────────────────
const MONTHS_ES = ["Enero","Febrero","Marzo","Abril","Mayo","Junio",
                   "Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre"];

let fcalDate = new Date(); // mes que se está mostrando

function openFullCalendar() {
  fcalDate = new Date();
  renderFullCalendar();
  openModal("full-calendar-modal");
}

function closeFullCalendar() {
  closeModal("full-calendar-modal");
}

function renderFullCalendar() {
  const trained = getTrainedDates();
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
    const isTrained = trained.includes(dateStr);
    let cls = "fcal-cell fcal-day-cell";
    if (dateStr === today) cls += " fcal-today";
    if (isTrained)         cls += " fcal-trained fcal-trained-clickable";
    cells += `<div class="${cls}" ${isTrained ? `data-fcal-date="${dateStr}"` : ""}>${d}</div>`;
  }

  const grid = document.getElementById("fcal-grid");
  grid.innerHTML = cells;

  // Ocultar info al cambiar de mes
  document.getElementById("fcal-day-info").classList.add("hidden");

  // Click en día entrenado → mostrar info
  grid.querySelectorAll(".fcal-trained-clickable").forEach(cell => {
    cell.addEventListener("click", () => {
      const ds = cell.dataset.fcalDate;
      const routineName = getRoutineForDay(ds);
      const [y, m, dNum] = ds.split("-");
      const label = new Date(Number(y), Number(m) - 1, Number(dNum))
        .toLocaleDateString("es-ES", { weekday: "long", day: "numeric", month: "long" });

      document.getElementById("fcal-day-info-date").textContent = label;
      document.getElementById("fcal-day-info-routine").textContent =
        routineName ? `Rutina: ${routineName}` : "Entrenamiento libre";
      document.getElementById("fcal-day-info").classList.remove("hidden");
    });
  });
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
  if (getTrainedDates().includes(today)) {
    showToast("¡Ya registraste el entrenamiento de hoy!", "success");
    return;
  }
  openWorkoutLogModal();
});

function openWorkoutLogModal() {
  const sel = document.getElementById("workout-log-select");
  sel.innerHTML = '<option value="">Entrenamiento libre</option>';
  (state.routines || []).forEach(r => {
    const opt = document.createElement("option");
    opt.value = r.name;
    opt.textContent = r.name;
    sel.appendChild(opt);
  });
  openModal("workout-log-modal");
}

document.getElementById("confirm-workout-log-btn").addEventListener("click", async () => {
  const routineName = document.getElementById("workout-log-select").value;
  closeModal("workout-log-modal");
  try {
    await saveTrainedDay(todayStr(), routineName);
    renderCalendar();
    showToast("¡Entrenamiento registrado!");
  } catch {
    showToast("Error al registrar el entrenamiento", "error");
  }
});

document.getElementById("cancel-workout-log-btn").addEventListener("click", () => {
  closeModal("workout-log-modal");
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

  document.getElementById("user-avatar-lg").textContent = (user.username?.[0] ?? "?").toUpperCase();
  document.getElementById("user-profile-name").textContent = user.username ?? "";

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
async function loadSidebarStats() { // eslint-disable-line
  try {
    const res = await api("GET", "/routines");
    const routines = res?.data ?? [];
    const totalExercises = routines.reduce((s, r) => s + r.exercises.length, 0);
    document.getElementById("ss-routines").textContent = routines.length;
    document.getElementById("ss-exercises").textContent = totalExercises;
  } catch (e) {
    console.error("Error cargando stats del sidebar:", e);
  }
}

// ─── DIFFICULTY BADGE ─────────────────────────────
function difficultyBadge(d) {
  const cls = { Beginner: "badge-beginner", Intermediate: "badge-intermediate", Advanced: "badge-advanced" }[d] || "badge-beginner";
  const label = { Beginner: "Principiante", Intermediate: "Intermedio", Advanced: "Avanzado" }[d] || d;
  return `<span class="badge ${cls}">${label}</span>`;
}

// ─── LOAD ROUTINES ────────────────────────────────
function skeletonCards(n = 3) {
  return Array(n).fill(0).map(() => `
    <div class="skeleton-card" aria-hidden="true">
      <div class="skeleton skeleton-line h-20 w-60"></div>
      <div class="skeleton skeleton-line w-80"></div>
      <div class="skeleton skeleton-line w-40"></div>
    </div>`).join("");
}

async function loadRoutines() {
  try {
    routinesGrid.setAttribute("aria-busy", "true");
    routinesGrid.innerHTML = skeletonCards(3);
    const res = await api("GET", "/routines");
    state.routines = res?.data ?? [];
    routinesGrid.setAttribute("aria-busy", "false");
    renderRoutines();
  } catch (e) {
    routinesGrid.setAttribute("aria-busy", "false");
    const errDiv = document.createElement("div");
    errDiv.className = "loading";
    errDiv.textContent = `Error: ${e.message}`;
    routinesGrid.innerHTML = "";
    routinesGrid.appendChild(errDiv);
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
        <svg class="empty-svg" viewBox="0 0 110 74" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect x="5"  y="30" width="18" height="14" rx="7"  fill="var(--border)"/>
          <rect x="87" y="30" width="18" height="14" rx="7"  fill="var(--border)"/>
          <rect x="21" y="24" width="68" height="26" rx="9"  fill="var(--surface2)" stroke="var(--border)" stroke-width="2"/>
          <rect x="14" y="18" width="15" height="38" rx="6"  fill="var(--border)"/>
          <rect x="81" y="18" width="15" height="38" rx="6"  fill="var(--border)"/>
        </svg>
        <p>¡No se encontraron rutinas.<br>Crea tu primera rutina!</p>
      </div>`;
    return;
  }

  routinesGrid.innerHTML = filtered.map((r, i) => {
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
    <div class="routine-card" data-id="${r.id}" style="--card-delay:${i * 0.06}s">
      <div class="card-header">
        <div class="card-title">${escHtml(r.name)}</div>
        <div class="card-actions">
          <button class="card-duplicate" data-id="${r.id}" title="Duplicar rutina">&#10697;</button>
          <button class="card-delete" data-id="${r.id}" title="Eliminar rutina">&#10005;</button>
        </div>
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

  routinesGrid.querySelectorAll(".card-duplicate").forEach(btn => {
    btn.addEventListener("click", async (e) => {
      e.stopPropagation();
      try {
        const copy = await api("POST", `/routines/${btn.dataset.id}/duplicate`);
        showToast("¡Rutina duplicada!");
        loadRoutines();
        loadSidebarStats();
      } catch (err) {
        showToast(err.message, "error");
      }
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
    const errDiv = document.createElement("div");
    errDiv.className = "loading";
    errDiv.textContent = `Error: ${e.message}`;
    detailContent.innerHTML = "";
    detailContent.appendChild(errDiv);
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
        <button class="btn btn-primary btn-sm" id="start-workout-btn">&#9654; Iniciar Entrenamiento</button>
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
        <div class="exercises-header-actions">
          <input type="text" id="exercise-search" class="exercise-search-input" placeholder="&#128269; Buscar ejercicio..." />
          <button class="btn btn-primary btn-sm" id="add-exercise-btn">+ Agregar Ejercicio</button>
        </div>
      </div>
      <div class="exercise-list" id="exercise-list">
        ${renderExerciseList(routine.exercises)}
      </div>
    </div>
  `;

  document.getElementById("add-exercise-btn").addEventListener("click", openExerciseModal);
  document.getElementById("edit-routine-btn").addEventListener("click", () => openEditRoutineModal(routine));
  document.getElementById("start-workout-btn").addEventListener("click", () => startWorkout(routine));
  attachExerciseDeleteListeners(routine.id);

  document.getElementById("exercise-search").addEventListener("input", (e) => {
    const q = e.target.value.toLowerCase();
    const filtered = routine.exercises.filter(ex => ex.name.toLowerCase().includes(q));
    document.getElementById("exercise-list").innerHTML = renderExerciseList(filtered);
    attachExerciseDeleteListeners(routine.id);
  });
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
      <button class="exercise-log-btn" data-ex-id="${ex.id}" data-ex-name="${escHtml(ex.name)}" data-routine-id="${state.currentRoutineId}" title="Registrar peso">&#43;</button>
      <button class="exercise-chart-btn" data-ex-id="${ex.id}" data-ex-name="${escHtml(ex.name)}" title="Ver progreso de peso">&#128200;</button>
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
      if (e.target.closest(".exercise-chart-btn")) return;
      if (e.target.closest(".exercise-log-btn")) return;
      openEditExerciseModal(item.dataset.exId, routineId);
    });
  });

  document.querySelectorAll(".exercise-chart-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      openProgressModal(btn.dataset.exId, btn.dataset.exName);
    });
  });

  document.querySelectorAll(".exercise-log-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      openManualWeightModal(btn.dataset.exId, btn.dataset.exName, btn.dataset.routineId);
    });
  });
}

// ─── EXERCISE MODAL ───────────────────────────────
function openExerciseModal() {
  document.getElementById("exercise-form").reset();
  openModal("exercise-modal");
}

function closeExerciseModal() {
  closeModal("exercise-modal");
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
  openModal("edit-exercise-modal");
}

function closeEditExerciseModal() {
  closeModal("edit-exercise-modal");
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
  openModal("edit-routine-modal");
}

function closeEditRoutineModal() {
  closeModal("edit-routine-modal");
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

// ─── GLOBAL PROGRESS VIEW ─────────────────────────
const progressMiniCharts = [];

async function loadProgressView() {
  const container = document.getElementById("progress-content");
  container.innerHTML = '<div class="loading">Cargando progreso...</div>';

  // Destruir mini charts anteriores
  progressMiniCharts.forEach(c => c.destroy());
  progressMiniCharts.length = 0;

  try {
    const logs = await api("GET", "/weight-logs");
    if (logs.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <span>&#128200;</span>
          Aún no hay registros de peso. Edita un ejercicio o usa el botón "+" para empezar.
        </div>`;
      return;
    }

    // Agrupar por ejercicio
    const byExercise = {};
    logs.forEach(l => {
      const key = l.exerciseId;
      if (!byExercise[key]) byExercise[key] = { name: l.exerciseName, logs: [] };
      byExercise[key].logs.push(l);
    });

    container.innerHTML = `<div class="progress-grid" id="progress-grid"></div>`;
    const grid = document.getElementById("progress-grid");

    Object.entries(byExercise).forEach(([exId, { name, logs: exLogs }], idx) => {
      const sorted  = [...exLogs].sort((a, b) => new Date(a.date) - new Date(b.date));
      const weights = sorted.map(l => l.weight);
      const labels  = sorted.map(l => new Date(l.date).toLocaleDateString("es-ES", { day: "2-digit", month: "2-digit" }));
      const diff    = +(weights[weights.length - 1] - weights[0]).toFixed(1);
      const sign    = diff >= 0 ? "+" : "";
      const trendCls = diff >= 0 ? "chart-positive" : "chart-negative";

      const card = document.createElement("div");
      card.className = "progress-card";
      card.innerHTML = `
        <div class="progress-card-header">
          <span class="progress-card-name">${escHtml(name)}</span>
          <span class="progress-card-diff ${trendCls}">${sign}${diff} kg</span>
          <button class="progress-card-delete" data-ex-id="${exId}" title="Borrar todo el progreso">&#10005;</button>
        </div>
        <canvas id="mini-chart-${idx}" height="80"></canvas>
        <div class="progress-card-footer">
          <span>Inicio: <strong>${weights[0]} kg</strong></span>
          <span>Actual: <strong>${weights[weights.length - 1]} kg</strong></span>
          <span>Máx: <strong>${Math.max(...weights)} kg</strong></span>
        </div>
      `;
      grid.appendChild(card);

      const chart = new Chart(document.getElementById(`mini-chart-${idx}`).getContext("2d"), {
        type: "line",
        data: {
          labels,
          datasets: [{ data: weights, borderColor: "#2e9e5b", backgroundColor: "rgba(46,158,91,0.1)",
            pointRadius: 3, tension: 0.3, fill: true, borderWidth: 2 }]
        },
        options: {
          responsive: true,
          plugins: { legend: { display: false }, tooltip: { callbacks: { label: ctx => `${ctx.raw} kg` } } },
          scales: { x: { ticks: { font: { size: 10 } } }, y: { ticks: { font: { size: 10 }, callback: v => `${v}kg` } } }
        }
      });
      progressMiniCharts.push(chart);
    });
  } catch (e) {
    const errDiv = document.createElement("div");
    errDiv.className = "loading";
    errDiv.textContent = `Error: ${e.message}`;
    container.innerHTML = "";
    container.appendChild(errDiv);
  }
}

document.getElementById("progress-content").addEventListener("click", async (e) => {
  const btn = e.target.closest(".progress-card-delete");
  if (!btn) return;
  if (!confirm("¿Borrar todo el progreso de este ejercicio? Esta acción no se puede deshacer.")) return;
  try {
    await api("DELETE", `/weight-logs/exercise/${btn.dataset.exId}`);
    loadProgressView();
  } catch (err) {
    showToast(err.message || "Error al borrar el progreso", "error");
  }
});

// ─── MANUAL WEIGHT LOG MODAL ──────────────────────
const manualWeightModal = document.getElementById("manual-weight-modal");
let _manualWeightCtx = null;

function openManualWeightModal(exId, exName, routineId) {
  document.getElementById("manual-weight-title").textContent = `Registrar peso: ${exName}`;
  document.getElementById("manual-weight-input").value = "";
  manualWeightModal.dataset.exId      = exId;
  manualWeightModal.dataset.exName    = exName;
  manualWeightModal.dataset.routineId = routineId;
  openModal("manual-weight-modal");
}

function closeManualWeightModal() {
  closeModal("manual-weight-modal");
}

document.getElementById("cancel-manual-weight").addEventListener("click", closeManualWeightModal);
manualWeightModal.addEventListener("click", (e) => { if (e.target === manualWeightModal) closeManualWeightModal(); });

document.getElementById("manual-weight-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const weight = parseFloat(document.getElementById("manual-weight-input").value);
  if (!weight || weight <= 0) return;
  const { exId, exName, routineId } = manualWeightModal.dataset;
  try {
    await api("POST", "/weight-logs", { exerciseName: exName, routineId, exerciseId: exId, weight });
    closeManualWeightModal();
    showToast("¡Peso registrado!");
  } catch (err) {
    showToast(err.message, "error");
  }
});

// ─── WEIGHT PROGRESS CHART ────────────────────────
let weightChart = null;
const progressModal = document.getElementById("weight-progress-modal");

async function openProgressModal(exId, exName) {
  progressModal.dataset.exId = exId;
  document.getElementById("chart-modal-title").textContent = `Progreso: ${exName}`;
  document.getElementById("weight-log-list").innerHTML = '<p class="no-logs">Cargando...</p>';
  if (weightChart) { weightChart.destroy(); weightChart = null; }
  openModal("weight-progress-modal");

  try {
    const logs = await api("GET", `/weight-logs?exerciseId=${exId}`);
    renderProgressChart(logs);
  } catch {
    showToast("Error al cargar el progreso", "error");
    closeModal("weight-progress-modal");
  }
}

function renderProgressChart(logs) {
  const canvas  = document.getElementById("weight-chart");
  const logList = document.getElementById("weight-log-list");

  if (logs.length === 0) {
    canvas.style.display = "none";
    logList.innerHTML = '<p class="no-logs">Aún no hay registros. Edita el ejercicio y cambia el peso para empezar a registrar tu progreso.</p>';
    return;
  }

  canvas.style.display = "block";
  const labels  = logs.map(l => new Date(l.date).toLocaleDateString("es-ES", { day: "2-digit", month: "2-digit", year: "2-digit" }));
  const weights = logs.map(l => l.weight);

  weightChart = new Chart(canvas.getContext("2d"), {
    type: "line",
    data: {
      labels,
      datasets: [{
        label: "Peso (kg)",
        data: weights,
        borderColor: "#2e9e5b",
        backgroundColor: "rgba(46,158,91,0.1)",
        pointBackgroundColor: "#2e9e5b",
        pointRadius: 5,
        tension: 0.3,
        fill: true
      }]
    },
    options: {
      responsive: true,
      plugins: { legend: { display: false } },
      scales: {
        y: { ticks: { callback: v => `${v} kg` } }
      }
    }
  });

  const max   = Math.max(...weights);
  const cur   = weights[weights.length - 1];
  const diff  = +(cur - weights[0]).toFixed(1);
  const sign  = diff >= 0 ? "+" : "";

  logList.innerHTML = `
    <div class="chart-summary">
      <div class="chart-stat"><strong>${max} kg</strong><span>Máximo</span></div>
      <div class="chart-stat"><strong>${cur} kg</strong><span>Actual</span></div>
      <div class="chart-stat ${diff >= 0 ? "chart-positive" : "chart-negative"}">
        <strong>${sign}${diff} kg</strong><span>Progreso total</span>
      </div>
    </div>
    <div class="weight-log-entries">
      ${[...logs].reverse().map(l => `
        <div class="weight-log-entry">
          <span class="log-date">${new Date(l.date).toLocaleDateString("es-ES", { weekday: "short", day: "numeric", month: "short", year: "numeric" })}</span>
          <span class="log-weight">${l.weight} kg</span>
          <button class="log-delete-btn" data-log-id="${l._id}" title="Eliminar registro">&#10005;</button>
        </div>
      `).join("")}
    </div>
  `;
}

function closeProgressModal() {
  closeModal("weight-progress-modal");
  if (weightChart) { weightChart.destroy(); weightChart = null; }
}

document.getElementById("close-chart-modal").addEventListener("click", closeProgressModal);
progressModal.addEventListener("click", (e) => {
  if (e.target === progressModal) closeProgressModal();
});

document.getElementById("weight-log-list").addEventListener("click", async (e) => {
  const btn = e.target.closest(".log-delete-btn");
  if (!btn) return;
  if (!confirm("¿Eliminar este registro de peso?")) return;
  try {
    await api("DELETE", `/weight-logs/${btn.dataset.logId}`);
    const exId = progressModal.dataset.exId;
    const logs = await api("GET", `/weight-logs?exerciseId=${exId}`);
    if (weightChart) { weightChart.destroy(); weightChart = null; }
    renderProgressChart(logs);
  } catch (err) {
    showToast(err.message || "Error al eliminar el registro", "error");
  }
});

// ─── WORKOUT MODE ─────────────────────────────────
const workout = {
  routine:      null,
  exIndex:      0,
  setIndex:     0,
  resting:      false,
  restTimer:    null,
  restRemaining: 0,
  restTotal:    0
};

function startWorkout(routine) {
  if (routine.exercises.length === 0) {
    showToast("Añade ejercicios antes de iniciar el entrenamiento", "error");
    return;
  }
  openStartExerciseModal(routine);
}

function openStartExerciseModal(routine) {
  const list = document.getElementById("start-exercise-list");
  list.innerHTML = routine.exercises.map((ex, i) => `
    <label class="start-exercise-item ${i === 0 ? "selected" : ""}">
      <input type="radio" name="start-exercise" value="${i}" ${i === 0 ? "checked" : ""} />
      <span class="start-exercise-num">${i + 1}</span>
      <span class="start-exercise-name">${escHtml(ex.name)}</span>
      <span class="start-exercise-meta">${ex.sets} series · ${ex.reps} reps${ex.weight ? ` · ${ex.weight} kg` : ""}</span>
    </label>
  `).join("");

  list.querySelectorAll('input[name="start-exercise"]').forEach(radio => {
    radio.addEventListener("change", () => {
      list.querySelectorAll(".start-exercise-item").forEach(el => el.classList.remove("selected"));
      radio.closest(".start-exercise-item").classList.add("selected");
    });
  });

  openModal("start-exercise-modal");

  document.getElementById("confirm-start-exercise-btn").onclick = () => {
    const checked = list.querySelector('input[name="start-exercise"]:checked');
    const exIndex = checked ? parseInt(checked.value, 10) : 0;
    closeModal("start-exercise-modal");
    launchWorkout(routine, exIndex);
  };

  document.getElementById("cancel-start-exercise-btn").onclick = () => {
    closeModal("start-exercise-modal");
  };
}

function launchWorkout(routine, exIndex) {
  workout.routine   = routine;
  workout.exIndex   = exIndex;
  workout.setIndex  = 0;
  workout.resting   = false;
  clearInterval(workout.restTimer);
  showView("workout");
  renderWorkout();
}

function renderWorkout() {
  const container = document.getElementById("workout-container");
  const exercises = workout.routine.exercises;
  const ex        = exercises[workout.exIndex];
  const totalEx   = exercises.length;
  const totalSets = ex.sets;
  const curSet    = workout.setIndex + 1;
  const pctEx     = Math.round((workout.exIndex / totalEx) * 100);

  container.innerHTML = `
    <div class="workout-wrap">
      <div class="workout-top">
        <button class="workout-abandon-btn" id="workout-abandon">&#10005; Abandonar</button>
        <div class="workout-overall-progress">
          <span>Ejercicio ${workout.exIndex + 1} de ${totalEx}</span>
          <div class="workout-prog-bar"><div class="workout-prog-fill" style="width:${pctEx}%"></div></div>
        </div>
      </div>

      <div class="workout-card">
        <div class="workout-ex-number">Ejercicio ${workout.exIndex + 1}/${totalEx}</div>
        <div class="workout-ex-name">${escHtml(ex.name)}</div>
        ${ex.notes ? `<div class="workout-ex-notes">${escHtml(ex.notes)}</div>` : ""}

        <div class="workout-sets-row">
          ${Array.from({ length: totalSets }, (_, i) => `
            <div class="workout-set-dot ${i < workout.setIndex ? "done" : i === workout.setIndex ? "active" : ""}"></div>
          `).join("")}
        </div>
        <div class="workout-set-label">Serie ${curSet} de ${totalSets}</div>

        <div class="workout-stats">
          <div class="workout-stat"><strong>${ex.reps}</strong><span>Reps</span></div>
          <div class="workout-stat"><strong>${ex.weight || 0} kg</strong><span>Peso</span></div>
          <div class="workout-stat"><strong>${ex.rest}s</strong><span>Descanso</span></div>
        </div>

        ${workout.resting
          ? `<div class="workout-rest-block">
               <div class="workout-rest-label">Descansando...</div>
               <div class="circular-timer">
                 <svg viewBox="0 0 80 80"><circle class="timer-bg" cx="40" cy="40" r="34"/><circle class="timer-fill" id="timer-circle" cx="40" cy="40" r="34" style="stroke-dasharray:213.6;stroke-dashoffset:${(213.6*(1-workout.restRemaining/Math.max(workout.restTotal,1))).toFixed(1)}"/></svg>
                 <span class="timer-text" id="rest-timer">${workout.restRemaining}s</span>
               </div>
               <button class="btn btn-ghost btn-sm" id="skip-rest-btn">Saltar descanso</button>
             </div>`
          : `<button class="btn btn-primary workout-done-btn" id="set-done-btn">
               &#10003; Serie ${curSet} completada
             </button>`
        }
      </div>
    </div>
  `;

  document.getElementById("workout-abandon").addEventListener("click", () => {
    clearInterval(workout.restTimer);
    showView("detail");
  });

  if (!workout.resting) {
    document.getElementById("set-done-btn").addEventListener("click", onSetDone);
  } else {
    document.getElementById("skip-rest-btn").addEventListener("click", () => {
      clearInterval(workout.restTimer);
      workout.resting = false;
      advanceWorkout();
    });
  }
}

function onSetDone() {
  const ex = workout.routine.exercises[workout.exIndex];
  workout.setIndex++;

  const allSetsDone = workout.setIndex >= ex.sets;
  const lastExercise = workout.exIndex >= workout.routine.exercises.length - 1;

  if (allSetsDone && lastExercise) {
    finishWorkout();
    return;
  }

  if (ex.rest > 0 && !allSetsDone) {
    startRestTimer(ex.rest, advanceWorkout);
  } else if (ex.rest > 0 && allSetsDone) {
    startRestTimer(ex.rest, advanceWorkout);
  } else {
    advanceWorkout();
  }
}

function advanceWorkout() {
  const ex = workout.routine.exercises[workout.exIndex];
  if (workout.setIndex >= ex.sets) {
    workout.exIndex++;
    workout.setIndex = 0;
  }
  if (workout.exIndex >= workout.routine.exercises.length) {
    finishWorkout();
    return;
  }
  renderWorkout();
}

function startRestTimer(seconds, onDone) {
  workout.resting       = true;
  workout.restRemaining = seconds;
  workout.restTotal     = seconds;
  renderWorkout();

  workout.restTimer = setInterval(() => {
    workout.restRemaining--;
    const timerEl = document.getElementById("rest-timer");
    if (timerEl) timerEl.textContent = `${workout.restRemaining}s`;
    const circle = document.getElementById("timer-circle");
    if (circle) {
      const pct = workout.restRemaining / workout.restTotal;
      circle.style.strokeDashoffset = (213.6 * (1 - pct)).toFixed(1);
    }
    if (workout.restRemaining <= 0) {
      clearInterval(workout.restTimer);
      workout.resting = false;
      onDone();
    }
  }, 1000);
}

async function finishWorkout() {
  clearInterval(workout.restTimer);
  const container = document.getElementById("workout-container");
  container.innerHTML = `
    <div class="workout-wrap">
      <div class="workout-finish-card">
        <div class="workout-finish-icon">&#127942;</div>
        <h2>¡Entrenamiento completado!</h2>
        <p>${workout.routine.name}</p>
        <p class="workout-finish-sub">${workout.routine.exercises.length} ejercicios · ${workout.routine.exercises.reduce((s, e) => s + e.sets, 0)} series totales</p>
        <button class="btn btn-primary" id="finish-workout-btn">Volver a la rutina</button>
      </div>
    </div>
  `;
  document.getElementById("finish-workout-btn").addEventListener("click", () => {
    showView("detail");
  });

  // Auto-registrar el día como entrenado
  try {
    await saveTrainedDay(todayStr(), workout.routine.name || "");
    renderCalendar();
    showToast("¡Día de entrenamiento registrado!");
  } catch (e) {
    console.error("Error registrando día de entrenamiento:", e);
  }
}

// ─── FOCUS TRAP ───────────────────────────────────
const FOCUSABLE = 'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';

function trapFocus(modalEl) {
  const focusable = Array.from(modalEl.querySelectorAll(FOCUSABLE));
  if (!focusable.length) return () => {};
  const first = focusable[0];
  const last  = focusable[focusable.length - 1];
  first.focus();

  function onKeyDown(e) {
    if (e.key !== "Tab") return;
    if (e.shiftKey) {
      if (document.activeElement === first) { e.preventDefault(); last.focus(); }
    } else {
      if (document.activeElement === last)  { e.preventDefault(); first.focus(); }
    }
  }
  modalEl.addEventListener("keydown", onKeyDown);
  return () => modalEl.removeEventListener("keydown", onKeyDown);
}

function openModal(modalId) {
  const modal = document.getElementById(modalId);
  modal.classList.remove("hidden");
  modal._prevFocus = document.activeElement;
  modal._removeTrap = trapFocus(modal);
  document.addEventListener("keydown", _escCloseModal);
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  modal.classList.add("hidden");
  if (modal._removeTrap) modal._removeTrap();
  if (modal._prevFocus)  modal._prevFocus.focus();
  document.removeEventListener("keydown", _escCloseModal);
}

function _escCloseModal(e) {
  if (e.key !== "Escape") return;
  const open = document.querySelector('.modal-overlay:not(.hidden)');
  if (open) closeModal(open.id);
}

// ─── UTILS ────────────────────────────────────────
function escHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;")
    .replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");
}

// ─── APPLY SAVED THEME ────────────────────────────
if (localStorage.getItem("theme") === "dark") document.body.classList.add("dark");

// ─── INIT ─────────────────────────────────────────
async function initApp() {
  const savedUser = auth.user;

  if (savedUser) {
    // Verificar sesión con requireAuth — si el token expiró, api() refresca automáticamente
    try {
      await api("GET", "/auth/me");
    } catch {
      // Refresh también falló — sesión inválida
      auth.clear();
      renderAuthPanel();
      loadRoutines();
      renderMuscleGroupPicker("r-muscle-groups", []);
      return;
    }

    renderUserPanel(savedUser);
    loadSidebarStats();
    loadTrainedDays().then(() => renderCalendar());
  } else {
    renderAuthPanel();
  }

  loadRoutines();
  renderMuscleGroupPicker("r-muscle-groups", []);
}

initApp();
