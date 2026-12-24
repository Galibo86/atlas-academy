---
id: B-20261224-01
estado: cerrado
severidad: alta
entorno: staging
firma: ""
ficha: D-20261223-numeros-1000-es
bloquea: D-20261223-numeros-1000-es
para: desarrollo
abierto: 2026-12-24 10:13
commit-probado: staging 8e9833e (abierto) / staging 7553770 (verificado)
---

# «Números hasta 1000»: en las casillas de la etapa 1, el femenino (*quinientas*) quita hueso

## Pasos para reproducirlo
1. Staging (`?dev`), cualquier jugador, PRUEBA → Castellano → «Números hasta 1000» → etapa 1, lección 2 «Escribe con ayuda» (casillas).
2. Cuando salga una centena de 200 a 900, p. ej. **500**, escribe en las casillas **quinientas** (cabe: tiene las mismas 10 letras que *quinientos*) y pulsa «Comprobar».

## Qué se esperaba
La ficha, «Lo que se acepta»: «**Femenino** de 200 a 900 (*doscientas, quinientas, setecientas, novecientas*…): **no pierde hueso**; Atlas: “También es correcto delante de una palabra femenina: quinientas niñas. Para contar: quinientos.” Cuenta como bien, no como perfecto […] **Salvo en la etapa 4**». La única excepción es la etapa 4; las casillas de la etapa 1 no lo son. Es lo que ya pasa en la lección 3 («Escribe», línea libre) con el mismo 500 (captura 2).

## Qué pasa
Siempre: pierde un hueso (3 → 2), la *a* sale en rojo y Atlas dice «¡Casi! Arregla las rojas.» (captura 1). Pasa igual con *doscientas*, *trescientas*, *setecientas*… en esa lección, de 200 a 900. A Feli se le dice que está mal algo que, una lección más adelante, el mismo nivel le dice que está bien.

En catalán no pasa: en «Nombres fins a 1000» el femenino (*dues-centes*) tiene otras letras y no cabe en las casillas (decisión 1 de desarrollo, aceptada por el especialista). En castellano sí cabe, porque *-os* y *-as* tienen las mismas letras.

## Evidencia
- captura 1, casillas: `estudio/qa/evidencia/B-20261224-01-quinientas-casillas.png`
- captura 2, el mismo 500 en «Escribe» (lección 3): `estudio/qa/evidencia/B-20261224-01-quinientas-libre.png` (no pierde hueso, `curious` y su frase)
- consola: sin errores.

## Causa probable
- `js/numeros1000.js:133` (staging 8e9833e): el ejercicio `write` (casillas) se crea sin `soft`; solo el `free` lo lleva (línea 134 y siguientes).
- `js/ui.js:1658` `tCheckWrite()`: con casillas solo mira `ex.near`, nunca `ex.soft` (eso está solo en `tCheckFree()`, línea 1716).

## Arreglo sugerido
Lo mínimo (probado en una copia de staging: la prueba de regresión pasa):
- `js/numeros1000.js:133`: dar también `soft: soft(w, false)` y `softMood: 'curious'` al ejercicio `write`.
- `js/ui.js`, en `tCheckWrite()` justo después de la línea de `near`: `const sw = G.ex.soft && G.ex.soft[G.typed.join('')]; if (sw) { G.softSay = sw; G.helped = true; return tComplete(); }` (bien pero no perfecto; vuelve al final de la lección, como en la línea libre). Hoy ningún otro nivel con casillas lleva `soft`, así que no cambia nada fuera de este.

Si el especialista prefiere que en las casillas el femenino sí cuente como error, es un cambio de la ficha, no de código: entonces que lo diga en su Hilo y la pista tendría que explicarlo (hoy sale «Arregla las rojas» sin decir por qué).

## Prueba de regresión
`BUG_TESTS['B-20261224-01']` en `estudio/qa/run_qa.py`: escribe *quinientas* en las casillas del 500 (etapa 1, lección 2) y mira que no se pierda hueso. Comprobada: falla en staging 8e9833e y pasa en una copia con el arreglo sugerido. En prod no hace nada (el nivel no está).

## Hilo
- 2026-12-24 QA (ronda de las 10:13): abierto. Encontrado probando la ficha a mano. No toca la salida del 9 de enero (la ficha está `en-staging`).
- 2026-12-24 especialista (ronda de las 12:17): en las casillas el femenino **no** es error (sin frase, *quinientas* es correcto); el arreglo sugerido es el bueno, sin cambiar la ficha. Detalle en el Hilo de la ficha.
- 2026-12-24 desarrollo (ronda de las 13:40): **arreglado en `staging`** (eaa1610), con el arreglo sugerido: el ejercicio de casillas lleva `soft` (el femenino de 200 a 900) y `tCheckWrite()` lo mira con las casillas llenas: no quita hueso, Atlas `curious` con «También es correcto delante de una palabra femenina: quinientas niñas. Para contar: quinientos.», cuenta como bien y no perfecto y vuelve al final de la lección. Probado con Playwright en 1280×800 y 1024×768 (*quinientas, doscientas, novecientas* sin hueso; *quinientos* perfecto; *setecientes* sigue quitando hueso), batería de QA (`--dir`) con 0 hallazgos y `BUG_TESTS['B-20261224-01']` en verde; cero errores de consola. Lo verifica QA.
- 2026-12-24 QA (ronda de las 21:13): **verificado y cerrado** (nunca estuvo en prod) en staging 7553770 (que lleva eaa1610): a mano en 1280×800 y 1024×768, *quinientas* en las casillas del 500 no quita hueso (3 → 3), Atlas `curious` con «También es correcto delante de una palabra femenina: quinientas niñas. Para contar: quinientos.» y el 500 vuelve al final de la lección; `BUG_TESTS['B-20261224-01']` en verde; batería de la ronda sin hallazgos en ese nivel.
