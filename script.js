// script.js

const container = document.getElementById("container");
const startBtn = document.getElementById("startBtn");
const audio = document.getElementById("audio");

const mensajes = [
    "Tienes unos ojos preciosos 👀", 
    "Muak Muak Muakkkkk",
    "Me gusta estar contigo",
    "Besitoooos?",
    "Guapotaaaaaaa💞",
    "Te quierooooo  muchisimoooooooo🫶🏻",
    "Mi Sally Preciosaaaaaaaaa💙💙💙",
    "Preciosaaaaaaa",
    "Me gustassss🙈🙈🙈",
     "La cancion define lo mucho que tqm ❤️",

];

let intervalId;

function generarEstrellas(num) {
    const starsContainer = document.getElementById("stars");
    for (let i = 0; i < num; i++) {
        const star = document.createElement("div");
        star.classList.add("star");
        const size = Math.random() * 3 + 1; // tamaño de 1px a 4px
        star.style.width = `${size}px`;
        star.style.height = `${size}px`;
        star.style.top = `${Math.random() * 100}vh`;
        star.style.left = `${Math.random() * 100}vw`;
        star.style.animationDuration = `${Math.random() * 3 + 1}s`;
        starsContainer.appendChild(star);
    }
}

function crearElemento() {
    const elemento = document.createElement("div");

    if (Math.random() > 0.5) {
        elemento.classList.add("texto");
        elemento.textContent = mensajes[Math.floor(Math.random() * mensajes.length)];
    } else {
        elemento.classList.add("imagen");
        const img = document.createElement("img");
        img.src = "imagenes/bluey.jpeg"; // asegúrate que la ruta sea correcta
        elemento.appendChild(img);
    }

    elemento.style.left = Math.random() * 100 + "vw";
    elemento.style.animationDuration = (Math.random() * 5 + 5) + "s";

    container.appendChild(elemento);

    setTimeout(() => {
        elemento.remove();
    }, 10000);
}

function iniciarAnimacion() {
    // Generar estrellas solo una vez
    generarEstrellas(150);

    // Crear elementos cada 500 ms
    intervalId = setInterval(crearElemento, 500);

    // Reproducir música en bucle
    audio.play();

    // Ocultar botón de inicio
    startBtn.style.display = "none";
}

startBtn.addEventListener("click", iniciarAnimacion);
