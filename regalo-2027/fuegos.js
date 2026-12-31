sonarSolo(crearMusica(2));

$("#gif").onerror = () => ocultar($("#gif"));
$("#gif").src = MENSAJES.gif;

const lienzoF = $("#fuegos"), g = lienzoF.getContext("2d");
const COLORES = ["#ff8fb1", "#ffd36b", "#4da3ff", "#d9a7ff", "#ffffff"];
const color = () => COLORES[Math.floor(azar(0, COLORES.length))];
let cohetes = [], particulas = [];

function medir() {
  const d = devicePixelRatio || 1;
  lienzoF.width = innerWidth * d;
  lienzoF.height = innerHeight * d;
  g.setTransform(d, 0, 0, d, 0, 0);
}
addEventListener("resize", medir);
medir();

$("#lanzar").onclick = () =>
  cohetes.push({ x: innerWidth * azar(0.2, 0.8), y: innerHeight, meta: innerHeight * azar(0.15, 0.4), color: color() });

function circulo(x, y, r, relleno) {
  g.fillStyle = relleno;
  g.beginPath();
  g.arc(x, y, r, 0, Math.PI * 2);
  g.fill();
}
function explotar(c) {
  for (let i = 0; i < 70; i++) {
    const a = azar(0, Math.PI * 2), v = azar(1, 6);
    // r > 0 es una flor; r = 0 es una chispa
    particulas.push({ x: c.x, y: c.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, vida: 1, color: i % 3 ? c.color : color(), r: i < 28 ? azar(7, 12) : 0, giro: azar(0, 6) });
  }
}
function flor(p) {
  g.save();
  g.translate(p.x, p.y);
  g.rotate(p.giro);
  g.fillStyle = p.color;
  for (let i = 0; i < 5; i++) {
    g.rotate((Math.PI * 2) / 5);
    g.beginPath();
    g.ellipse(0, -p.r * 0.6, p.r * 0.42, p.r * 0.6, 0, 0, Math.PI * 2);
    g.fill();
  }
  circulo(0, 0, p.r * 0.3, "#ffd36b");
  g.restore();
}
function animar() {
  g.clearRect(0, 0, innerWidth, innerHeight);
  g.globalAlpha = 1;
  cohetes = cohetes.filter((c) => {
    c.y -= 9;
    circulo(c.x, c.y, 3, c.color);
    if (c.y > c.meta) return true;
    explotar(c);
    return false;
  });
  particulas = particulas.filter((p) => {
    p.x += p.vx;
    p.y += p.vy;
    p.vx *= 0.96;
    p.vy = p.vy * 0.96 + 0.07;
    p.giro += 0.04;
    p.vida -= p.r ? 0.007 : 0.018;
    if (p.vida <= 0) return false;
    g.globalAlpha = Math.min(1, p.vida * 2);
    p.r ? flor(p) : circulo(p.x, p.y, 2, p.color);
    return true;
  });
  requestAnimationFrame(animar);
}
animar();
