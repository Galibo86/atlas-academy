---
id: B-20261224-02
estado: abierto
severidad: baja
entorno: ambos
firma: "bug|B-20261224-02"
ficha: ""
bloquea: ""
para: desarrollo
abierto: 2026-12-24 21:30
commit-probado: "staging 7553770 / main eeb684f"
---

# Salir al mapa justo después de fallar (antes de 0,75 s) da un error de JavaScript

## Pasos para reproducirlo
1. Prod o staging (`?dev`), cualquier jugador. Català → «Dies, mesos i estacions» (o cualquier nivel por tema con línea libre o casillas: también pasa en «Nombres fins a 100» y en «Muntanya, lluna, col·legi»).
2. En un ejercicio de escribir, teclea algo mal y pulsa «Comprova»: se pierde un hueso.
3. **Antes de que pasen 0,75 s**, toca la ✕ y «Anar al mapa».

## Qué se esperaba
Vuelve al mapa sin errores (como cuando se sale sin haber fallado, o pasados 0,75 s).

## Qué pasa
Siempre, si se sale dentro de esos 0,75 s: `TypeError: Cannot set properties of null (setting 'innerHTML')`. **Para Feli no se ve nada**: el mapa sale bien (captura), al volver a la lección sigue en la misma palabra y todo funciona. Hacen falta dos toques rápidos (✕ y «Anar al mapa») justo después de fallar, así que es raro. Por eso `baja`.

## Evidencia
- captura, el mapa tras el error (sin nada raro): `estudio/qa/evidencia/B-20261224-02-mapa-tras-salir.png`
- pila (staging 7553770; en prod las mismas funciones):
  ```
  TypeError: Cannot set properties of null (setting 'innerHTML')
      at tRender (js/ui.js:1195:29)
      at render (js/ui.js:684:25)
      at js/ui.js:1732:155
  ```

## Causa probable
Los temporizadores de 750 ms que, tras un fallo, borran lo rojo y vuelven a pintar no miran si la pantalla del juego sigue ahí:
- `js/ui.js:1732` (`tCheckFree`, línea libre)
- `js/ui.js:1669` (`tCheckWrite`, casillas; reproducido en «Nombres fins a 100»)
- `js/ui.js:1708` (los dos huecos de «Fractions»; mismo patrón, no probado)

Al salir, `#progress` ya no existe y `tRender()` (línea 1195) revienta. El temporizador de la línea 1623 ya lo hace bien (`if (G.ex === ex && …)`).

## Arreglo sugerido
Al principio de esos tres `setTimeout`, salir si ya no se está en el juego, p. ej. `if (!document.getElementById('progress')) return;` (o guardar `const ex = G.ex` y mirar `G.ex === ex` y que la pantalla siga siendo la del juego). Probado en una copia de staging con la primera forma: la prueba de regresión pasa. Quizá el juego de números (línea 901) tenga lo mismo; no lo he probado.

## Prueba de regresión
`BUG_TESTS['B-20261224-02']` en `estudio/qa/run_qa.py`: en «Dies, mesos i estacions» falla una palabra (línea libre y casillas), sale al mapa a los 0,1 s y mira que no haya errores de JavaScript. Comprobada: falla en staging 7553770 y en prod eeb684f, y pasa en una copia de staging con el arreglo sugerido.

## Hilo
- 2026-12-24 QA (ronda de las 21:13): abierto. Salió al probar a mano «Muntanya, lluna, col·legi» (un script mío salía al mapa sin esperar); está también en prod. No bloquea nada.
