// Comprobar si se ha completado la primera sala
function comprobarAcceso() {
  if (sessionStorage.getItem("sala1Completada") !== "true") {
    window.location.replace("sala1.html");
    return false;
  }

  return true;
}

comprobarAcceso();

window.addEventListener("pageshow", comprobarAcceso);

const tarjetas = new Map([
  ["Cajón", { simbolo: "estrella", posicion: 3, cifra: "6" }],
  ["Estantería", { simbolo: "nube", posicion: 1, cifra: "9" }],
  ["Cuadro", { simbolo: "sol", posicion: 2, cifra: "2" }],
  ["Escritorio", { simbolo: "luna", posicion: 1, cifra: "8" }],
  ["Archivador", { simbolo: "rayo", posicion: 2, cifra: "4" }]
]);

const simbolosNecesarios = ["sol", "luna", "estrella"];

const descubiertos = new Set();

let abierta = false;
let numeroIntentos = 0;

const lugares = document.getElementById("lugares");
const listaPistas = document.getElementById("pistas");
const total = document.getElementById("total");
const aviso = document.getElementById("aviso");
const formulario = document.getElementById("formulario");
const entrada = document.getElementById("codigo");
const botonAbrir = document.getElementById("abrir");
const estado = document.getElementById("estado");
const intentos = document.getElementById("intentos");
const mensaje = document.getElementById("mensaje");
const siguiente = document.getElementById("siguiente");
const reiniciar = document.getElementById("reiniciar");

// Mostrar las tarjetas encontradas
function mostrarPistas() {
  listaPistas.replaceChildren();

  total.textContent = descubiertos.size;

  if (descubiertos.size === 0) {
    const elemento = document.createElement("li");

    elemento.textContent = "Todavía no has encontrado ninguna tarjeta.";

    listaPistas.appendChild(elemento);
    return;
  }

  const encontradas = [...descubiertos].map(lugar => tarjetas.get(lugar));

  encontradas.forEach(tarjeta => {
    const { simbolo, posicion, cifra } = tarjeta;

    const elemento = document.createElement("li");

    elemento.textContent = `${simbolo}: posición ${posicion}, cifra ${cifra}`;

    listaPistas.appendChild(elemento);
  });
}

// Buscar una tarjeta
function buscarTarjeta(lugar, boton) {
  if (descubiertos.has(lugar)) {
    aviso.textContent = "Ya has registrado este lugar.";
    return;
  }

  descubiertos.add(lugar);

  boton.textContent = `${lugar} ✓`;

  aviso.textContent = `Has encontrado una tarjeta en: ${lugar}.`;

  mostrarPistas();
}

// Crear los botones
function crearBotones() {
  lugares.replaceChildren();

  const escondites = Array.from(tarjetas.keys());

  escondites.forEach(lugar => {
    const boton = document.createElement("button");

    boton.type = "button";
    boton.textContent = lugar;

    boton.addEventListener("click", function () {
      buscarTarjeta(lugar, boton);
    });

    lugares.appendChild(boton);
  });
}

// Obtener las tarjetas necesarias
function obtenerTarjetasValidas() {
  return [...descubiertos]
    .map(lugar => tarjetas.get(lugar))
    .filter(tarjeta => simbolosNecesarios.includes(tarjeta.simbolo));
}

// Calcular el codigo
function calcularCodigo(pistasValidas) {
  return [...pistasValidas]
    .sort((primera, segunda) => primera.posicion - segunda.posicion)
    .map(tarjeta => tarjeta.cifra)
    .join("");
}

// Sistema de pistas progresivas
function obtenerPista(intentos) {
  const pistas = [
    "Recuerda que no todas las tarjetas son necesarias.",
    "Los símbolos correctos son el sol, la luna y la estrella.",
    "Ordena las tarjetas según su posición, no según su cifra.",
    "La primera cifra del código es el 8."
  ];

  if (intentos >= pistas.length) {
    return pistas[pistas.length - 1];
  }

  return pistas[intentos - 1];
}

// Comprobar el codigo
formulario.addEventListener("submit", function (evento) {
  evento.preventDefault();

  if (!comprobarAcceso() || abierta) return;

  const codigo = entrada.value.trim();

  if (!/^\d{3}$/.test(codigo)) {
    mensaje.textContent = "Introduce exactamente tres cifras del 0 al 9.";
    mensaje.dataset.tipo = "error";

    entrada.setAttribute("aria-invalid", "true");
    entrada.focus();

    return;
  }

  entrada.removeAttribute("aria-invalid");

  const pistasValidas = obtenerTarjetasValidas();

  if (pistasValidas.length !== simbolosNecesarios.length) {
    mensaje.textContent = "Antes de abrir, encuentra las tarjetas de sol, luna y estrella.";
    mensaje.dataset.tipo = "error";

    return;
  }

  numeroIntentos++;
  intentos.textContent = numeroIntentos;

  if (codigo === calcularCodigo(pistasValidas)) {
    abierta = true;

    // Guardar el progreso de la segunda sala
    sessionStorage.setItem("sala2Completada", "true");

    estado.textContent = "Estado: abierta";
    mensaje.textContent = "¡Código correcto! La puerta de la tercera sala está abierta.";
    mensaje.dataset.tipo = "exito";

    entrada.disabled = true;
    botonAbrir.disabled = true;

    siguiente.hidden = false;
    siguiente.focus();

  } else {
    const pista = obtenerPista(numeroIntentos);

    mensaje.textContent = "Código incorrecto. Pista: " + pista;
    mensaje.dataset.tipo = "error";

    entrada.select();
  }
});

// Reiniciar la sala
reiniciar.addEventListener("click", function () {
  descubiertos.clear();

  abierta = false;
  numeroIntentos = 0;

  formulario.reset();

  entrada.disabled = false;
  entrada.removeAttribute("aria-invalid");
  botonAbrir.disabled = false;

  estado.textContent = "Estado: cerrada";
  intentos.textContent = "0";

  mensaje.textContent = "";

  delete mensaje.dataset.tipo;

  aviso.textContent = "Sala reiniciada. Busca otra vez las tarjetas.";

  siguiente.hidden = true;

  crearBotones();
  mostrarPistas();

  lugares.querySelector("button").focus();
});

crearBotones();
mostrarPistas();