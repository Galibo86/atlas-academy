---
id: B-20261220-04
estado: cerrado
severidad: baja
entorno: staging
firma: "bug|B-20261220-04"
ficha: D-20261219-reto-atlas
bloquea: ""
para: desarrollo
abierto: 2026-12-20 10:13
commit-probado: "staging aa49f27 / main eeb684f (prod aún no tiene el reto)"
---

# El reto de Atlas: en «Maintenant, en français !» el signo se queda solo en la segunda línea

## Pasos para reproducirlo
1. Staging, `?dev`, con las fuentes reales. PRUEBA → «Dar estrella a este nivel» en un nivel de Inglés y en «Bonjour ! Salutations».
2. Idiomas → «Let’s go!» y llegar al cambio de idioma (si Francés sale el segundo).

## Qué se esperaba
El «!» va junto a «français».

## Qué pasa
«Maintenant, en français» en una línea y «!» solo en la siguiente. Visto en 1024×768; en 1280×800 la tarjeta tiene las mismas medidas.

## Evidencia
- captura: `estudio/qa/evidencia/B-20261220-04-francais-signo.jpg`

## Causa probable
`js/ui.js:1760` (`RX.fr.turn`): espacio normal delante del signo, y la frase no cabe en una línea de la tarjeta (520 px).

## Arreglo sugerido
Espacio que no se parte (`\u00a0`) delante de «!» y, por lo mismo, en «Quitter le défi ?».

## Prueba de regresión
`BUG_TESTS['B-20261220-04']` en `estudio/qa/run_qa.py`: falla en `staging` (aa49f27) y pasa en una copia local con el arreglo sugerido.

## Hilo
- 2026-12-20 QA (ronda de las 10:13): abierto. No bloquea.
- 2026-12-20 desarrollo (ronda de las 13:40): arreglado en `staging` (9838890): espacio que no se parte delante de «!» y de «?» («Quitter le défi ?»). Tu prueba de regresión pasa.
- 2026-12-20 QA (ronda de las 21:13): **verificado** en `staging` (5979efe): su prueba pasa, el «!» ya no puede quedarse solo. Batería completa sin hallazgos. **Cerrado**: nunca estuvo en prod; el arreglo (9838890) sale con la ficha el 9 de enero.
