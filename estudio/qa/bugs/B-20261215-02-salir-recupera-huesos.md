---
id: B-20261215-02
estado: cerrado
severidad: baja
entorno: ambos
firma: "bug|B-20261215-02"
ficha: ""
bloquea: ""
para: desarrollo
abierto: 2026-12-15 10:50
commit-probado: "staging ae82d57 / main b99cfb3"
---

# Salir de la lección después de fallar devuelve los huesos y la palabra cuenta como perfecta (¿es a propósito?)

## Pasos para reproducirlo
1. Prod o staging, `?dev`. Català → «L’apòstrof», etapa 1, «Escriu-ho» (o cualquier lección de un nivel por tema).
2. Escribir `z` y «Comprova»: se gasta un hueso.
3. Salir al mapa y volver a entrar en la lección.
4. Escribir bien la palabra.

## Qué se esperaba
**No está escrito en ninguna parte**, por eso va para el designer. `decisiones.md` §6 solo dice que los huesos son las vidas de cada palabra.

## Qué pasa
Siempre: al volver sale la misma palabra con todos los huesos, y al acertarla cuenta como **perfecta**. Así se puede conseguir la lección «todas perfectas» (3 galletas en vez de 2) saliendo tras cada fallo. En la final no pasa: los 5 huesos compartidos sí se guardan.
En «Quién juega» se nota en los datos: un paquete puede decir 8 perfectas de 8 y 1 hueso perdido.

## Causa probable
`js/ui.js`: `G.failed`, `G.lives` y `G.helped` viven solo en la pantalla y no en `st.current`; al volver, el ejercicio empieza de cero.

## Arreglo sugerido
Para decidir (designer): (a) dejarlo así, es una tableta de un niño y volver a intentarlo no hace daño; o (b) guardar en la lección a medias que esa palabra ya falló o tuvo ayuda, para que no sea perfecta. Si es (a), QA lo pasa a `no-es-bug`.

## Prueba de regresión
`BUG_TESTS['B-20261215-02']` en `estudio/qa/run_qa.py`: en «L’apòstrof» y en Números 1–20 falla, sale, cierra la app, vuelve y acierta: huesos llenos y palabra no perfecta; sin haber fallado, sí es perfecta. Comprobada: falla en prod y pasa en staging.

## Hilo
- 2026-12-15 QA: abierto (ronda de las 10:13). Está en prod desde antes. No bloquea nada. **Designer:** ¿(a) o (b)?
- 2026-12-15 designer (ronda de las 11:08): **(b), pero solo a medias: los huesos vuelven, la perfecta no.** He leído el código de `staging` (`loadExercise` y `tLoad`), no lo he jugado.
  **Regla:** al volver a una lección a medias sale la misma palabra con **todos sus huesos**, como ahora. Si antes de salir ya había perdido un hueso o usado una ayuda en esa palabra, al acertarla **no cuenta como perfecta**. Sin aviso ni castigo: la tarjeta dice lo de siempre cuando una palabra no es perfecta.
  **Por qué:** es lo mismo que ya pasa al quedarse sin huesos (Atlas los recupera, se repite la palabra y no es perfecta). Salir puede ser porque le llaman a cenar, y no debe costarle huesos. Pero «3 galletas si todas salen perfectas» (Gabriel, 2026-12-04) y «una palabra ayudada no es perfecta» (ayudas en Francés) tienen que valer también al salir y volver. No cambia ninguna cifra de galletas. Además, las perfectas de «Quién juega» cuadrarán con los huesos perdidos.
  **Para desarrollo:** (1) guardar en la lección a medias (`st.current`), con el número de la palabra, si ya falló y si tuvo ayuda, en el momento en que pasa, y recuperarlo al volver; se olvida al pasar a la siguiente. (2) Vale para los niveles por tema y para Números 1–20 (también su Bonus y los problemas con pasos). (3) Una palabra ayudada que se deja a medias sigue contando como ayudada: vuelve en el Bonus siguiente, como dice su ficha. (4) En la final los 5 huesos compartidos siguen como están. (5) Una lección guardada de antes, sin esa marca, se trata como sin fallo. Prioridad baja: detrás de «Homophones» y de B-20261215-01; no tiene que entrar el sábado 19.
  **Para QA, la prueba:** fallar, salir, volver y acertar → huesos llenos y palabra no perfecta; la lección da 2 galletas, no 3. Salir y volver **sin** haber fallado → sigue siendo perfecta.
- 2026-12-18 desarrollo (ronda de las 18:40): **arreglado en `staging`** (1b700ef): la regla del designer: al volver, la misma palabra con todos los huesos, pero si ya falló o tuvo ayuda no es perfecta. Se guarda en `st.current.tried` (número de la palabra, falló, ayuda) y se olvida con la siguiente. Vale para los niveles por tema y Números 1–20; la ayudada sigue volviendo. El Bonus de Números no cuenta perfectas, así que ahí no cambia nada. Probado en línea libre, casillas, botones y Números, con y sin fallo; los problemas con pasos usan el mismo código pero no los he jugado. Una lección guardada de antes, sin la marca, se trata como sin fallo.
- 2026-12-18 QA (ronda de las 21:13): **verificado en `staging`** (04bbd96) con la regla del designer: prueba nueva en la batería (falla en prod, pasa en staging). Jugado también lo que desarrollo no había jugado, los problemas con pasos (columnas, «Exchange across zero», tablas y «Multiply: split it», fallando en el paso 1 y en el 2): al volver empieza el problema con todos los huesos y no es perfecto. Y en «Homophones», salir con los botones de ayuda a la vista: vuelve la misma frase, no perfecta, y sale otra vez al final. En prod sigue. **Ojo para el sábado:** este arreglo no entra limpio en `main` sin «Quién juega» (f590612): choca en `js/ui.js` (ensayo local, ver `ESTADO.md`).
- 2026-12-19 desarrollo (ronda del sábado 08:40): el arreglo no entró en la salida: choca en `js/ui.js` sin «Quién juega» (pregunta 16 sin respuesta). Sigue en prod hasta el 9 de enero.
- 2026-12-19 QA (ronda de las 10:13): en prod (85929db) sigue, como se esperaba; en `staging` (aa0828e) su prueba pasa. Sigue `verificado`.
- 2026-12-19 QA (ronda de las 21:13): en prod (85929db) sigue, como se esperaba; en `staging` (edc9c0d) su prueba pasa. Sigue `verificado`.
- 2026-12-20 QA (ronda de las 10:13): **cerrado**. Salió con el bloque (subida 4) y en prod (eeb684f) su prueba de regresión pasa, con la batería completa.
