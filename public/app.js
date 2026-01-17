/**************************************************************
 * MOMENTO 2 - FRONT
 * DOM + eventos + actualizacion en tiempo real + (3 intentos)
 * + consumo de BackEnd (fetch)
 **************************************************************/

// 1) CAPTURA DE ELEMENTOS DEL DOM
const userInput = document.getElementById("userInput");
const passInput = document.getElementById("passInput");
const roleSelect = document.getElementById("roleSelect");
const loginBtn = document.getElementById("loginBtn");
const demoBtn = document.getElementById("demoBtn");

const resultado = document.getElementById("resultado");
const historial = document.getElementById("historial");
const panel = document.getElementById("panel");
const welcomeText = document.getElementById("welcomeText");
const perms = document.getElementById("perms");
const clockEl = document.getElementById("clock");
const demoOut = document.getElementById("demoOut");

// 2) TIEMPO REAL SIN RECARGAR (DOM)
function actualizarReloj() {
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, "0");
  const mm = String(now.getMinutes()).padStart(2, "0");
  const ss = String(now.getSeconds()).padStart(2, "0");
  clockEl.textContent = `${hh}:${mm}:${ss}`;
}
actualizarReloj();
setInterval(actualizarReloj, 1000);

// 3) UTILIDADES DOM
function agregarAlHistorial(texto) {
  const li = document.createElement("li");
  li.textContent = texto;
  historial.appendChild(li);
}

function bloquearSistema() {
  loginBtn.disabled = true;
  userInput.disabled = true;
  passInput.disabled = true;
  roleSelect.disabled = true;
}

function renderPermisos(permisosList) {
  perms.innerHTML = "";
  permisosList.forEach(p => {
    const span = document.createElement("span");
    span.className = "chip";
    span.textContent = p;
    perms.appendChild(span);
  });
}

// 4) LOGICA DE INTENTOS
let intentos = 0;
const MAX_INTENTOS = 3;
let bloqueado = false;

// 5) EVENTO PRINCIPAL
loginBtn.addEventListener("click", async () => {
  if (bloqueado) return;

  const username = userInput.value.trim();
  const password = passInput.value;
  const role = roleSelect.value;

  if (!username || !password) {
    resultado.textContent = "⚠️ Por favor completa usuario y contraseña.";
    return;
  }

  // CICLO para controlar intentos (requisito)
  // Nota: cada click cuenta como 1 intento; el ciclo garantiza el corte con break.
  for (; intentos < MAX_INTENTOS; ) {
    try {
      const res = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password, role })
      });

      const data = await res.json().catch(() => ({}));

      if (res.ok && data.ok) {
        // Correcto: terminar ciclo
        resultado.textContent = "✅ " + (data.user?.resumen ?? "Acceso concedido.");
        agregarAlHistorial("✅ Login correcto. Acceso concedido.");

        welcomeText.textContent = data.user?.resumen ?? "Bienvenido.";
        panel.classList.remove("hidden");
        renderPermisos(data.user?.permisos ?? []);

        console.log("¡Bienvenido al sistema!");
        break;
      } else {
        // Incorrecto
        intentos++;

        if (intentos < MAX_INTENTOS) {
          const msg = `❌ ${data.message ?? "Datos incorrectos."} Intento ${intentos} de ${MAX_INTENTOS}.`;
          resultado.textContent = msg;
          agregarAlHistorial(msg);
          passInput.value = "";
        } else {
          const msg = "⛔ Usuario bloqueado. Ha superado el número de intentos.";
          resultado.textContent = msg;
          agregarAlHistorial(msg);

          console.log(msg);
          bloqueado = true;
          bloquearSistema();
        }

        break; // siguiente intento requiere nuevo click
      }
    } catch (e) {
      intentos++;
      const msg = `⚠️ Error al conectar con el servidor. Intento ${intentos} de ${MAX_INTENTOS}.`;
      resultado.textContent = msg;
      agregarAlHistorial(msg);

      if (intentos >= MAX_INTENTOS) {
        bloqueado = true;
        bloquearSistema();
      }
      break;
    }
  }
});

// 6) DEMO POLIMORFISMO (API)
demoBtn.addEventListener("click", async () => {
  demoOut.textContent = "Cargando...";
  try {
    const res = await fetch("/api/demo-polimorfismo");
    const data = await res.json();
    demoOut.textContent = JSON.stringify(data, null, 2);
  } catch {
    demoOut.textContent = "Error consultando la API.";
  }
});
