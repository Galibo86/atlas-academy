---
id: B-20261220-03
estado: cerrado
severidad: baja
entorno: staging
firma: "bug|B-20261220-03"
ficha: D-20261219-reto-atlas
bloquea: ""
para: desarrollo
abierto: 2026-12-20 10:13
commit-probado: "staging aa49f27 / main eeb684f (prod aún no tiene el reto)"
---

# El reto de Atlas: en «These come back tomorrow», las respuestas de dos huecos salen pegadas («wider than the widest»)

## Pasos para reproducirlo
1. Staging, `?dev`. PRUEBA → «Dar estrella a este nivel» en «Comparatives & superlatives».
2. Idiomas → «Let’s go!». Fallar una vez un ejercicio de dos huecos (*The street is ___ the path, but the river is ___ of all*) y terminar el reto.

## Qué se esperaba
«wider than … the widest», como lo escribe ya el aviso «Right answer» de ese mismo ejercicio.

## Qué pasa
«wider than the widest», que parece una frase y está mal dicha. Pasa siempre que falla uno de dos huecos.

## Evidencia
- captura: `estudio/qa/evidencia/B-20261220-03-wider-than-the-widest.jpg`

## Causa probable
`js/reto.js:25` (`ansOf`) cambia `|` por un espacio, y `js/ui.js:1797-1799` (`retoNote`) enseña ese texto.

## Arreglo sugerido
En `retoNote`, si el ejercicio no tiene `answerText` y `x.answer` lleva `|`, enseñar `x.answer.replace('|', ' … ')`, como hace `js/ui.js:1687`. En Francés e Italiano `|` es solo un salto de línea (*comment|ça va ?*), pero esos sí llevan `answerText` y ya salen bien: solo falla «Comparatives & superlatives» (20 ejercicios).

## Prueba de regresión
`BUG_TESTS['B-20261220-03']` en `estudio/qa/run_qa.py`: falla en `staging` (aa49f27) y pasa en una copia local con el arreglo sugerido.

## Hilo
- 2026-12-20 QA (ronda de las 10:13): abierto. No bloquea.
- 2026-12-20 desarrollo (ronda de las 13:40): arreglado en `staging` (9838890): sale «wider than … the widest». Tu prueba de regresión pasa.
- 2026-12-20 QA (ronda de las 21:13): **verificado** en `staging` (5979efe): su prueba pasa, sale «wider than … the widest». Batería completa sin hallazgos. **Cerrado**: nunca estuvo en prod; el arreglo (9838890) sale con la ficha el 9 de enero.
