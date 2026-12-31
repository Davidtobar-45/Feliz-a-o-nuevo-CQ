const $ = (selector) => document.querySelector(selector);
const azar = (min, max) => Math.random() * (max - min) + min;
const mostrar = (el) => el.classList.remove("oculto");
const ocultar = (el) => el.classList.add("oculto");

// Coloca los textos de mensajes.js
document.querySelectorAll("[data-msg]").forEach((el) => (el.textContent = MENSAJES[el.dataset.msg]));

/* ---------- Flores de las esquinas ---------- */
const petalosFlor = [0, 72, 144, 216, 288].map((g) => `<ellipse cy="-24" rx="17" ry="24" transform="rotate(${g})"/>`).join("");
const uso = '<svg><use href="#flor"/></svg>';
document.body.insertAdjacentHTML("beforeend",
  `<svg width="0" height="0" class="position-absolute"><symbol id="flor" viewBox="-50 -50 100 100"><g fill="currentColor">${petalosFlor}</g><circle r="12" fill="#ffd36b"/></symbol></svg>
   <div class="ramo arriba">${uso.repeat(3)}</div><div class="ramo abajo">${uso.repeat(3)}</div>`);

/* ---------- Música: MP3 en bucle desde el segundo indicado ---------- */
function crearMusica(numero) {
  const cancion = MENSAJES.canciones[numero];
  const audio = new Audio(cancion.archivo);
  const alInicio = () => (audio.currentTime = cancion.inicio);
  const pausa = document.createElement("button");
  pausa.id = "pausa";
  pausa.className = "btn btn-rosa rounded-circle oculto";
  pausa.textContent = "♪";
  pausa.setAttribute("aria-label", "Pausar o reanudar la música");
  pausa.onclick = () => (audio.paused ? audio.play() : audio.pause());
  document.body.append(pausa);
  audio.preload = "auto";
  audio.addEventListener("loadedmetadata", alInicio);
  audio.addEventListener("ended", () => { alInicio(); audio.play(); });
  // Si falta el MP3, muestra el reproductor de Spotify
  audio.addEventListener("error", () => {
    document.body.insertAdjacentHTML("beforeend",
      `<iframe id="reproductor" height="80" allow="autoplay; encrypted-media" src="https://open.spotify.com/embed/track/${cancion.spotify}"></iframe>`);
  });
  return () => audio.play().then(() => mostrar(pausa));
}
// Intenta sonar al entrar; si el teléfono lo bloquea, suena con el primer toque
function sonarSolo(sonar) {
  sonar().catch(() => {
    const alTocar = () => sonar().catch(() => {});
    ["click", "touchend"].forEach((e) => document.addEventListener(e, alTocar, { once: true }));
  });
}

/* ---------- Pétalos ---------- */
for (let i = 0; i < 18; i++) {
  const petalo = document.createElement("span");
  petalo.style.cssText = `left:${azar(0, 100)}%;width:${azar(10, 18)}px;animation-duration:${azar(7, 14)}s;animation-delay:-${azar(0, 14)}s`;
  $("#petalos").append(petalo);
}

/* ---------- Cielo estrellado ---------- */
const lienzo = $("#cielo");
const ctx = lienzo.getContext("2d");
let fondo = [];

function ajustar() {
  lienzo.width = innerWidth;
  lienzo.height = innerHeight;
  fondo = Array.from({ length: 120 }, () => ({ x: azar(0, innerWidth), y: azar(0, innerHeight), r: azar(0.4, 1.6), f: azar(0, 6) }));
}
function punto(x, y, r) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}
function dibujar(t) {
  ctx.clearRect(0, 0, lienzo.width, lienzo.height);
  fondo.forEach((s) => {
    ctx.fillStyle = `rgba(255,255,255,${0.5 + 0.4 * Math.sin(t / 700 + s.f)})`;
    punto(s.x, s.y, s.r);
  });
  
  requestAnimationFrame(dibujar);
}
addEventListener("resize", ajustar);
ajustar();
requestAnimationFrame(dibujar);

