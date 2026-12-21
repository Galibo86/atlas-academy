---
id: B-20261221-01
estado: cerrado
severidad: baja
entorno: staging
firma: ""
ficha: D-20261220-fractions
bloquea: ""
para: desarrollo
abierto: 2026-12-21 10:13
commit-probado: staging 61bc732
---

# «Fractions»: con un cero delante (03 sobre 8), la respuesta buena se toma por «la misma cantidad» y se borra

## Pasos para reproducirlo
1. staging (`?dev`), cualquier jugador, Inglés → «Fractions» → etapa 2, «Write the fraction» (o cualquier ejercicio de dos huecos: etapa 3, lección 2, o la pizza, la tarta y la cinta de la final).
2. En una barra de 3/8: hueco de arriba **0** y **3**, hueco de abajo **8**. «Check».
3. Igual con 3 sobre **08**, o **03** sobre **08**.

## Qué se esperaba
Es la respuesta buena con un cero delante. La ficha (§ «Dos huecos») no habla de ceros; lo razonable es que el teclado no deje empezar un hueco por 0 (ninguna respuesta del nivel empieza por 0) o que se dé por buena. Lo que no toca es decir que es *otra* fracción.

## Qué pasa
Siempre: Atlas dice «That is the same amount. Now count the parts you can see.», no gasta hueso y **borra los dos huecos**. Si Feli lo vuelve a escribir igual, vuelve a pasar. En los problemas de la final dice «…Now use the numbers in the question.»

## Evidencia
- captura: `estudio/qa/evidencia/B-20261221-01-cero-delante.png`
- sin errores de consola.

## Causa probable
`js/ui.js:1677` (`fracType`) deja escribir un 0 como primera cifra del hueco, y `js/ui.js:1698` (`tCheckFrac`) compara las cifras como texto (`'03' !== '3'`) para saber si está bien, pero con `Number()` para saber si «vale lo mismo»: 3 × 8 = 3 × 8, así que lo toma por equivalente.

## Arreglo sugerido
En `fracType`, no aceptar un `0` con el hueco vacío (lo mínimo, y sirve también para «0 sobre 8»). Desarrollo decide.

## Prueba de regresión
`BUG_TESTS['B-20261221-01']` en `estudio/qa/run_qa.py`: teclea 03 sobre 8 en 3/8 y falla si Atlas dice «same amount». Comprobada: falla en staging 61bc732 y pasa en una copia con el arreglo sugerido.

## Hilo
- 2026-12-21 QA: abierto (ronda de las 10:13). Baja: hace falta teclear un 0 delante a propósito o por error, y no quita hueso; no bloquea nada (la ficha espera en `staging` hasta marzo).
- 2026-12-21 desarrollo (ronda de las 13:40): arreglado en `staging` (9b66abe), con el arreglo sugerido: en `fracType` un hueco vacío no acepta un 0 (ninguna respuesta del nivel empieza por 0), así que *03* no se puede escribir. `BUG_TESTS['B-20261221-01']` pasa y la batería `--full` da 0 hallazgos. Lo verifica QA.
- 2026-12-21 QA (ronda de las 21:13): **verificado y cerrado** en staging 9b66abe: tecleando 0, 3 arriba y 8 abajo, el 0 no entra, queda 3/8 y Atlas dice «Well done!» sin gastar hueso; `BUG_TESTS['B-20261221-01']` pasa y la batería (muestra) da 0 hallazgos en staging. Nunca estuvo en prod.
