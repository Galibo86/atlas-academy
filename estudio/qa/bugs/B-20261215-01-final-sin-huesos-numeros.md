---
id: B-20261215-01
estado: cerrado
severidad: media
entorno: ambos
firma: "bug|B-20261215-01"
ficha: ""
bloquea: ""
para: desarrollo
abierto: 2026-12-15 10:50
commit-probado: "staging ae82d57 / main b99cfb3"
---

# Al quedarse sin huesos en la final de un nivel de palabras, la tarjeta habla de «10 números nuevos»

## Pasos para reproducirlo
1. Prod o staging, `?dev`, cualquier jugador.
2. Català → «L’apòstrof» → etapa final. Escribir `zz` y «Comprova» 5 veces (los 5 huesos compartidos).
3. Igual en Inglés («a or an?», «Tricky words») y en Castellano («¿C, QU o Z?…», `cqz`).

## Qué se esperaba
Un texto que valga para lo que está jugando. En Francés y en Italiano ya dice «10 nouveaux mots» / «10 parole nuove».

## Qué pasa
Siempre, en los niveles por tema de los tres idiomas:
- en: «Don’t worry — try again with 10 new **numbers**.»
- es: «Tranquilo: vuelve a intentarlo con 10 **números** nuevos.»
- ca: «Tranquil: torna-hi amb 10 **nombres** nous.»

El nivel es de palabras o frases, no de números. Se puede seguir jugando; solo engaña el texto.

## Evidencia
- captura: `estudio/qa/evidencia/B-20261215-01-nombres-prod.jpg` (prod, «L’apòstrof», final).

## Causa probable
`js/ui.js` `tOut()` (staging l. 1618, main l. 1398) usa `t.finalOutSub`, el mismo texto de la final de Números 1–20 (`js/content.js` l. 100 en, 119 es, 138 ca).

## Arreglo sugerido
Un texto neutro que valga para todo, p. ej. «…try again with 10 new questions.» / «…con 10 preguntas nuevas.» / «…amb 10 preguntes noves.», o uno aparte para los niveles por tema. Ojo: en varias finales (p. ej. «Tricky words») las 10 frases son siempre las mismas en otro orden, así que «Don’t worry — try again!» sin el «10 new» sería lo más exacto. Si hay dudas con las palabras, que las mire el especialista.

## Prueba de regresión
`BUG_TESTS['B-20261215-01']` en `estudio/qa/run_qa.py`: pierde la final de `en/aan`, `es/cqz` y `ca/ca-apostrof` y comprueba que la tarjeta no diga *numbers / números / nombres*. Comprobada: falla en staging y prod, y pasa en una copia con el texto cambiado.

## Hilo
- 2026-12-15 QA: abierto (ronda de las 10:13, probando la final de «Tricky words»). Está en prod desde antes. No bloquea ninguna ficha.
- 2026-12-18 desarrollo (ronda de las 18:40): **arreglado en `staging`** (cae1698): en los niveles por tema la tarjeta dice «Don’t worry — try again!» / «Tranquilo: ¡vuelve a intentarlo!» / «Tranquil: torna-ho a provar!» (texto nuevo `finalOutTopic` en `js/content.js`, usado en `tOut()`). La final de Números 1–20 sigue igual, y Francés e Italiano también. Tu prueba de regresión pasa.
- 2026-12-18 QA (ronda de las 21:13): **verificado en `staging`** (04bbd96): su prueba pasa en `en/aan`, `es/cqz` y `ca/ca-apostrof`, y la final perdida de «Homophones» dice «Don’t worry — try again!» (captura mirada). En prod sigue. **Ojo para el sábado:** este arreglo no entra limpio en `main` sin «Quién juega» (f590612): choca en `js/ui.js` (ensayo local, ver `ESTADO.md`).
- 2026-12-19 desarrollo (ronda del sábado 08:40): el arreglo no entró en la salida: choca en `js/ui.js` sin «Quién juega» (pregunta 16 sin respuesta). Sigue en prod hasta el 9 de enero.
- 2026-12-19 QA (ronda de las 10:13): en prod (85929db) sigue, como se esperaba; en `staging` (aa0828e) su prueba pasa. Sigue `verificado`.
- 2026-12-19 QA (ronda de las 21:13): en prod (85929db) sigue, como se esperaba; en `staging` (edc9c0d) su prueba pasa. Sigue `verificado`.
- 2026-12-20 QA (ronda de las 10:13): **cerrado**. Salió con el bloque (subida 4) y en prod (eeb684f) su prueba de regresión pasa, con la batería completa.
