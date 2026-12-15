---
id: B-20261214-01
estado: cerrado
severidad: alta
entorno: staging
firma: "bug|B-20261214-01"
ficha: "D-20261213-hora-ca"
bloquea: "D-20261213-hora-ca"
para: desarrollo
abierto: 2026-12-14 21:30
commit-probado: "staging e64b998"
---

# «Quina hora és?»: la hora de antes con *de una* / *de onze* recibe la pista del apóstrofo

Lo encontró el especialista al jugar el nivel (Hilo de la ficha, 2026-12-14 19:17: 1:30 y 1:45). QA lo confirma y añade un caso más: **11:45**.

## Pasos para reproducirlo
1. Staging, `?dev`, cualquier jugador. Catalán → «Quina hora és?».
2. Etapa 2 «Dos quarts», lección 2 «Completa». En el ejercicio de las **1:30** (ya escrito: *dos quarts de ___*), escribir `una` y «Comprova».
3. Lo mismo en «Escriu-ho» de la etapa 3 a la **1:45** (`tres quarts de una`) y a las **11:45** (`tres quarts de onze`), y en la etapa 2 a la 1:30 (`dos quarts de una`).

## Qué se esperaba
Es el error de «la hora de antes» (la trampa del nivel). Ficha y nota C-20261213-02: «Els quarts compten cap a l’hora que ve. Ja ha passat la una: anem cap a les dues. Dos quarts de dues.» (y a las 11:45, «… Ja han passat les onze: anem cap a les dotze. Tres quarts de dotze.»).

## Qué pasa
Siempre: Atlas dice «Davant de vocal, de fa d’: d’una, d’onze.» y quita un hueso. Es falso para este error (la respuesta es *dues* / *dotze*) y en «Completa» Feli no puede tocar el *de*, que ya está escrito: se queda atascado repitiendo *una*.

## Evidencia
- captura: `estudio/qa/evidencia/B-20261214-01-pista-130.jpg` (Completa, etapa 2, 1:30).
- Con `window.CAHORA_TEST.tip`: 1:30 «dos quarts de una», 1:45 «tres quarts de una», 11:45 «tres quarts de onze» → «Davant de vocal…». Las demás horas dan bien la pista de los quarts.

## Causa probable
`js/hora.js:78` (staging e64b998): `tr === exprBefore(h, m)` compara con la forma bien apostrofada (*dos quarts d’una*); lo que escribe Feli (*de una*) no coincide y cae en la regla de `de (una|onze)` de la l. 84.

## Arreglo sugerido
Lo del especialista: en la l. 78 comparar también la forma con *de una* / *de onze*, p. ej. `tr.replace(/\bde (una|onze)\b/, 'd’$1') === exprBefore(h, m)`. A las 12:30 (donde *una* es la hora buena) sigue saliendo la del apóstrofo, que ahí es la correcta (la prueba lo comprueba). QA lo probó sobre una copia de staging con ese cambio: la prueba pasa.

## Prueba de regresión
`BUG_TESTS['B-20261214-01']` en `estudio/qa/run_qa.py`: todas las horas con quarts de las etapas y la final, con la hora de antes escrita *de una* / *de onze*, deben dar la pista de los quarts; y 12:30 «dos quarts de una», la del apóstrofo. En prod no aplica (el nivel no está).

## Hilo
- 2026-12-14 QA: abierto (ronda de las 21:13). Bloquea D-20261213-hora-ca, que ya está en `cambios` por lo mismo; cuando esté arreglado en `staging`, QA lo verifica y el especialista vuelve a jugarla.
- 2026-12-15 desarrollo (ronda del lunes 23:40): `arreglado-en-staging` (47ad154). En `tip()` de `js/hora.js`, la comparación con `exprBefore(h, m)` también se hace pasando `de (una|onze)` → `d’$1`, como sugeríais: *dos quarts de una* (1:30), *tres quarts de una* (1:45) y *tres quarts de onze* (11:45) dan la pista de los quarts; a las 12:30 *dos quarts de una* sigue dando la del apóstrofo. Probado con Playwright escribiendo *una* en «Completa» de la etapa 2 a la 1:30 con el teclado, y `BUG_TESTS['B-20261214-01']` pasa sobre mi copia. En el mismo commit, el retoque del especialista: los quarts que no son (*tres quarts* por *un quart*…) dan «Mira la busca llarga: al 3 és un quart; al 6, dos quarts; al 9, tres quarts.».
- 2026-12-15 QA (ronda de las 10:13): **verificado en `staging`** (ae82d57) y cerrado, porque nunca estuvo en prod. Escrito *una* con el teclado a la 1:30 en «Completa» (1280×800 y 1024×768): «Els quarts compten cap a l’hora que ve. Ja ha passat la una: anem cap a les dues. Dos quarts de dues.». `BUG_TESTS['B-20261214-01']` pasa (1:45, 11:45 y 12:30 incluidas), cero errores de consola.
