sonarSolo(crearMusica(1));
let actual = 0;

function preguntar() {
  const { texto, opciones, correcta } = MENSAJES.preguntas[actual];
  $("#pregunta").textContent = texto;
  $("#opciones").innerHTML = "";
  opciones.forEach((opcion, i) => {
    const b = document.createElement("button");
    b.className = "btn btn-rosa rounded-pill";
    b.textContent = opcion;
    b.onclick = () => {
      if (i !== correcta) return ($("#info").textContent = "Casi, inténtalo otra vez.");
      $("#info").textContent = "";
      if (++actual < MENSAJES.preguntas.length) return preguntar();
      ocultar($("#candado"));
      mostrar($("#secreto"));
    };
    $("#opciones").append(b);
  });
}
preguntar();
