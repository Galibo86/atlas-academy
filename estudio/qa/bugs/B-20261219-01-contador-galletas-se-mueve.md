---
id: B-20261219-01
estado: cerrado
severidad: baja
entorno: prod
firma: "bug|B-20261219-01"
ficha: ""
bloquea: ""
para: desarrollo
abierto: 2026-12-19 10:13
commit-probado: "staging aa0828e / main 85929db"
---

# El contador de galletas salta abajo a la izquierda en la pantalla de niveles al sumar galletas

## Pasos para reproducirlo
1. Prod, tableta 1280×800 (o iPad 1024×768), cualquier jugador, cualquier idioma.
2. Ganar galletas (terminar una lección) y volver a «Elige un nivel».
3. Mirar el contador de galletas cuando acaba de sumar (unos 2 segundos).

## Qué se esperaba
El contador se queda arriba a la derecha, donde estaba.

## Qué pasa
Siempre: al terminar la suma salta abajo a la izquierda, junto a «Pronto habrá más niveles» (1280×800: de x 956, y 48 a x 80, y 583; 1024×768: de 765, 38 a 64, 466). El número es correcto, no tapa ningún nivel y se puede pulsar. Al volver a abrir la pantalla está otra vez en su sitio.

## Evidencia
- captura: `estudio/qa/evidencia/B-20261219-01-contador-prod.jpg` (prod, 1280×800).

## Causa probable
`js/ui.js:370` (`main`), `flySweets()`: al acabar sustituye el contador entero por `sweetsPill(to)`, que no lleva la clase `lsweets` que lo coloca en la pantalla de niveles.

## Arreglo sugerido
Ya hecho por desarrollo en `staging` (aa0828e): conserva las clases `lsweets` y `wsweets` al sustituirlo.

## Prueba de regresión
`BUG_TESTS['B-20261219-01']` en `estudio/qa/run_qa.py`: suma galletas en la pantalla de niveles y compara la posición antes y después en las dos pantallas. Falla en prod (85929db) y pasa en `staging` (aa0828e).

## Hilo
- 2026-12-19 QA (ronda de las 10:13): abierto para seguirlo (lo encontró y arregló desarrollo a las 08:40, sin bug) y **verificado en `staging`** (aa0828e) en las dos pantallas. En prod sigue: sale el 9 de enero. No bloquea ninguna ficha.
- 2026-12-19 QA (ronda de las 21:13): en prod (85929db) sigue, como se esperaba; en `staging` (edc9c0d) su prueba pasa. Sigue `verificado`.
- 2026-12-20 QA (ronda de las 10:13): **cerrado**. Salió con el bloque (subida 4) y en prod (eeb684f) su prueba de regresión pasa, con la batería completa.
