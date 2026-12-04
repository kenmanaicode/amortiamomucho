
const canvas = document.getElementById("corazon");
const ctx = canvas.getContext("2d");

const frases = [
  "TE AMO",
  "MI AMOR",
  "ERES MI TODO",
  "MI PERSONA FAVORITA",
  "CONTIGO",
  "PARA SIEMPRE",
  "MI VIDA",
  "TE ELIJO",
  "MI FELICIDAD",
  "MI NIÑO",
  "ERES ESPECIAL",
  "MI CORAZÓN"
];

const boton = document.getElementById("boton");
const carta = document.getElementById("carta");

// Abrir y cerrar la carta
boton.addEventListener("click", () => {
  carta.classList.toggle("oculto");

  boton.textContent = carta.classList.contains("oculto")
    ? "Abre tu sorpresa 💌"
    : "Cerrar sorpresa ❤️";
});

// Configuración del corazón
canvas.width = 650;
canvas.height = 570;

let puntos = [];
let intensidad = 0;
let giro = 0;

// Crear la forma del corazón
function crearCorazon() {

  for (let y = -1.2; y <= 1.2; y += 0.025) {

    for (let x = -1.2; x <= 1.2; x += 0.025) {

      const formula =
        Math.pow(x*x + y*y - 1, 3) -
        x*x*y*y*y;

      if (formula <= 0) {

        puntos.push({
          x: 325 + x * 245,
          y: 285 - y * 230,
          frase: frases[
            Math.floor(Math.random() * frases.length)
          ],
          fase: Math.random() * 6
        });

      }
    }
  }
}

// Detectar cada toque o clic
canvas.addEventListener("pointerdown", () => {
  intensidad = 1;
});

// Animación del corazón
function animar(tiempo) {

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Rotación continua
  giro += 0.008;

  const rotacion = Math.cos(giro);
  const profundidad = Math.sin(giro);

  // Efecto de latido al tocar
  const latido =
    1 + Math.sin(tiempo / 180) * intensidad * 0.12;

  puntos.forEach((p, i) => {

    // Posición original
    const dx = (p.x - 325) * latido;
    const dy = (p.y - 285) * latido;

    // Simulación de profundidad 3D
    const z = -dx * profundidad;

    const perspectiva = 700 / (700 + z);

    // Coordenadas de rotación
    const x =
      325 + dx * rotacion * perspectiva;

    const y =
      285 + dy * perspectiva;

    // Brillo de las frases
    ctx.globalAlpha =
      0.7 + Math.sin(tiempo / 500 + p.fase) * 0.3;

    ctx.fillStyle = i % 3 === 0
      ? "#ff758c"
      : "#ff244f";

    ctx.font = "bold 10px Arial";
    ctx.textAlign = "center";

    ctx.fillText(p.frase, x, y);

  });

  // Recuperación del latido
  intensidad *= 0.94;

  if (intensidad < 0.01) {
    intensidad = 0;
  }

  ctx.globalAlpha = 1;

  requestAnimationFrame(animar);
}

// Iniciar animaciones
crearCorazon();
animar(0);
