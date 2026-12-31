// AQUÍ VAN TUS TEXTOS. Cambia solo lo que está entre comillas.
// Entre comillas invertidas ` ` puedes escribir varias líneas.
const MENSAJES = {
  nombre: "CQUENAYA⭐",

  // 1. La carta
  carta: `[Aquí va tu carta]`,
  firma: "David Tobar",

  // 2. Aviso que aparece después del deseo
  aviso: "¿Quieres ir al mensaje secreto de David?",

  // 3. Mensaje secreto y sus 2 preguntas (correcta: 0 = primera, 1 = segunda, 2 = tercera)
  preguntas: [
    { texto: "Cual es el color fav de David?", opciones: ["Negro", "Azul", "Rojo"], correcta: 1 },
    { texto: "Que se celebra hoy?", opciones: ["Año Nuevo", "Dia de los Inocentes", "Las vacaciones"], correcta: 0 }
  ],
  secreto: `[Tu mensaje secreto]`,

  // 4. Fuegos artificiales
  final: "Feliz año 2027 Cquenaya⭐❤️",
  
  gif: "../mi.gif/mi.gif",   // pon tu gif en esta carpeta con este nombre

  // Canciones: inicio en segundos
  canciones: [
    { archivo: "../canciones-mp3/cancion1.mp3", inicio: 34,  spotify: "1eyrmeiDpdTkOmA839nPVQ" }, // Shed a Light, 0:34
    { archivo: "../canciones-mp3/cancion2.mp3", inicio: 78, spotify: "4cBm8rv2B5BJWU2pDaHVbF" }, // Multo, 1:18
    { archivo: "../canciones-mp3/cancion3.mp3", inicio: 74, spotify: "41wtwzCZkXwpnakmwJ239F" }  // Si Veo a Tu Mamá, 1:14
  ]
};
