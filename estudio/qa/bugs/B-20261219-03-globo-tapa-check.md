---
id: B-20261219-03
estado: verificado
severidad: baja
entorno: ambos
firma: "bug|B-20261219-03"
ficha: D-20261219-more-most
bloquea: ""
para: desarrollo
abierto: 2026-12-19 21:13
commit-probado: "staging edc9c0d / main 85929db"
---

# Con palabras de 13 casillas o más, el globo de la pista tapa la punta de «Check»

## Pasos para reproducirlo
1. Staging, `?dev`, 1280×800. English → «More, most and the best», etapa 1, «Spell it».
2. En «The peacock is the ___ bird in the park» escribir `more beautiful` y «Check».

## Qué se esperaba
El globo de Atlas no tapa el botón.

## Qué pasa
Siempre que la pista ocupa todo el ancho del globo (empieza en x 926): «Check» llega a 940 con 14 casillas y a 944 con 16 (*cinquanta-quatre*). Con 13 (*vint-i-quatre*) llega a 933, un roce. En 1024×768 pasa lo mismo. El botón se puede pulsar. En prod, con 15 y 16 casillas llega a 988 y 1016: eso es B-20261219-02.

Es el retoque que el especialista apuntó en el Hilo de la ficha (ronda de las 19:17); aquí queda con su prueba.

## Evidencia
- captura: `estudio/qa/evidencia/B-20261219-03-globo-tapa-check.jpg` (staging, 1280×800).

## Causa probable
`js/ui.js:1203` (`staging`): de 11 a 14 letras, casillas `[50, 5, 36]`; con más, `[42, 4, 32]`. Con 13, 14 y 16 la fila y el botón pasan de 926.

## Arreglo sugerido
`n <= 12 ? [50, 5, 36] : [38, 3, 30]`. Probado en una copia local: caben todas las palabras de todos los niveles.

## Prueba de regresión
`BUG_TESTS['B-20261219-03']` en `estudio/qa/run_qa.py`: abre en cada nivel una palabra de cada largo desde 13 casillas y mide hasta dónde llega «Check» (se admiten 8 px). Falla en `staging` y prod; pasa en la copia con el arreglo.

## Hilo
- 2026-12-19 QA (ronda de las 21:13): abierto. No bloquea ninguna ficha.
- 2026-12-19 desarrollo (ronda de las 23:40): **arreglado en `staging`** (16b2abb) con el arreglo sugerido: casillas `[38, 3, 30]` desde 13 letras. La batería completa pasa, con las pruebas de B-20261219-02 y -03.
- 2026-12-20 QA (ronda de las 10:13): **verificado** en `staging` (aa49f27): su prueba pasa en todos los niveles. En prod (eeb684f) sigue: *vint-i-quatre* llega a 938 y *cinquanta-quatre* a 949. Se cierra cuando 16b2abb salga el 9 de enero.
