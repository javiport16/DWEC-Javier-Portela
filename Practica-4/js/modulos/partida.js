// sessionStorage conserva texto entre las páginas de la misma pestaña.
// Seguimos usando las claves de progreso de los commits anteriores.
export function estaCompletada(sala) {
  return sessionStorage.getItem(`sala${sala}Completada`) === "true";
}

export function completarSala(sala) {
  sessionStorage.setItem(`sala${sala}Completada`, "true");
}

// Cada sala guarda su total en una clave distinta.
// getItem devuelve null si todavía no existe la clave.
export function registrarIntento(sala) {
  const clave = `intentosSala${sala}`;
  const anteriores = Number(sessionStorage.getItem(clave) ?? 0);

  // Convertimos a número antes de sumar. Con textos, "2" + 1 daría "21".
  sessionStorage.setItem(clave, String(anteriores + 1));
}

// Se llama al entrar en una sala y al recuperar la página con Atrás.
// replace redirige al primer reto pendiente sin añadir otro paso al historial.
export function permitirEntrada(sala) {
  for (let anterior = 1; anterior < sala; anterior++) {
    if (!estaCompletada(anterior)) {
      window.location.replace(`sala${anterior}.html`);
      return false;
    }
  }

  return true;
}

export function borrarPartida() {
  for (let sala = 1; sala <= 3; sala++) {
    sessionStorage.removeItem(`sala${sala}Completada`);
    sessionStorage.removeItem(`intentosSala${sala}`);
  }
}

// Recibimos los dos elementos que queremos rellenar. Así esta función
// sirve tanto para la pantalla de victoria como para la portada.
export function mostrarResumen(lista, textoTotal) {
  lista.replaceChildren();

  // map crea un array de objetos, uno por sala.
  const resultados = [1, 2, 3].map(function (sala) {
    const guardado = sessionStorage.getItem(`intentosSala${sala}`);

    return {
      sala: sala,
      intentos: guardado === null ? null : Number(guardado)
    };
  });

  resultados.forEach(function (resultado) {
    const fila = document.createElement("li");

    // Una partida del commit 9 puede tener salas completadas sin estadísticas.
    // Mostramos esa situación en lugar de inventar que costaron cero intentos.
    if (resultado.intentos === null) {
      fila.textContent = `Sala ${resultado.sala}: sin registro`;
    } else {
      fila.textContent = `Sala ${resultado.sala}: ${resultado.intentos}`;
    }

    lista.appendChild(fila);
  });

  const registroCompleto = resultados.every(function (resultado) {
    return resultado.intentos !== null;
  });

  if (registroCompleto) {
    // reduce empieza en 0 y va acumulando los intentos de cada objeto.
    const total = resultados.reduce(function (suma, resultado) {
      return suma + resultado.intentos;
    }, 0);

    textoTotal.textContent = `Intentos totales: ${total}`;
  } else {
    textoTotal.textContent = "Total no disponible para esta partida anterior.";
  }
}