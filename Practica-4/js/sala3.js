import { PuertaSeguridad } from "./modulos/PuertaSeguridad.js";
import {
  permitirEntrada, completarSala, registrarIntento, mostrarResumen
} from "./modulos/partida.js";

if (permitirEntrada(3)) {
  iniciarSala();
}

window.addEventListener("pageshow", function () {
  permitirEntrada(3);
});

function iniciarSala() {
  // La página controla el formulario. La instancia controla la cerradura.
  const puerta = new PuertaSeguridad("Puerta de salida", "538");

  const formulario = document.getElementById("formulario");
  const entrada = document.getElementById("codigo");
  const abrir = document.getElementById("abrir");
  const estado = document.getElementById("estado");
  const intentos = document.getElementById("intentos");
  const mensaje = document.getElementById("mensaje");
  const victoria = document.getElementById("victoria");
  const reiniciar = document.getElementById("reiniciar");
  const estadisticas = document.getElementById("estadisticas");
  const totalIntentos = document.getElementById("totalIntentos");

  entrada.maxLength = PuertaSeguridad.LONGITUD_CODIGO;

  formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();
    if (!permitirEntrada(3) || puerta.abierta) return;

    entrada.removeAttribute("aria-invalid");

    let correcta;
    try {
      // abrir puede devolver true, devolver false o lanzar una excepción.
      correcta = puerta.abrir(entrada.value.trim());
    } catch (error) {
      mensaje.textContent = error.message;
      mensaje.dataset.tipo = "error";
      entrada.setAttribute("aria-invalid", "true");
      entrada.focus();
      return;
    }

    // Tanto true como false indican que se probó un código válido.
    // Un error de formato ya salió por el return del catch.
    registrarIntento(3);
    intentos.textContent = puerta.intentos;

    if (correcta) {
      completarSala(3);
      estado.textContent = `${puerta.nombre}: abierta`;
      mensaje.textContent = "¡Código correcto! Has desbloqueado la salida.";
      mensaje.dataset.tipo = "exito";
      entrada.disabled = true;
      abrir.disabled = true;

      // El intento ganador ya está guardado cuando calculamos el resumen.
      mostrarResumen(estadisticas, totalIntentos);
      victoria.hidden = false;
      victoria.focus();
    } else {
      mensaje.textContent = "Código incorrecto. Revisa las figuras y su orden.";
      mensaje.dataset.tipo = "error";
      entrada.select();
    }
  });

  reiniciar.addEventListener("click", function () {
    puerta.reiniciar();
    formulario.reset();

    entrada.disabled = false;
    abrir.disabled = false;
    entrada.removeAttribute("aria-invalid");
    estado.textContent = `${puerta.nombre}: cerrada`;
    intentos.textContent = puerta.intentos;
    mensaje.textContent = "Sala reiniciada.";
    delete mensaje.dataset.tipo;
    victoria.hidden = true;
    entrada.focus();
  });
}