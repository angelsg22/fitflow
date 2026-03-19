// Si ya hay sesión activa, ir directo a la app
const existing = localStorage.getItem("userToken");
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

// Mostrar tab según hash de URL (#register)
if (window.location.hash === "#register") switchTab("register");

// ─── API ──────────────────────────────────────────
async function api(path, body) {
  const res = await fetch(`/api${path}`, {
    method: "POST",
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
    localStorage.setItem("userToken", data.token);
    localStorage.setItem("userInfo", JSON.stringify(data.user));
    window.location.replace("/");
  } catch (err) {
    errEl.textContent = err.message;
    errEl.classList.remove("hidden");
    setLoading("login-submit", false);
  }
});

// ─── REGISTER ─────────────────────────────────────
document.getElementById("register-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const errEl = document.getElementById("register-error");
  errEl.classList.add("hidden");

  const username = document.getElementById("r-username").value.trim();
  const password = document.getElementById("r-password").value;
  const confirm  = document.getElementById("r-confirm").value;

  if (password !== confirm) {
    errEl.textContent = "Las contraseñas no coinciden";
    errEl.classList.remove("hidden");
    return;
  }

  setLoading("register-submit", true);

  try {
    const data = await api("/auth/register", { username, password });
    localStorage.setItem("userToken", data.token);
    localStorage.setItem("userInfo", JSON.stringify(data.user));
    window.location.replace("/");
  } catch (err) {
    errEl.textContent = err.message;
    errEl.classList.remove("hidden");
    setLoading("register-submit", false);
  }
});
