// ─── AUTH GUARD ───────────────────────────────────
// El token viaja en HttpOnly cookie. Solo necesitamos userInfo para la UI.
let user;
try { user = JSON.parse(localStorage.getItem("userInfo")); } catch {}

if (!user) {
  window.location.replace("/login");
  throw new Error("No auth");
}

// ─── API ──────────────────────────────────────────
async function api(method, path, body) {
  const res = await fetch(`/api${path}`, {
    method,
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : undefined
  });
  const data = await res.json().catch(() => ({}));
  if (res.status === 401) { localStorage.removeItem("userInfo"); window.location.replace("/login"); throw new Error("Sesión expirada"); }
  if (!res.ok) throw new Error(data.error || "Error en la solicitud");
  return data;
}

// ─── TOAST ────────────────────────────────────────
const toastEl = document.getElementById("s-toast");
let toastTimer;
function toast(msg, type = "success") {
  toastEl.textContent = msg;
  toastEl.className = `s-toast ${type}`;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.add("hidden"), 3500);
}

function showError(id, msg)   { const el = document.getElementById(id); el.textContent = msg; el.classList.remove("hidden"); }
function hideError(id)        { document.getElementById(id).classList.add("hidden"); }
function showSuccess(id, msg) { const el = document.getElementById(id); el.textContent = msg; el.classList.remove("hidden"); setTimeout(() => el.classList.add("hidden"), 4000); }

// ─── INIT HEADER ──────────────────────────────────
document.getElementById("s-chip-avatar").textContent = (user.username?.[0] ?? "?").toUpperCase();
document.getElementById("s-chip-name").textContent   = user.username ?? "";

// ─── INIT PROFILE SECTION ─────────────────────────
document.getElementById("profile-avatar").textContent      = (user.username?.[0] ?? "?").toUpperCase();
document.getElementById("profile-display-name").textContent = user.username ?? "";
document.getElementById("p-username").value = user.username;
document.getElementById("p-role").value     = user.role === "admin" ? "Administrador" : "Usuario";
document.getElementById("p-since").value    = user.createdAt
  ? new Date(user.createdAt).toLocaleDateString("es-ES", { day: "2-digit", month: "long", year: "numeric" })
  : "—";

const roleBadge = document.getElementById("profile-role-badge");
if (user.role === "admin") {
  roleBadge.textContent = "Administrador";
  roleBadge.classList.add("admin");
} else {
  roleBadge.textContent = "Usuario";
}

// ─── ADMIN SECTIONS ───────────────────────────────
if (user.role === "admin") {
  document.getElementById("nav-admin-group").classList.remove("hidden");
}

// ─── NAVIGATION ───────────────────────────────────
const navItems   = document.querySelectorAll(".s-nav-item");
const sections   = document.querySelectorAll(".s-section");

navItems.forEach(btn => {
  btn.addEventListener("click", () => {
    navItems.forEach(b => b.classList.remove("active"));
    sections.forEach(s => s.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById(`section-${btn.dataset.section}`).classList.add("active");

    // Cargar datos según sección
    if (btn.dataset.section === "users")  loadUsersTable();
    if (btn.dataset.section === "system") loadSystemStats();
  });
});

// ─── PERFIL ───────────────────────────────────────
document.getElementById("profile-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  hideError("profile-error");
  hideError("profile-success");

  const username = document.getElementById("p-username").value.trim();
  if (username === user.username) { showSuccess("profile-success", "No hay cambios que guardar."); return; }

  try {
    const data = await api("PUT", "/auth/profile", { username });
    // El nuevo token llega vía cookie; solo actualizamos userInfo en localStorage
    localStorage.setItem("userInfo", JSON.stringify(data.user));
    user = data.user;

    // Actualizar UI
    document.getElementById("profile-avatar").textContent       = username[0].toUpperCase();
    document.getElementById("profile-display-name").textContent = username;
    document.getElementById("s-chip-avatar").textContent        = username[0].toUpperCase();
    document.getElementById("s-chip-name").textContent          = username;

    showSuccess("profile-success", "¡Nombre de usuario actualizado correctamente!");
    toast("¡Perfil actualizado!");
  } catch (err) {
    showError("profile-error", err.message);
  }
});

// ─── SEGURIDAD ────────────────────────────────────
// Indicador de fortaleza de contraseña
document.getElementById("sec-new").addEventListener("input", (e) => {
  const pw = e.target.value;
  const bars = document.getElementById("pw-strength");
  let strength = 0;
  if (pw.length >= 8)  strength++;
  if (pw.length >= 12) strength++;
  if (/[A-Z]/.test(pw) && /[0-9]/.test(pw)) strength++;
  if (/[^A-Za-z0-9]/.test(pw)) strength++;

  const level = strength <= 1 ? "weak" : strength <= 2 ? "medium" : "strong";
  bars.innerHTML = Array(4).fill(0).map((_, i) =>
    `<div class="pw-bar ${i < strength ? level : ""}"></div>`
  ).join("");
});

document.getElementById("security-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  hideError("security-error");
  hideError("security-success");

  const currentPassword = document.getElementById("sec-current").value;
  const newPassword     = document.getElementById("sec-new").value;
  const confirm         = document.getElementById("sec-confirm").value;

  if (newPassword !== confirm) { showError("security-error", "Las contraseñas nuevas no coinciden"); return; }

  try {
    await api("PUT", "/auth/password", { currentPassword, newPassword });
    document.getElementById("security-form").reset();
    document.getElementById("pw-strength").innerHTML = "";
    showSuccess("security-success", "¡Contraseña actualizada correctamente!");
    toast("¡Contraseña actualizada!");
  } catch (err) {
    showError("security-error", err.message);
  }
});

// ─── GESTIÓN DE USUARIOS (ADMIN) ──────────────────
let usersData = [];
let editingUserId = null;

async function loadUsersTable() {
  const tbody = document.getElementById("users-table-body");
  tbody.innerHTML = '<tr class="loading-row"><td colspan="4">Cargando usuarios...</td></tr>';
  try {
    const res = await api("GET", "/admin/users");
    usersData = res.data || [];
    renderUsersTable(usersData);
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

function renderUsersTable(list) {
  const tbody = document.getElementById("users-table-body");
  document.getElementById("users-table-count").textContent = `${list.length} usuario${list.length !== 1 ? "s" : ""}`;

  if (list.length === 0) {
    tbody.innerHTML = '<tr class="empty-row"><td colspan="4">&#128100; No hay usuarios</td></tr>';
    return;
  }

  tbody.innerHTML = list.map(u => `
    <tr>
      <td>
        <div style="display:flex;align-items:center;gap:10px;">
          <div style="width:30px;height:30px;background:var(--accent-glow);border:1px solid var(--border);border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:0.78rem;color:var(--accent);flex-shrink:0;">
            ${escHtml(u.username[0].toUpperCase())}
          </div>
          <span style="font-weight:500;">${escHtml(u.username)}</span>
          ${u.id === user.id ? '<span style="font-size:0.7rem;color:var(--text-muted);margin-left:4px;">(tú)</span>' : ""}
        </div>
      </td>
      <td><span class="badge badge-${u.role}">${u.role === "admin" ? "Admin" : "Usuario"}</span></td>
      <td style="color:var(--text-muted);font-size:0.82rem;">${formatDate(u.createdAt)}</td>
      <td>
        <div class="action-row">
          <button class="s-btn s-btn-ghost s-btn-sm" data-action="edit" data-id="${escHtml(u.id)}">&#9998; Editar</button>
          <button class="s-btn s-btn-ghost s-btn-sm" style="color:var(--red)" data-action="delete" data-id="${escHtml(u.id)}" data-username="${escHtml(u.username)}" ${u.id === user.id ? "disabled title='No puedes eliminarte a ti mismo'" : ""}>&#128465;</button>
        </div>
      </td>
    </tr>
  `).join("");
}

// Delegación de eventos para botones de la tabla de usuarios
document.getElementById("users-table-body").addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-action]");
  if (!btn || btn.disabled) return;
  const { action, id, username } = btn.dataset;
  if (action === "edit")   openEditUser(id);
  if (action === "delete") deleteUser(id, username);
});

// Buscar usuarios
document.getElementById("users-search").addEventListener("input", (e) => {
  const q = e.target.value.toLowerCase();
  renderUsersTable(usersData.filter(u => u.username.toLowerCase().includes(q) || u.role.includes(q)));
});

// Abrir modal crear
document.getElementById("open-new-user-btn").addEventListener("click", () => {
  editingUserId = null;
  document.getElementById("user-modal-title").textContent   = "Nuevo Usuario";
  document.getElementById("user-modal-submit").textContent  = "Crear Usuario";
  document.getElementById("um-username").disabled           = false;
  document.getElementById("um-password").required           = true;
  document.getElementById("um-password-hint").textContent   = "Mínimo 8 caracteres";
  document.getElementById("user-modal-form").reset();
  document.getElementById("user-modal-error").classList.add("hidden");
  document.getElementById("user-modal").classList.remove("hidden");
});

// Abrir modal editar
function openEditUser(id) {
  const u = usersData.find(u => u.id === id);
  if (!u) return;
  editingUserId = id;
  document.getElementById("user-modal-title").textContent   = "Editar Usuario";
  document.getElementById("user-modal-submit").textContent  = "Guardar Cambios";
  document.getElementById("um-username").value              = u.username;
  document.getElementById("um-username").disabled           = true;
  document.getElementById("um-role").value                  = u.role;
  document.getElementById("um-password").value              = "";
  document.getElementById("um-password").required           = false;
  document.getElementById("um-password-hint").textContent   = "Dejar vacío para no cambiar";
  document.getElementById("user-modal-error").classList.add("hidden");
  document.getElementById("user-modal").classList.remove("hidden");
}

// Cerrar modal
function closeUserModal() { document.getElementById("user-modal").classList.add("hidden"); editingUserId = null; }
document.getElementById("close-user-modal").addEventListener("click", closeUserModal);
document.getElementById("cancel-user-modal").addEventListener("click", closeUserModal);
document.getElementById("user-modal").addEventListener("click", e => { if (e.target === document.getElementById("user-modal")) closeUserModal(); });

// Submit modal
document.getElementById("user-modal-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const errEl = document.getElementById("user-modal-error");
  errEl.classList.add("hidden");

  const username = document.getElementById("um-username").value.trim();
  const password = document.getElementById("um-password").value;
  const role     = document.getElementById("um-role").value;

  try {
    if (editingUserId) {
      const body = { role };
      if (password) body.password = password;
      await api("PUT", `/admin/users/${editingUserId}`, body);
      toast("Usuario actualizado");
    } else {
      await api("POST", "/admin/users", { username, password, role });
      toast("¡Usuario creado!");
    }
    closeUserModal();
    loadUsersTable();
  } catch (err) {
    errEl.textContent = err.message;
    errEl.classList.remove("hidden");
  }
});

// Eliminar usuario
async function deleteUser(id, username) {
  if (!confirm(`¿Eliminar al usuario "${username}"?\nEsta acción no se puede deshacer.`)) return;
  try {
    await api("DELETE", `/admin/users/${id}`);
    toast("Usuario eliminado");
    loadUsersTable();
  } catch (err) {
    toast(err.message, "error");
  }
}

// ─── SISTEMA (ADMIN) ──────────────────────────────
async function loadSystemStats() {
  try {
    const stats = await api("GET", "/admin/stats");
    document.getElementById("sys-users").textContent    = stats.totalUsers;
    document.getElementById("sys-routines").textContent = stats.totalRoutines;
    document.getElementById("sys-exercises").textContent= stats.totalExercises;
    renderBarChart("sys-chart-cat",  stats.byCategory,   stats.totalRoutines);
    renderBarChart("sys-chart-diff", stats.byDifficulty, stats.totalRoutines);
  } catch (err) {
    toast(err.message, "error");
  }
}

function renderBarChart(id, data, total) {
  const el = document.getElementById(id);
  if (!data || data.length === 0) { el.innerHTML = '<p style="color:var(--text-muted);font-size:0.82rem;">Sin datos</p>'; return; }
  const labels = { Strength:"Fuerza", Cardio:"Cardio", Flexibility:"Flexibilidad", HIIT:"HIIT", General:"General", Beginner:"Principiante", Intermediate:"Intermedio", Advanced:"Avanzado" };
  el.innerHTML = '<div class="bar-group">' +
    [...data].sort((a,b)=>b.count-a.count).map(item => {
      const pct = total > 0 ? Math.round((item.count / total) * 100) : 0;
      const label = escHtml(labels[item._id] || item._id || "Sin categoría");
      return `<div class="bar-item">
        <span class="bar-label">${label}</span>
        <div class="bar-track"><div class="bar-fill" style="width:${pct}%"></div></div>
        <span class="bar-count">${item.count}</span>
      </div>`;
    }).join("") + '</div>';
}

// ─── ELIMINAR CUENTA ──────────────────────────────
// Activar botón solo si el username coincide
document.getElementById("del-username-confirm").addEventListener("input", (e) => {
  const btn = document.getElementById("del-confirm-btn");
  btn.disabled = e.target.value.trim() !== user.username;
});

document.getElementById("delete-account-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  hideError("delete-error");

  const usernameConfirm = document.getElementById("del-username-confirm").value.trim();
  const password = document.getElementById("del-password").value;

  if (usernameConfirm !== user.username) {
    showError("delete-error", "El nombre de usuario no coincide");
    return;
  }

  try {
    await api("DELETE", "/auth/account", { password });
    localStorage.removeItem("userInfo");
    toast("Cuenta eliminada. Redirigiendo...");
    setTimeout(() => window.location.replace("/login"), 1500);
  } catch (err) {
    showError("delete-error", err.message);
  }
});

// ─── DARK MODE ────────────────────────────────────
const darkToggle = document.getElementById("dark-mode-toggle");

function applyTheme(dark) {
  document.body.classList.toggle("dark", dark);
  darkToggle.checked = dark;
}

applyTheme(localStorage.getItem("theme") === "dark");

darkToggle.addEventListener("change", () => {
  const isDark = darkToggle.checked;
  localStorage.setItem("theme", isDark ? "dark" : "light");
  applyTheme(isDark);
});

// ─── UTILS ────────────────────────────────────────
function formatDate(iso) {
  if (!iso) return "—";
  return new Date(iso).toLocaleDateString("es-ES", { day: "2-digit", month: "short", year: "numeric" });
}

function escHtml(str) {
  return String(str)
    .replace(/&/g,"&amp;").replace(/</g,"&lt;")
    .replace(/>/g,"&gt;").replace(/"/g,"&quot;")
    .replace(/'/g,"&#039;");
}
