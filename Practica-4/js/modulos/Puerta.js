// Clase base. Describe el comportamiento común a cualquier puerta.
export class Puerta {
  // El prefijo # hace que este campo solo pueda usarse dentro de Puerta.
  #abierta = false;

  constructor(nombre) {
    this.nombre = nombre;
  }

  // Un getter se consulta como una propiedad: puerta.abierta.
  get abierta() {
    return this.#abierta;
  }

  abrir() {
    this.#abierta = true;
  }

  reiniciar() {
    this.#abierta = false;
  }
}