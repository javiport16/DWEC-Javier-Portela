import { PuertaSeguridad } from "./modulos/PuertaSeguridad.js";

const puerta = new PuertaSeguridad("Puerta de salida", "538");
const formulario = document.getElementById("formulario");
const entrada = document.getElementById("codigo");
const abrir = document.getElementById("abrir");
const estado = document.getElementById("estado");
const intentos = document.getElementById("intentos");
const mensaje = document.getElementById("mensaje");
const victoria = document.getElementById("victoria");
const reiniciar = document.getElementById("reiniciar");

entrada.maxLength = PuertaSeguridad.LONGITUD_CODIGO;

formulario.addEventListener("submit", function (evento) {
  evento.preventDefault();
  if (puerta.abierta) return;
  entrada.removeAttribute("aria-invalid");

  try {
    const correcta = puerta.abrir(entrada.value.trim());
    intentos.textContent = puerta.intentos;
    if (correcta) {
      estado.textContent = `${puerta.nombre}: abierta`;
      mensaje.textContent = "¡Código correcto! Has desbloqueado la salida.";
      mensaje.dataset.tipo = "exito";
      entrada.disabled = true;
      abrir.disabled = true;
      victoria.hidden = false;
      victoria.focus();
    } else {
      mensaje.textContent = "Código incorrecto. Revisa las figuras y el orden de las pistas.";
      mensaje.dataset.tipo = "error";
      entrada.select();
    }
  } catch (error) {
    mensaje.textContent = error.message;
    mensaje.dataset.tipo = "error";
    entrada.setAttribute("aria-invalid", "true");
    entrada.focus();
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
  mensaje.textContent = "Sala reiniciada. Puedes volver a intentarlo.";
  delete mensaje.dataset.tipo;
  victoria.hidden = true;
  entrada.focus();
});
