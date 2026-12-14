import {
  permitirEntrada, completarSala, registrarIntento
} from "./modulos/partida.js";

// Si falta la primera sala, permitirEntrada redirige al jugador.
// Solo conectamos los botones cuando se permite jugar.
if (permitirEntrada(2)) {
  iniciarSala();
}

window.addEventListener("pageshow", function () {
  permitirEntrada(2);
});

function iniciarSala() {
  // Map relaciona cada escondite (clave) con una tarjeta (valor).
  const tarjetas = new Map([
    ["Cajón",       { simbolo: "estrella", posicion: 3, cifra: "6" }],
    ["Estantería",  { simbolo: "nube",     posicion: 1, cifra: "9" }],
    ["Cuadro",      { simbolo: "sol",      posicion: 2, cifra: "2" }],
    ["Escritorio",  { simbolo: "luna",     posicion: 1, cifra: "8" }],
    ["Archivador",  { simbolo: "rayo",     posicion: 2, cifra: "4" }]
  ]);

  const simbolosNecesarios = ["sol", "luna", "estrella"];

  // Set guarda cada escondite encontrado una sola vez.
  const descubiertos = new Set();

  const ayudas = [
    "No todas las tarjetas son necesarias.",
    "Quédate con el sol, la luna y la estrella.",
    "Usa la posición para ordenar las tarjetas.",
    "La primera cifra del código es el 8."
  ];

  let abierta = false;
  let numeroIntentos = 0;

  const lugares = document.getElementById("lugares");
  const lista = document.getElementById("pistas");
  const total = document.getElementById("total");
  const aviso = document.getElementById("aviso");
  const formulario = document.getElementById("formulario");
  const entrada = document.getElementById("codigo");
  const abrir = document.getElementById("abrir");
  const estado = document.getElementById("estado");
  const intentos = document.getElementById("intentos");
  const mensaje = document.getElementById("mensaje");
  const siguiente = document.getElementById("siguiente");
  const reiniciar = document.getElementById("reiniciar");

  function tarjetasEncontradas() {
    // Spread convierte el Set en array. map sustituye cada nombre
    // de escondite por el objeto que le corresponde en el Map.
    return [...descubiertos].map(lugar => tarjetas.get(lugar));
  }

  function mostrarPistas() {
    lista.replaceChildren();
    total.textContent = descubiertos.size;

    if (descubiertos.size === 0) {
      const elemento = document.createElement("li");
      elemento.textContent = "Todavía no has encontrado ninguna tarjeta.";
      lista.appendChild(elemento);
      return;
    }

    tarjetasEncontradas().forEach(function (tarjeta) {
      // Desestructuración: extrae las tres propiedades en variables.
      const { simbolo, posicion, cifra } = tarjeta;
      const elemento = document.createElement("li");
      elemento.textContent = `${simbolo}: posición ${posicion}, cifra ${cifra}`;
      lista.appendChild(elemento);
    });
  }

  function crearBotones() {
    lugares.replaceChildren();

    // keys() da las claves del Map. Array.from crea un array con ellas.
    const escondites = Array.from(tarjetas.keys());

    escondites.forEach(function (lugar) {
      const boton = document.createElement("button");
      boton.type = "button";
      boton.textContent = lugar;

      // Cada función de clic recuerda el lugar del botón que la creó.
      boton.addEventListener("click", function () {
        if (descubiertos.has(lugar)) {
          aviso.textContent = "Ya has registrado este lugar.";
          return;
        }

        descubiertos.add(lugar);
        boton.textContent = `${lugar} ✓`;
        aviso.textContent = `Has encontrado una tarjeta en: ${lugar}.`;
        mostrarPistas();
      });

      lugares.appendChild(boton);
    });
  }

  function obtenerTarjetasValidas() {
    // filter conserva solo las tarjetas cuyo símbolo aparece en el array.
    return tarjetasEncontradas().filter(function (tarjeta) {
      return simbolosNecesarios.includes(tarjeta.simbolo);
    });
  }

  function calcularCodigo(validas) {
    // sort modifica su array. Con spread ordenamos una copia.
    // map extrae las cifras y join las une en una cadena: "826".
    return [...validas]
      .sort((primera, segunda) => primera.posicion - segunda.posicion)
      .map(tarjeta => tarjeta.cifra)
      .join("");
  }

  function obtenerPista(intentosRealizados) {
    // En el primer fallo usamos el índice 0. Cuando se acaban
    // las ayudas, Math.min mantiene el índice en la última.
    const indice = Math.min(intentosRealizados - 1, ayudas.length - 1);
    return ayudas[indice];
  }

  formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();
    if (!permitirEntrada(2) || abierta) return;

    const codigo = entrada.value.trim();

    if (!/^\d{3}$/.test(codigo)) {
      mensaje.textContent = "Introduce exactamente tres cifras.";
      mensaje.dataset.tipo = "error";
      entrada.setAttribute("aria-invalid", "true");
      entrada.focus();
      return;
    }

    entrada.removeAttribute("aria-invalid");
    const validas = obtenerTarjetasValidas();

    if (validas.length !== simbolosNecesarios.length) {
      mensaje.textContent = "Busca primero las tarjetas del sol, la luna y la estrella.";
      mensaje.dataset.tipo = "error";
      return;
    }

    // Solo se cuenta cuando ya se cumplen el formato y la búsqueda.
    numeroIntentos++;
    registrarIntento(2);
    intentos.textContent = numeroIntentos;

    if (codigo === calcularCodigo(validas)) {
      abierta = true;
      completarSala(2);
      estado.textContent = "Estado: abierta";
      mensaje.textContent = "¡Código correcto! Ya puedes pasar a la sala 3.";
      mensaje.dataset.tipo = "exito";
      entrada.disabled = true;
      abrir.disabled = true;
      siguiente.hidden = false;
      siguiente.focus();
    } else {
      mensaje.textContent = "Código incorrecto. Pista: " + obtenerPista(numeroIntentos);
      mensaje.dataset.tipo = "error";
      entrada.select();
    }
  });

  reiniciar.addEventListener("click", function () {
    // clear vacía el Set. La siguiente búsqueda vuelve a empezar desde cero.
    descubiertos.clear();
    abierta = false;
    numeroIntentos = 0;

    formulario.reset();
    entrada.disabled = false;
    abrir.disabled = false;
    entrada.removeAttribute("aria-invalid");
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
}