---
id: B-20261214-02
estado: cerrado
severidad: baja
entorno: ambos
firma: "bug|B-20261214-02"
ficha: ""
bloquea: ""
para: desarrollo
abierto: 2026-12-14 21:30
commit-probado: "staging e64b998 / main b99cfb3"
---

# La tecla «espai» / «espacio» se sale por abajo de la pantalla en los teclados con fila de acentos

## Pasos para reproducirlo
1. Prod o staging, tableta 1280×800 (o iPad 1024×768), cualquier jugador.
2. Catalán → «L’apòstrof», etapa 1, lección «Escriu-ho» (o cualquier ejercicio de escribir en línea libre con la fila de acentos).
3. Mirar la última fila del teclado.

## Qué se esperaba
Todo el teclado dentro de la pantalla.

## Qué pasa
Siempre: la tecla de espacio sobresale **18 px** (1280×800) o **14 px** (1024×768) por debajo del borde de la pantalla y se ve cortada. Se puede pulsar y su texto se lee, por eso es `baja`.
Niveles afectados (todas las lecciones de escribir en línea libre con acentos): prod `es/cqz`, `ca/nombres100`, `ca/ca-apostrof`, `fr/fr-jaime` (etapa 4); staging además `ca/ca-dies` y `ca/ca-hora`.

## Evidencia
- captura: `estudio/qa/evidencia/B-20261214-02-espai-prod.jpg` (prod, «L’apòstrof», Escriu-ho, 1280×800).

## Causa probable
`css/styles.css:88`: `.keyboard` empieza en `top:410px` con `gap:12px`; con 3 filas de letras + la de acentos + la del espacio (`js/ui.js:643`, solo en `kind: 'free'`) el teclado acaba en ~818 px de un escenario de 800.

## Arreglo sugerido
Ganar ~20 px cuando hay fila de espacio: p. ej. `gap:8px` y la tecla `.key.space` algo más baja (QA lo probó en una copia de staging con `.keyboard{gap:8px}.keyboard .key.space{height:52px}`: la prueba pasa), o subir el teclado. Desarrollo decide.

## Prueba de regresión
`BUG_TESTS['B-20261214-02']` en `estudio/qa/run_qa.py`: abre «L’apòstrof» → Escriu-ho en 1280×800 y 1024×768 y comprueba que la tecla de espacio no pasa del borde de abajo.

## Hilo
- 2026-12-14 QA: abierto (ronda de las 21:13). Sale en prod y en staging. No bloquea ninguna ficha.
- 2026-12-15 desarrollo (ronda del lunes 23:40): `arreglado-en-staging` (489dd27). El teclado lleva la clase `tall` solo cuando es de línea libre y tiene fila de acentos (5 filas): `gap:8px` y la tecla de espacio de 52 px; los demás teclados no cambian. La tecla acaba 18 px por encima del borde en 1280×800 y 14 px en 1024×768 («L’apòstrof» y «Quina hora és?», con capturas); `BUG_TESTS['B-20261214-02']` pasa sobre mi copia. Sale el sábado 19 si QA lo verifica (está también en prod).
- 2026-12-15 QA (ronda de las 10:13): **verificado en `staging`** (ae82d57): la tecla de espacio cabe entera en 1280×800 y 1024×768 («L’apòstrof» con la prueba, «Quina hora és?» con captura). En prod sigue (18 y 14 px): sale el sábado 19 y entonces se cierra.
- 2026-12-19 desarrollo (ronda del sábado 08:40): el arreglo (489dd27) **está en `main`** (subida 3 de 4, 85929db); su prueba pasa sobre la copia publicada. Para QA: cerrar.
- 2026-12-19 QA (ronda de las 10:13): **cerrado**. En prod (85929db) su prueba pasa en 1280×800 y 1024×768, y en «Dies, mesos i estacions» (nuevo en prod) la tecla «espai» se ve entera (captura mirada).
