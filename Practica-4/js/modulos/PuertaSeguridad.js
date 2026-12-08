import { Puerta } from "./Puerta.js";

// Hereda el nombre y el estado de apertura de Puerta.
export class PuertaSeguridad extends Puerta {
  static LONGITUD_CODIGO = 3;
  #codigo;
  #intentos = 0;

  constructor(nombre, codigo) {
    super(nombre);
    if (!PuertaSeguridad.esCodigoValido(codigo)) {
      throw new Error("El código de la puerta debe tener tres cifras.");
    }
    this.#codigo = codigo;
  }

  get intentos() {
    return this.#intentos;
  }

  // Se llama sobre la clase, sin necesidad de crear una instancia.
  static esCodigoValido(codigo) {
    return typeof codigo === "string"
      && codigo.length === PuertaSeguridad.LONGITUD_CODIGO
      && /^\d+$/.test(codigo);
  }

  #coincide(codigo) {
    return codigo === this.#codigo;
  }

  // Sobrescribe abrir: esta puerta exige un código antes de abrirse.
  abrir(codigo) {
    if (this.abierta) return true;
    if (!PuertaSeguridad.esCodigoValido(codigo)) {
      throw new Error("Introduce exactamente tres cifras del 0 al 9.");
    }
    this.#intentos++;
    if (!this.#coincide(codigo)) return false;
    super.abrir();
    return true;
  }

  reiniciar() {
    super.reiniciar();
    this.#intentos = 0;
  }
}
