# Cuarto commit: sala 3

Copia el contenido de `Practica-4` en tu carpeta existente del mismo nombre.
Sustituye `salas/sala3.html` y `js/sala3.js`. Añade `css/sala3.css` y los dos
archivos de `js/modulos`. Conserva los archivos de las salas anteriores.
El ZIP no incluye `.git` ni crea un repositorio nuevo.

## Probar con Live Server

Usa Live Server: los módulos necesitan servirse por HTTP, no abrirse como
archivos con doble clic. Resuelve la sala 2 y pulsa su enlace a la sala 3.

- Letras, vacío o menos de tres cifras: muestra un error sin sumar intentos.
- `123`: suma un intento y mantiene la puerta cerrada.
- `538`: abre la puerta y muestra el final del juego.
- Reiniciar sala: cierra la puerta, oculta la victoria y pone los intentos a cero.

Solución: pentágono = 5, triángulo = 3, octógono = 8.

## Código que debes entender para el examen

| Requisito | Implementación |
| --- | --- |
| Clase base | `Puerta` guarda el nombre y el estado de apertura |
| Herencia | `PuertaSeguridad extends Puerta`; `super` reutiliza la clase base |
| Propiedades privadas | `#abierta`, `#codigo`, `#intentos` |
| Método privado | `#coincide` comprueba el código dentro de la clase |
| Propiedad estática | `PuertaSeguridad.LONGITUD_CODIGO` |
| Método estático | `PuertaSeguridad.esCodigoValido` valida el formato |
| Módulos | Cada clase tiene su archivo con `export`; se carga mediante `import` |
| Excepciones | `throw` y `try/catch` para entradas con formato incorrecto |

Los getters permiten consultar estado e intentos. El método `abrir` de la
subclase comprueba el código y después llama a `super.abrir()`. El reinicio
también reutiliza el método de la clase base.

Los campos privados encapsulan el estado; no ocultan un secreto al usuario
que inspeccione el código JavaScript descargado por el navegador.

## Crear y subir el commit

Desde la raíz de tu repositorio, verifica que `git branch --show-current`
muestre `Practica-4`. Tras copiar y probar los archivos:

```bash
git add Practica-4/salas/sala3.html Practica-4/js/sala3.js Practica-4/css/sala3.css Practica-4/js/modulos/Puerta.js Practica-4/js/modulos/PuertaSeguridad.js
git diff --cached --stat
git commit -m "Sala 3: puerta de seguridad con herencia y modulos"
git push origin Practica-4
```

El commit no viene creado: estos comandos lo crean en tu repositorio.

## Estado del proyecto

Esta entrega completa el reto de la tercera sala. Sigue pendiente integrar
el guardado de progreso y bloquear la entrada directa por URL a salas que
no se hayan desbloqueado. Recargar reinicia el estado de esta sala.
También queda actualizar el texto inicial que dice que los retos no están
implementados y revisar el juego completo. Son mejoras para futuros commits.

El enunciado pide diez commits como mínimo: los commits antiguos de la
práctica 3 que aparecen en el historial no demuestran avances de la práctica 4.
