// AQUÍ VAN TUS TEXTOS. Cambia solo lo que está entre comillas.
// Entre comillas invertidas ` ` puedes escribir varias líneas.
const MENSAJES = {
  nombre: "[Nombre de la persona]",

  // 1. La carta
  carta: `[Aquí va tu carta]`,
  firma: "[Tu nombre]",

  // 2. Aviso que aparece después del deseo
  aviso: "¿Quieres ir al mensaje secreto de [tu nombre]?",

  // 3. Mensaje secreto y sus 2 preguntas (correcta: 0 = primera, 1 = segunda, 2 = tercera)
  preguntas: [
    { texto: "[Pregunta 1]", opciones: ["Opción A", "Opción B (correcta)", "Opción C"], correcta: 1 },
    { texto: "[Pregunta 2]", opciones: ["Opción A (correcta)", "Opción B", "Opción C"], correcta: 0 }
  ],
  secreto: `[Tu mensaje secreto]`,

  // 4. Fuegos artificiales
  final: "¡Feliz 2027!",
  gif: "mi.gif",   // pon tu gif en esta carpeta con este nombre

  // Canciones: inicio en segundos
  canciones: [
    { archivo: "cancion1.mp3", inicio: 34,  spotify: "1eyrmeiDpdTkOmA839nPVQ" }, // Shed a Light, 0:34
    { archivo: "cancion2.mp3", inicio: 78, spotify: "4cBm8rv2B5BJWU2pDaHVbF" }, // Multo, 1:18
    { archivo: "cancion3.mp3", inicio: 74, spotify: "41wtwzCZkXwpnakmwJ239F" }  // Si Veo a Tu Mamá, 1:14
  ]
};
