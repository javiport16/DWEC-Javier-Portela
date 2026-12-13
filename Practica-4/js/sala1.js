const cajaInicial = {
  nombre: "Caja fuerte del despacho",
  abierta: false,
  intentos: 0,
  cerradura: {
    codigo: "472",
    longitud: 3
  },
  contenido: {
    nombre: "Llave de la segunda sala",
    recogido: false
  },
  comprobarCodigo: function (codigo) {
    return codigo === this.cerradura.codigo;
  }
};

function crearCaja() {
  const copia = Object.assign({}, cajaInicial);

  copia.cerradura = Object.assign({}, cajaInicial.cerradura);
  copia.contenido = Object.assign({}, cajaInicial.contenido);

  return copia;
}

// Numero maximo de intentos
const MAX_INTENTOS = 3;

let caja = crearCaja();

const formulario = document.getElementById("formulario");
const entrada = document.getElementById("codigo");
const botonAbrir = document.getElementById("abrir");
const estado = document.getElementById("estado");
const intentos = document.getElementById("intentos");
const mensaje = document.getElementById("mensaje");
const siguiente = document.getElementById("siguiente");
const reiniciar = document.getElementById("reiniciar");

formulario.addEventListener("submit", function (evento) {
  evento.preventDefault();

  // Evitar nuevos intentos si esta abierta o bloqueada
  if (caja.abierta || caja.intentos >= MAX_INTENTOS) return;

  try {
    const codigo = entrada.value.trim();

    // Comprobar que el codigo tiene tres cifras
    if (codigo.length !== caja.cerradura.longitud || !/^\d+$/.test(codigo)) {
      throw new Error("Introduce exactamente tres cifras del 0 al 9.");
    }

    entrada.removeAttribute("aria-invalid");

    caja.intentos++;
    intentos.textContent = caja.intentos;

    if (caja.comprobarCodigo(codigo)) {
      caja.abierta = true;
      caja.contenido.recogido = true;

      estado.textContent = "Estado: abierta";
      mensaje.textContent = "¡Has encontrado la llave! Ya puedes pasar a la segunda sala.";
      mensaje.dataset.tipo = "exito";

      entrada.disabled = true;
      botonAbrir.disabled = true;

      siguiente.hidden = false;
      siguiente.focus();

    } else {
      // Calcular los intentos restantes
      const restantes = MAX_INTENTOS - caja.intentos;

      mensaje.dataset.tipo = "error";

      if (restantes === 0) {
        estado.textContent = "Estado: bloqueada";
        mensaje.textContent = "Has agotado los intentos. Reinicia la sala para volver a jugar.";

        entrada.disabled = true;
        botonAbrir.disabled = true;

        reiniciar.focus();

      } else {
        mensaje.textContent = "Código incorrecto. Intentos restantes: " + restantes;
        entrada.select();
      }
    }

  } catch (error) {
    mensaje.textContent = error.message;
    mensaje.dataset.tipo = "error";

    entrada.setAttribute("aria-invalid", "true");
    entrada.focus();
  }
});

// Reiniciar la sala
reiniciar.addEventListener("click", function () {
  caja = crearCaja();

  formulario.reset();

  entrada.disabled = false;
  entrada.removeAttribute("aria-invalid");
  botonAbrir.disabled = false;

  estado.textContent = "Estado: cerrada";
  intentos.textContent = "0";

  mensaje.textContent = "Sala reiniciada. Puedes volver a intentarlo.";

  delete mensaje.dataset.tipo;

  siguiente.hidden = true;
  entrada.focus();
});