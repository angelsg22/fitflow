// ─── AUTH GUARD ───────────────────────────────────
// El token viaja en HttpOnly cookie. Solo necesitamos userInfo para la UI.
let currentUser = null;

(function checkAuth() {
  let user = null;
  try { user = JSON.parse(localStorage.getItem("userInfo")); } catch {}

  if (!user || user.role !== "admin") {
    window.location.replace("/login");
    throw new Error("Acceso denegado");
  }
  currentUser = user;
})();

// ─── API ─────────────────────────────────────────
async function api(method, path, body) {
  const res = await fetch(`/api${path}`, {
    method,
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : undefined
  });

  if (res.status === 401 || res.status === 403) {
    localStorage.removeItem("userInfo");
    window.location.replace("/login");
    throw new Error("Sesión expirada");
  }

  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || "Error en la solicitud");
  return data;
}

// ─── TOAST ───────────────────────────────────────
const toastEl = document.getElementById("toast");
let toastTimer;
function showToast(msg, type = "success") {
  toastEl.textContent = msg;
  toastEl.className = `toast ${type}`;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.add("hidden"), 3500);
}

// ─── NAVIGATION ──────────────────────────────────
document.querySelectorAll(".nav-item").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".nav-item").forEach(b => b.classList.remove("active"));
    document.querySelectorAll(".section").forEach(s => s.classList.remove("active"));
    btn.classList.add("active");
    const sec = btn.dataset.section;
    document.getElementById(`section-${sec}`).classList.add("active");
    if (sec === "dashboard") loadStats();
    if (sec === "users") loadUsers();
    if (sec === "routines") loadRoutines();
  });
});

// ─── LOGOUT ──────────────────────────────────────
document.getElementById("logout-btn").addEventListener("click", async () => {
  try {
    await fetch("/api/auth/logout", { method: "POST", credentials: "include" });
  } catch {}
  localStorage.removeItem("userInfo");
  window.location.replace("/login");
});

// ─── DASHBOARD / STATS ───────────────────────────
async function loadStats() {
  try {
    const stats = await api("GET", "/admin/stats");
    document.getElementById("stat-users").textContent = stats.totalUsers;
    document.getElementById("stat-routines").textContent = stats.totalRoutines;
    document.getElementById("stat-exercises").textContent = stats.totalExercises;
    renderBars("chart-category", stats.byCategory, stats.totalRoutines);
    renderBars("chart-difficulty", stats.byDifficulty, stats.totalRoutines);
  } catch (err) {
    showToast(err.message, "error");
  }
}

function renderBars(containerId, data, total) {
  const el = document.getElementById(containerId);
  if (!data || data.length === 0) { el.innerHTML = '<p style="color:var(--text-muted);font-size:0.85rem;">Sin datos</p>'; return; }
  const sorted = [...data].sort((a, b) => b.count - a.count);
  el.innerHTML = sorted.map(item => {
    const pct = total > 0 ? Math.round((item.count / total) * 100) : 0;
    const label = translateLabel(item._id);
    return `
      <div class="bar-item">
        <span class="bar-label">${label}</span>
        <div class="bar-track"><div class="bar-fill" style="width:${pct}%"></div></div>
        <span class="bar-count">${item.count}</span>
      </div>`;
  }).join("");
}

function translateLabel(val) {
  const map = {
    Strength: "Fuerza", Cardio: "Cardio", Flexibility: "Flexibilidad",
    HIIT: "HIIT", General: "General",
    Beginner: "Principiante", Intermediate: "Intermedio", Advanced: "Avanzado"
  };
  // Escapar siempre: si val no está en el mapa, viene de DB sin sanitizar
  return escHtml(map[val] || val || "Sin categoría");
}

document.getElementById("refresh-stats-btn").addEventListener("click", loadStats);

// ─── USERS ───────────────────────────────────────
let usersData = [];

async function loadUsers(page = 1) {
  const tbody = document.getElementById("users-tbody");
  tbody.innerHTML = '<tr class="loading-row"><td colspan="4">Cargando usuarios...</td></tr>';
  try {
    const res = await api("GET", `/admin/users?page=${page}&limit=20`);
    usersData = res.data;
    renderUsers(usersData, res);
  } catch (err) {
    const td = document.createElement("td");
    td.colSpan = 4;
    td.textContent = `Error: ${err.message}`;
    const tr = document.createElement("tr");
    tr.className = "empty-row";
    tr.appendChild(td);
    tbody.innerHTML = "";
    tbody.appendChild(tr);
  }
}

function renderUsers(users, pagination = {}) {
  const tbody = document.getElementById("users-tbody");
  const total = pagination.total ?? users.length;
  document.getElementById("users-count").textContent = `Usuarios (${total})`;

  if (users.length === 0) {
    tbody.innerHTML = '<tr class="empty-row"><td colspan="4">&#128100; No hay usuarios registrados</td></tr>';
    return;
  }

  tbody.innerHTML = users.map(u => `
    <tr>
      <td>
        <div style="display:flex;align-items:center;gap:10px;">
          <div style="width:32px;height:32px;background:var(--accent-glow);border:1px solid var(--border);border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:0.8rem;color:var(--accent);flex-shrink:0;">${escHtml(u.username[0].toUpperCase())}</div>
          <span style="font-weight:500;">${escHtml(u.username)}</span>
        </div>
      </td>
      <td><span class="badge badge-${u.role}">${u.role === "admin" ? "Administrador" : "Usuario"}</span></td>
      <td style="color:var(--text-muted);font-size:0.8rem;">${formatDate(u.createdAt)}</td>
      <td>
        <div class="action-group">
          <button class="btn btn-edit" onclick="openEditUser('${u.id}')">&#9998; Editar</button>
          <button class="btn btn-danger" onclick="deleteUser('${u.id}', '${escHtml(u.username)}')">&#128465; Eliminar</button>
        </div>
      </td>
    </tr>
  `).join("");
}

// ─── USER MODAL ──────────────────────────────────
let editUserId = null;

function openCreateUser() {
  editUserId = null;
  document.getElementById("user-modal-title").textContent = "Nuevo Usuario";
  document.getElementById("user-submit-btn").textContent = "Crear Usuario";
  document.getElementById("user-form").reset();
  document.getElementById("u-password").required = true;
  document.getElementById("u-password").placeholder = "••••••••";
  document.getElementById("user-modal-error").textContent = "";
  document.getElementById("user-modal").classList.remove("hidden");
}

function openEditUser(id) {
  const user = usersData.find(u => u.id === id);
  if (!user) return;
  editUserId = id;
  document.getElementById("user-modal-title").textContent = "Editar Usuario";
  document.getElementById("user-submit-btn").textContent = "Guardar Cambios";
  document.getElementById("u-username").value = user.username;
  document.getElementById("u-password").value = "";
  document.getElementById("u-password").required = false;
  document.getElementById("u-password").placeholder = "Dejar vacío para no cambiar";
  document.getElementById("u-role").value = user.role;
  document.getElementById("user-modal-error").textContent = "";
  document.getElementById("user-modal").classList.remove("hidden");
}

function closeUserModal() {
  document.getElementById("user-modal").classList.add("hidden");
  editUserId = null;
}

document.getElementById("open-create-user-btn").addEventListener("click", openCreateUser);
document.getElementById("cancel-user-btn").addEventListener("click", closeUserModal);
document.getElementById("user-modal").addEventListener("click", e => {
  if (e.target === document.getElementById("user-modal")) closeUserModal();
});

document.getElementById("user-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const errEl = document.getElementById("user-modal-error");
  errEl.textContent = "";

  const username = document.getElementById("u-username").value.trim();
  const password = document.getElementById("u-password").value;
  const role     = document.getElementById("u-role").value;

  try {
    if (editUserId) {
      const body = { role };
      if (password) body.password = password;
      await api("PUT", `/admin/users/${editUserId}`, body);
      showToast("Usuario actualizado");
    } else {
      await api("POST", "/admin/users", { username, password, role });
      showToast("¡Usuario creado!");
    }
    closeUserModal();
    loadUsers();
  } catch (err) {
    errEl.textContent = err.message;
  }
});

async function deleteUser(id, username) {
  if (!confirm(`¿Eliminar al usuario "${username}"? Esta acción no se puede deshacer.`)) return;
  try {
    await api("DELETE", `/admin/users/${id}`);
    showToast("Usuario eliminado");
    loadUsers();
  } catch (err) {
    showToast(err.message, "error");
  }
}

// ─── ROUTINES ────────────────────────────────────
let routinesData = [];

async function loadRoutines(page = 1) {
  const tbody = document.getElementById("routines-tbody");
  tbody.innerHTML = '<tr class="loading-row"><td colspan="7">Cargando rutinas...</td></tr>';
  try {
    const res = await api("GET", `/admin/routines?page=${page}&limit=20`);
    routinesData = res.data;
    renderRoutines(routinesData, res);
  } catch (err) {
    const td = document.createElement("td");
    td.colSpan = 7;
    td.textContent = `Error: ${err.message}`;
    const tr = document.createElement("tr");
    tr.className = "empty-row";
    tr.appendChild(td);
    tbody.innerHTML = "";
    tbody.appendChild(tr);
  }
}

function renderRoutines(routines, pagination = {}) {
  const tbody = document.getElementById("routines-tbody");
  const total = pagination.total ?? routines.length;
  document.getElementById("routines-count").textContent = `Rutinas (${total})`;

  if (routines.length === 0) {
    tbody.innerHTML = '<tr class="empty-row"><td colspan="7">&#128170; No hay rutinas registradas</td></tr>';
    return;
  }

  const diffClass = { Beginner: "beginner", Intermediate: "intermediate", Advanced: "advanced" };
  const diffLabel = { Beginner: "Principiante", Intermediate: "Intermedio", Advanced: "Avanzado" };

  tbody.innerHTML = routines.map(r => `
    <tr>
      <td style="font-weight:500;">${escHtml(r.name)}</td>
      <td><span class="badge badge-category">${escHtml(translateLabel(r.category))}</span></td>
      <td><span class="badge badge-${diffClass[r.difficulty] || "beginner"}">${diffLabel[r.difficulty] || r.difficulty}</span></td>
      <td style="text-align:center;">${r.exercises ? r.exercises.length : 0}</td>
      <td>${r.duration} min</td>
      <td style="color:var(--text-muted);font-size:0.8rem;">${formatDate(r.createdAt)}</td>
      <td>
        <button class="btn btn-danger" onclick="deleteRoutine('${r.id}', '${escHtml(r.name)}')">&#128465; Eliminar</button>
      </td>
    </tr>
  `).join("");
}

document.getElementById("routines-search").addEventListener("input", (e) => {
  const q = e.target.value.toLowerCase();
  const filtered = routinesData.filter(r =>
    r.name.toLowerCase().includes(q) || r.category.toLowerCase().includes(q)
  );
  renderRoutines(filtered);
});

async function deleteRoutine(id, name) {
  if (!confirm(`¿Eliminar la rutina "${name}"? Esta acción no se puede deshacer.`)) return;
  try {
    await api("DELETE", `/admin/routines/${id}`);
    showToast("Rutina eliminada");
    loadRoutines();
  } catch (err) {
    showToast(err.message, "error");
  }
}

// ─── UTILS ───────────────────────────────────────
function formatDate(iso) {
  if (!iso) return "—";
  return new Date(iso).toLocaleDateString("es-ES", { day: "2-digit", month: "short", year: "numeric" });
}

function escHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;")
    .replace(/>/g, "&gt;").replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

// ─── INIT ─────────────────────────────────────────
document.getElementById("admin-username").textContent = currentUser.username;
document.getElementById("admin-avatar").textContent   = (currentUser.username?.[0] ?? "?").toUpperCase();
loadStats();
