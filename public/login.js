// Si ya hay sesión activa (userInfo en localStorage), ir directo a la app
const existing = localStorage.getItem("userInfo");
if (existing) window.location.replace("/");

// ─── TAB SWITCH ───────────────────────────────────
function switchTab(tab) {
  const isLogin = tab === "login";
  document.getElementById("tab-login").classList.toggle("active", isLogin);
  document.getElementById("tab-register").classList.toggle("active", !isLogin);
  document.getElementById("login-panel").classList.toggle("hidden", !isLogin);
  document.getElementById("register-panel").classList.toggle("hidden", isLogin);
  document.getElementById("login-error").classList.add("hidden");
  document.getElementById("register-error").classList.add("hidden");
}
window.switchTab = switchTab;

document.getElementById("tab-login").addEventListener("click",    () => switchTab("login"));
document.getElementById("tab-register").addEventListener("click", () => switchTab("register"));
document.getElementById("go-register").addEventListener("click",  () => switchTab("register"));
document.getElementById("go-login").addEventListener("click",     () => switchTab("login"));

// Mostrar tab según hash de URL (#register)
if (window.location.hash === "#register") switchTab("register");

// ─── API ──────────────────────────────────────────
async function api(path, body) {
  const res = await fetch(`/api${path}`, {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body)
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || "Error en la solicitud");
  return data;
}

function setLoading(btnId, loading) {
  const btn = document.getElementById(btnId);
  btn.disabled = loading;
  btn.textContent = loading ? "Cargando..." : btn.dataset.label;
}

// Guardar labels originales
document.getElementById("login-submit").dataset.label    = "Iniciar Sesión";
document.getElementById("register-submit").dataset.label = "Crear Cuenta";

// ─── LOGIN ────────────────────────────────────────
document.getElementById("login-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const errEl = document.getElementById("login-error");
  errEl.classList.add("hidden");
  setLoading("login-submit", true);

  const username = document.getElementById("l-username").value.trim();
  const password = document.getElementById("l-password").value;

  try {
    const data = await api("/auth/login", { username, password });
    // El token viaja en HttpOnly cookie (gestionado por el navegador)
    localStorage.setItem("userInfo", JSON.stringify(data.user));
    window.location.replace("/");
  } catch (err) {
    errEl.textContent = err.message;
    errEl.classList.remove("hidden");
    setLoading("login-submit", false);
  }
});

// ─── VALIDACION INLINE ────────────────────────────
function validateField(input, condition, message) {
  let hint = input.parentElement.querySelector(".field-hint-error");
  if (!hint) {
    hint = document.createElement("span");
    hint.className = "field-hint-error";
    hint.style.cssText = "display:block;font-size:0.78rem;margin-top:4px;color:#e74c3c;";
    input.parentElement.appendChild(hint);
  }
  if (!condition) {
    input.style.borderColor = "#e74c3c";
    hint.textContent = message;
  } else {
    input.style.borderColor = "#2ecc71";
    hint.textContent = "";
  }
}

document.getElementById("r-username").addEventListener("blur", (e) => {
  validateField(e.target, e.target.value.trim().length >= 3, "El usuario debe tener al menos 3 caracteres");
});

document.getElementById("r-password").addEventListener("blur", (e) => {
  validateField(e.target, e.target.value.length >= 8, "La contraseña debe tener al menos 8 caracteres");
});

document.getElementById("r-confirm").addEventListener("blur", (e) => {
  const pw = document.getElementById("r-password").value;
  validateField(e.target, e.target.value === pw, "Las contraseñas no coinciden");
});

document.getElementById("l-username").addEventListener("blur", (e) => {
  validateField(e.target, e.target.value.trim().length > 0, "El usuario es obligatorio");
});

document.getElementById("l-password").addEventListener("blur", (e) => {
  validateField(e.target, e.target.value.length > 0, "La contraseña es obligatoria");
});

// ─── REGISTER ─────────────────────────────────────
document.getElementById("register-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const errEl = document.getElementById("register-error");
  errEl.classList.add("hidden");

  const username = document.getElementById("r-username").value.trim();
  const password = document.getElementById("r-password").value;
  const confirm  = document.getElementById("r-confirm").value;

  if (password.length < 8) {
    errEl.textContent = "La contraseña debe tener al menos 8 caracteres";
    errEl.classList.remove("hidden");
    return;
  }

  if (password !== confirm) {
    errEl.textContent = "Las contraseñas no coinciden";
    errEl.classList.remove("hidden");
    return;
  }

  setLoading("register-submit", true);

  try {
    const data = await api("/auth/register", { username, password });
    localStorage.setItem("userInfo", JSON.stringify(data.user));
    window.location.replace("/");
  } catch (err) {
    errEl.textContent = err.message;
    errEl.classList.remove("hidden");
    setLoading("register-submit", false);
  }
});
