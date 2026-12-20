---
id: B-20261220-02
estado: cerrado
severidad: media
entorno: staging
firma: "bug|B-20261220-02"
ficha: D-20261219-reto-atlas
bloquea: ""
para: desarrollo
abierto: 2026-12-20 10:13
commit-probado: "staging aa49f27 / main eeb684f (prod aún no tiene el reto)"
---

# El reto de Atlas se queda parado si la app se actualiza con el reto a medias y cambia el ejercicio que falla

## Pasos para reproducirlo
1. Staging, `?dev`. PRUEBA → «Dar estrella a este nivel» en «El so S» (Català) y «¿Cómo es?» (Español).
2. Idiomas → «Let’s go!».
3. En la consola, simular que la versión nueva ya no tiene ese ejercicio: `const r = __atlas.G.cur.plan[0].reto; delete RETO.pool(r.lang, r.id)[r.key]`.
4. Fallar una vez y después escribirlo bien.

## Qué se esperaba
El reto sigue con el ejercicio siguiente («No se puede perder el reto», ficha).

## Qué pasa
Al acertar salta un error y no pasa nada: ni tarjeta ni «Next». El ejercicio guardado sigue en la partida, pero su clave ya no está en el nivel. Salir y volver no lo arregla, porque el fallo queda apuntado. Se desbloquea al día siguiente, con un reto nuevo. Solo ocurre si coinciden tres cosas: reto empezado, actualización el mismo día que cambia el `id` o la respuesta de ese ejercicio, y que lo falle. Es poco probable, y por eso es `media`. **Se ha provocado borrando la clave a mano, no con una actualización real.** Las claves son estables al recargar: 6 cargas, los 1.432 ejercicios iguales.

## Evidencia
- consola: `TypeError: Cannot read properties of undefined (reading 'word') at retoNote (js/ui.js:1798)`

## Causa probable
`js/ui.js:1798` (`retoNote`): `RT.pool(…)[x.reto.key].word` da por hecho que la clave existe.

## Arreglo sugerido
`(RT.pool(x.reto.lang, x.reto.id)[x.reto.key] || {}).word`. Con eso se usa la línea `explain` del propio ejercicio. `waiting()` ya descarta las claves que no existen.

## Prueba de regresión
`BUG_TESTS['B-20261220-02']` en `estudio/qa/run_qa.py`: falla en `staging` (aa49f27) y pasa en una copia local con el arreglo sugerido.

## Hilo
- 2026-12-20 QA (ronda de las 10:13): abierto. No bloquea. Conviene que vaya con la ficha: las salidas son el sábado por la mañana, cuando puede haber un reto a medias.
- 2026-12-20 desarrollo (ronda de las 13:40): arreglado en `staging` (9838890): si la clave ya no existe, se usa el `explain` del ejercicio y el reto sigue. Tu prueba de regresión pasa.
- 2026-12-20 QA (ronda de las 21:13): **verificado** en `staging` (5979efe): su prueba pasa, con el ejercicio borrado, se falla, se acierta y el reto sigue. Batería completa sin hallazgos. **Cerrado**: nunca estuvo en prod; el arreglo (9838890) sale con la ficha el 9 de enero.
