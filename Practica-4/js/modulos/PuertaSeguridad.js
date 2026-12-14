import { Puerta } from "./Puerta.js";

// extends establece la herencia. Esta puerta tiene el comportamiento
// de Puerta y añade una cerradura con código y un contador.
export class PuertaSeguridad extends Puerta {
  // static pertenece a la clase. Se consulta como
  // PuertaSeguridad.LONGITUD_CODIGO, incluso sin crear una puerta.
  static LONGITUD_CODIGO = 3;

  // Cada instancia tiene su propio código y sus propios intentos.
  #codigo;
  #intentos = 0;

  constructor(nombre, codigo) {
    // Ejecuta el constructor de Puerta para inicializar el nombre.
    super(nombre);

    if (!PuertaSeguridad.esCodigoValido(codigo)) {
      throw new Error("El código inicial debe tener tres cifras.");
    }

    this.#codigo = codigo;
  }

  get intentos() {
    return this.#intentos;
  }

  static esCodigoValido(codigo) {
    return typeof codigo === "string"
      && codigo.length === PuertaSeguridad.LONGITUD_CODIGO
      && /^\d+$/.test(codigo);
  }

  // Método privado. Solo la propia clase realiza esta comparación.
  #coincide(codigo) {
    return codigo === this.#codigo;
  }

  // Sobrescribe abrir() para exigir un código.
  abrir(codigo) {
    if (this.abierta) return true;

    if (!PuertaSeguridad.esCodigoValido(codigo)) {
      throw new Error("Introduce exactamente tres cifras.");
    }

    this.#intentos++;

    if (!this.#coincide(codigo)) return false;

    // El código es correcto. Reutilizamos la apertura de la clase padre.
    super.abrir();
    return true;
  }

  reiniciar() {
    super.reiniciar();
    this.#intentos = 0;
  }
}