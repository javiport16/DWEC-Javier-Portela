import { completarSala, registrarIntento } from "./modulos/partida.js";

// La plantilla reúne los requisitos de la sala 1:
// propiedades simples, objetos anidados y una propiedad con una función.
const cajaInicial = {
  nombre: "Caja fuerte del despacho",
  abierta: false,
  intentos: 0,
  cerradura: { codigo: "472", longitud: 3 },
  contenido: { nombre: "Llave de la segunda sala", recogido: false },

  comprobarCodigo: function (codigo) {
    // En caja.comprobarCodigo(...), this representa esa caja.
    return codigo === this.cerradura.codigo;
  }
};

function crearCaja() {
  const copia = Object.assign({}, cajaInicial);

  // Object.assign hace una copia superficial. Copiamos también estos
  // dos objetos para que al recoger la llave no cambie la plantilla.
  copia.cerradura = Object.assign({}, cajaInicial.cerradura);
  copia.contenido = Object.assign({}, cajaInicial.contenido);

  return copia;
}

const MAX_INTENTOS = 3;
let caja = crearCaja();

const formulario = document.getElementById("formulario");
const entrada = document.getElementById("codigo");
const abrir = document.getElementById("abrir");
const estado = document.getElementById("estado");
const intentos = document.getElementById("intentos");
const mensaje = document.getElementById("mensaje");
const siguiente = document.getElementById("siguiente");
const reiniciar = document.getElementById("reiniciar");

formulario.addEventListener("submit", function (evento) {
  // Evita que el formulario recargue la página al pulsar el botón o Intro.
  evento.preventDefault();

  if (caja.abierta || caja.intentos >= MAX_INTENTOS) return;

  try {
    const codigo = entrada.value.trim();

    // ^ y $ delimitan el texto. \d+ exige uno o más dígitos.
    // Si falla el formato, throw salta al catch antes de contar el intento.
    if (codigo.length !== caja.cerradura.longitud || !/^\d+$/.test(codigo)) {
      throw new Error("Introduce exactamente tres cifras del 0 al 9.");
    }
  } catch (error) {
    mensaje.textContent = error.message;
    mensaje.dataset.tipo = "error";
    entrada.setAttribute("aria-invalid", "true");
    entrada.focus();
    return;
  }

  const codigo = entrada.value.trim();
  entrada.removeAttribute("aria-invalid");

  caja.intentos++;         // Intentos de esta caja desde su último reinicio.
  registrarIntento(1);     // Intentos acumulados en la partida.
  intentos.textContent = caja.intentos;

  if (caja.comprobarCodigo(codigo)) {
    caja.abierta = true;
    caja.contenido.recogido = true;
    completarSala(1);

    estado.textContent = "Estado: abierta";
    mensaje.textContent = "¡Has encontrado la llave!";
    mensaje.dataset.tipo = "exito";
    entrada.disabled = true;
    abrir.disabled = true;
    siguiente.hidden = false;
    siguiente.focus();
    return;
  }

  // Solo llegamos aquí si el código era válido pero incorrecto.
  // Así el jugador también puede acertar en el tercer intento.
  const restantes = MAX_INTENTOS - caja.intentos;
  mensaje.dataset.tipo = "error";

  if (restantes === 0) {
    estado.textContent = "Estado: bloqueada";
    mensaje.textContent = "Has agotado los intentos. Reinicia la sala.";
    entrada.disabled = true;
    abrir.disabled = true;
    reiniciar.focus();
  } else {
    mensaje.textContent = `Código incorrecto. Intentos restantes: ${restantes}`;
    entrada.select();
  }
});

reiniciar.addEventListener("click", function () {
  caja = crearCaja();
  formulario.reset();

  entrada.disabled = false;
  abrir.disabled = false;
  entrada.removeAttribute("aria-invalid");
  estado.textContent = "Estado: cerrada";
  intentos.textContent = "0";
  mensaje.textContent = "Sala reiniciada. Tienes tres intentos.";
  delete mensaje.dataset.tipo;
  siguiente.hidden = true;
  entrada.focus();
});