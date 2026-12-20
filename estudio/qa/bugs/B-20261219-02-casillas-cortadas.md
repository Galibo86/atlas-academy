---
id: B-20261219-02
estado: cerrado
severidad: media
entorno: prod
firma: "bug|B-20261219-02"
ficha: ""
bloquea: ""
para: desarrollo
abierto: 2026-12-19 21:13
commit-probado: "staging edc9c0d / main 85929db / release b93540a"
---

# Las palabras de 15 y 16 casillas no caben: la primera casilla queda cortada por el borde izquierdo

## Pasos para reproducirlo
1. Prod, `?dev`, tableta 1280×800, cualquier jugador.
2. Català → Nombres fins a 100 (`nombres100`) → etapa 3, lección 2 («Escriu-lo en lletres»).
3. Esperar al 54, *cinquanta-quatre* (sale una palabra de 15 o 16 letras en unas 2 de cada 3 partidas de esa lección).

## Qué se esperaba
Que se vean enteras todas las casillas.

## Qué pasa
Siempre con esas palabras: la fila se sale por la izquierda y la primera casilla, la de la *c*, se ve a medias. Al fallar, el globo de Atlas tapa además media tecla «Comprova». Se puede escribir y terminar.

| palabra | nivel | se sale (con las fuentes reales) |
|---|---|---|
| cinquanta-quatre (16) | Catalán, `nombres100` | 68 px |
| seixanta-quatre (15) | Catalán, `nombres100` | 40 px |
| quarante-quatre (15) | Francés, `fr-numcol`, etapa 4 | 16 px |

## Evidencia
- captura: `estudio/qa/evidencia/B-20261219-02-casillas-cortadas-prod.jpg` (prod, antes y después de fallar).

## Causa probable
`js/ui.js:1105` (`main`; l. 1185 en `release`): a partir de 11 letras todas las casillas miden lo mismo (`[50, 5, 36]`), y con 15 o más la fila no cabe.

## Arreglo sugerido
Ya está en `staging` (b1fecc5, dentro de «More, most»): con más de 14 letras, casillas de `[42, 4, 32]`. **`release` (b93540a) no lo lleva**, porque «More, most» no va en el bloque.

## Prueba de regresión
`BUG_TESTS['B-20261219-02']` en `estudio/qa/run_qa.py`: abre en cada nivel una palabra de cada largo desde 13 casillas y comprueba que la fila no se sale. Falla en prod y en `release`; pasa en `staging`.

## Hilo
- 2026-12-19 QA (ronda de las 21:13): abierto (encontrado mirando las filas largas de «More, most») y **verificado en `staging`** (edc9c0d). Sigue en prod y en `release`: si el bloque sale como está, Feli queda igual que hoy, no peor. No bloquea. Para desarrollo: esa línea se puede llevar sola a `release` si se vuelve a tocar; si no, sale el 9 de enero.
- 2026-12-19 23:15 Claude (chat, pedido de Gabriel): la línea del arreglo, llevada sola a `release` (eeb684f). Batería completa sobre el bloque: la prueba de B-20261219-02 pasa.
- 2026-12-20 QA (ronda de las 10:13): **cerrado**. Salió con el bloque (subida 4) y en prod (eeb684f) su prueba de regresión pasa, con la batería completa.
