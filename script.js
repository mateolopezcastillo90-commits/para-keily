// ---------- Corazones flotando de fondo ----------
const fondo = document.getElementById("fondo");
const simbolos = ["❤", "♥", "💗", "💕"];

function crearCorazonFondo() {
  const c = document.createElement("span");
  c.className = "bg-corazon";
  c.textContent = simbolos[Math.floor(Math.random() * simbolos.length)];
  c.style.left = Math.random() * 100 + "vw";
  c.style.fontSize = 14 + Math.random() * 30 + "px";
  c.style.animationDuration = 9 + Math.random() * 9 + "s";
  fondo.appendChild(c);
  setTimeout(() => c.remove(), 19000);
}

// Algunos al inicio para que no se vea vacío, y luego uno cada rato
for (let i = 0; i < 10; i++) {
  setTimeout(crearCorazonFondo, i * 400);
}
setInterval(crearCorazonFondo, 900);

// ---------- Aparición de secciones al hacer scroll ----------
const observador = new IntersectionObserver((entradas) => {
  entradas.forEach((e) => {
    if (e.isIntersecting) {
      e.target.classList.add("visible");
      // Llenar las barras de "cuánto te quiero"
      e.target.querySelectorAll(".relleno").forEach((r) => {
        r.style.width = r.dataset.ancho + "%";
      });
      observador.unobserve(e.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll(".reveal").forEach((el) => observador.observe(el));

// ---------- Lluvia de corazones ----------
function lluviaDeCorazones(cantidad) {
  for (let i = 0; i < cantidad; i++) {
    const c = document.createElement("span");
    c.className = "corazon";
    c.textContent = simbolos[Math.floor(Math.random() * simbolos.length)];
    c.style.left = Math.random() * 100 + "vw";
    c.style.animationDelay = Math.random() * 1.5 + "s";
    document.body.appendChild(c);
    setTimeout(() => c.remove(), 6000);
  }
}

// ---------- Corazón interactivo ----------
// Escribe aquí las frases que quieras que aparezcan.
const frases = [
  "Te amo, Keily 💖",
  "Eres lo mejor que me ha pasado.",
  "Contigo todo es más bonito.",
  "Gracias por existir en mi vida.",
  "Tu sonrisa es mi lugar favorito.",
  "Me haces muy feliz.",
  "Eres mi persona favorita en el mundo.",
  "Te quiero más de lo que imaginas.",
  "Pienso en ti todos los días.",
  "Contigo quiero muchos más recuerdos.",
];

let veces = 0;
const spanVeces = document.getElementById("veces");
const frase = document.getElementById("frase");

document.getElementById("gran-corazon").addEventListener("click", () => {
  veces++;
  spanVeces.textContent = veces;
  frase.textContent = frases[(veces - 1) % frases.length];
  lluviaDeCorazones(6);
});

// ---------- Sorpresa final ----------
const sorpresas = [
  "Keily, gracias por ser tan especial para mí 💕",
  "Eres mi sueño hecho realidad.",
  "Te amo hoy, mañana y siempre ❤",
  "No hay lugar en el mundo donde prefiera estar que a tu lado.",
  "Eres lo más bonito que me ha pasado.",
];

document.getElementById("sorpresa").addEventListener("click", () => {
  const texto = sorpresas[Math.floor(Math.random() * sorpresas.length)];
  document.getElementById("mensaje").textContent = texto;
  lluviaDeCorazones(30);
});
