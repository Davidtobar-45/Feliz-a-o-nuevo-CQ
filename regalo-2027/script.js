const sonar = crearMusica(0);
sonarSolo(sonar);

function irA(id) {
  $(".activa").classList.remove("activa");
  $("#" + id).classList.add("activa");
  window.scrollTo(0, 0);
}
document.querySelectorAll("[data-ir]").forEach((b) => (b.onclick = () => irA(b.dataset.ir)));

/* ---------- 1. Carta ---------- */
$("#abrir").onclick = () => {
  sonar().catch(() => {});
  $("#sobre").classList.add("abierto");
  ocultar($("#abrir"));
  setTimeout(() => {
    ocultar($("#sobre"));
    mostrar($("#papel"));
  }, 2200);
};

/* ---------- 2. Deseo ---------- */
$("#estrella").onclick = () => {
  ocultar($("#estrella"));
  mostrar($("#formulario"));
  $("#guia").textContent = "Escribe tu deseo";
  $("#texto").focus();
};
$("#enviar").onclick = () => {
  if (!$("#texto").value.trim()) return $("#texto").focus();
  ocultar($("#formulario"));
  mostrar($("#confirmacion"));
};
$("#irSecreto").onclick = () => {
  $("#aviso").showModal();
};
