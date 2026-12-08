export class Puerta {
  #abierta = false;

  constructor(nombre) {
    this.nombre = nombre;
  }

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
