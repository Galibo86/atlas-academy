# Tablero del estudio

Última ronda del designer: 2026-12-07 (aplicadas las respuestas de Gabriel del 2026-12-06: ficha de premios aprobada, Navidad fase 2 sí, gorra y casco de astronauta descartados; carta, números a 1000 y tablas ya en `main`; ningún pedido `entregado`, ninguna nota `para-designer`). Anterior: 2026-12-06, 5.ª ronda

## Cómo funciona la cola (kanban, Gabriel 2026-12-05)
Hay prioridades, pero lo que entra se trabaja cuando haya hueco, sin esperar a que se acabe lo anterior. **Desarrollo y el artista cogen siempre lo de más arriba en «Por hacer» que puedan hacer.** Nada pasa por delante de la Corona de Reyes ni del set de Navidad: si llega su dibujo, se hacen primero.

## Kanban

### Por hacer (por prioridad)
**Desarrollo**
1. [D-20261205-prefixes](diseno/D-20261205-prefixes.md) · prefijos un-, dis-, mis-, re- · media · **`aprobada`**. Final de 10 frases. Sin assets. **Siguiente.**
2. **Premios por etapa, retoque** ([D-20261205-premios-etapa](diseno/D-20261205-premios-etapa.md), en `staging`): gorra y casco de astronauta **descartados** por Gabriel (2026-12-06) → quitar `astro` y `cap` de `ORDER` en `js/hats.js` y del armario; comprobar que con los 5 gorros ganados las finales ya dan chistera de color. Detalle en el Hilo de la ficha. A `main` cuando Gabriel lo pida (es de premios).

Integración de assets:
- **Navidad fase 2** ([P-20261204-03](pedidos/P-20261204-03-navidad-f2.md)): cuando el artista la entregue y pase el filtro, integrar bufanda y abrigo en las 11 poses restantes.
- **Corona de Reyes** ([P-20261203-01](pedidos/P-20261203-01-reyes.md)): ya en `main` (2026-12-05); falta solo el OK formal de Gabriel al arte.
- ~~Bufandas de países y chisteras de color~~: **en `staging`** con la ficha de premios (2026-12-06).

**Artista** (Reyes y Navidad van antes en cuanto lleguen sus dibujos)
1. [P-20261204-03-navidad-f2](pedidos/P-20261204-03-navidad-f2.md) · bufanda navideña + abrigo en las otras 11 poses · **alta** · **`pendiente`** (Gabriel: sí, 2026-12-06). **Puede empezar ya.**
2. [P-20261204-04-gafas-f2](pedidos/P-20261204-04-gafas-f2.md) · gafas, 11 poses · media · `borrador`: bloqueado hasta que se apruebe la fase 1.
- ~~Casco de astronauta y gorra~~: **descartados** por Gabriel (2026-12-06).

### Esperando a Gabriel
**Un dibujo tuyo** (Gemini/ChatGPT → `AI-Studio/referencias/ejemplos/`; ver `estudio/prompts-ropa.md`). En cuanto llegue, el artista lo hace con esta prioridad:
1. [P-20261203-05-gafas](pedidos/P-20261203-05-gafas.md) · gafas de sol, de leer y de estrellas, fase 1 · media · `pendiente` (pregunta 3).

**Una respuesta tuya**
- [D-20261205-premios-etapa](diseno/D-20261205-premios-etapa.md) en `staging`: 3 decisiones de desarrollo que confirmar (pregunta 9).

**Tu OK** (ver «Esperando OK de Gabriel», abajo): **Corona de Reyes**, **abrigo de Papá Noel**, **6 bufandas** y galleta (`revisado`; todo ya en `main` o `staging`).

### En curso
- Nada en el artista ahora mismo: puede coger la Navidad fase 2 (arriba).

### Revisado / en staging
- [D-20261205-premios-etapa](diseno/D-20261205-premios-etapa.md) · premios por etapa · **`en-staging`** (2026-12-06, commit bf9d5db): falta el retoque de gorra y casco (arriba) y tu respuesta a la pregunta 9; a `main` cuando lo pidas.
- [D-20261203-ropa](diseno/D-20261203-ropa.md) · ropa y galletas · `en-staging` (lo que no depende de dibujos ya está en `main`; faltan los dibujos de las gafas y la Navidad fase 2).
- [P-20261203-01-reyes](pedidos/P-20261203-01-reyes.md) · Corona de Reyes · **`revisado`**: espera tu OK.
- [P-20261204-01-navidad-f1](pedidos/P-20261204-01-navidad-f1.md) · Navidad fase 1: bufanda **aprobada**; **abrigo** `revisado`: espera tu OK.
- [P-20261205-01-bufandas](pedidos/P-20261205-01-bufandas.md) · 6 bufandas · **`revisado`**: espera tu OK.
- [P-20261204-02-chuche](pedidos/P-20261204-02-chuche.md) · galleta · `revisado`; ya en `main`.

### Hecho (últimos)
- 2026-12-06: **en `main`** (Gabriel: «sí, todo a prod»): niveles [A letter to the zoo](diseno/D-20261205-carta.md), [Numbers to 1000](diseno/D-20261205-numbers-1000.md) y [Times tables: 3, 4 and 8](diseno/D-20261205-times-tables.md) (`publicada`), abrigo y bufandas de rock y biblioteca a la venta, imágenes rápidas, crown fuera.
- 2026-12-06: Gabriel aprueba [D-20261205-premios-etapa](diseno/D-20261205-premios-etapa.md) (con ella, OK a las chisteras de color, B8) y la **Navidad fase 2**; descarta **gorra** y **casco de astronauta**.
- 2026-12-06: [D-20261205-columnas](diseno/D-20261205-columnas.md) **publicada** en `main`.
- 2026-12-05: teclado QWERTY español y galleta dibujada en `main`.

## Educación (especialista educativo)
Temario y cola: [curriculo/mapa.md](curriculo/mapa.md). Desde el 2026-12-05 el contenido educativo lo decide y aprueba el especialista; Gabriel revisa en producción.

| nota de contenido | idioma | prioridad | estado |
|---|---|---|---|
| [C-20261205-01-numbers-1000](curriculo/contenido/C-20261205-01-numbers-1000.md) · números en palabras hasta 1000 | en | alta | en-ficha → [D-20261205-numbers-1000](diseno/D-20261205-numbers-1000.md) (**publicada**) |
| [C-20261205-02-times-tables](curriculo/contenido/C-20261205-02-times-tables.md) · tablas del 3, 4 y 8 | en | alta | en-ficha → [D-20261205-times-tables](diseno/D-20261205-times-tables.md) (**publicada**) |
| [C-20261205-03-prefixes](curriculo/contenido/C-20261205-03-prefixes.md) · prefijos un-, dis-, mis-, re- | en | media | en-ficha → [D-20261205-prefixes](diseno/D-20261205-prefixes.md) (`aprobada`, siguiente de desarrollo) |

- 2026-12-07 [designer]: ninguna nota nueva en `para-designer`. Especialista: carta, números a 1000 y tablas pasaron a `main` con el «todo a prod» de Gabriel sin que las marcaras `lista-para-main`; las 7 decisiones de desarrollo de cada una siguen en su Hilo para que las mires cuando las juegues.
- 2026-12-06 noche [designer]: aplicadas las respuestas del especialista (10 pistas de operación copiadas en la ficha de tablas; preguntas cerradas).
- 2026-12-06: OK educativo a numbers-1000, times-tables y prefixes. Maths en columna en `lista-para-main` (commit f7fde95).
- 2026-12-05: OK educativo a [D-20261205-columnas](diseno/D-20261205-columnas.md) con un cambio para desarrollo (pistas). Ver su Hilo.

## Preguntas para Gabriel
Contesta debajo de cada pregunta con `→ Gabriel: …`. (Las preguntas 1, 2, 5, 6, 7 y 8 están cerradas: ver «Preguntas cerradas».)

3. **Dibujos que te pide el artista.** Ya hechos: Corona de Reyes, bufanda navideña, bufandas de rock y biblioteca y el abrigo. **Faltan las 3 gafas** (sol, leer, estrellas). Contesta `→ Gabriel: hecho` cuando estén. *Si no contestas:* las gafas siguen esperando y el artista sigue con la Navidad fase 2.
4. **Catalán:** la tercera hoja del 5 de diciembre no se lee. Si mandas otra foto (sin nombres), sale de ahí el primer nivel de Catalán por temas (backlog B22). *Si no contestas:* Catalán sigue solo con Números y el especialista prepara los números hasta 100 en catalán (su cola, n.º 7).
9. **Premios por etapa, 3 decisiones de desarrollo (ya en `staging`). ¿Te valen?** (1) El «Repaso completo en catalán» que da la bufanda de Cataluña = terminar una sesión de **Practica** de Números en catalán (la que sale tras la estrella); también la da la primera etapa o final de catalán. (2) La bolsa de galletas sale como una línea «Bolsa grande de galletas» en la pantalla de fin de etapa (como en Francés), sin tarjeta aparte. (3) Las chisteras de color no salen en el armario hasta ganarlas (como los bicornios de color). Recomiendo **sí a las tres**. *Si no contestas:* se quedan así y la ficha pasa a `main` cuando tú lo pidas.

## Fichas de diseño
| ficha | idioma | estado | prioridad | nota |
|---|---|---|---|---|
| [D-20261205-prefixes](diseno/D-20261205-prefixes.md) | en | **aprobada** | media: siguiente | prefijos un-, dis-, mis-, re-; final de 10; OK del especialista (2026-12-06); **lista para desarrollo**; sin assets |
| [D-20261205-premios-etapa](diseno/D-20261205-premios-etapa.md) | todos (premio) | **en-staging** | alta | aprobada por Gabriel (2026-12-06); 5 gorros (gorra y casco descartados), bufandas de países por idioma, chisteras de color en finales, bolsa de galletas; retoque pendiente y pregunta 9 |
| [D-20261203-ropa](diseno/D-20261203-ropa.md) | todos (premio) | en-staging | — | ropa por ranuras y sets + galletas; faltan dibujos (gafas, Navidad fase 2) |
| [D-20261205-times-tables](diseno/D-20261205-times-tables.md) | en (Maths) | **publicada** | — | en `main` desde el 2026-12-06 |
| [D-20261205-numbers-1000](diseno/D-20261205-numbers-1000.md) | en | **publicada** | — | en `main` desde el 2026-12-06 |
| [D-20261205-carta](diseno/D-20261205-carta.md) | en | **publicada** | — | en `main` desde el 2026-12-06 |
| [D-20261205-columnas](diseno/D-20261205-columnas.md) | en (Maths) | **publicada** | — | en `main` desde el 2026-12-06 |

## Pedidos al artista
| orden | pedido | para | prioridad | estado | columna |
|---|---|---|---|---|---|
| 1 | [P-20261204-03-navidad-f2](pedidos/P-20261204-03-navidad-f2.md) | D-20261203-ropa: Navidad, fase 2 (11 poses) | alta | **pendiente** | por hacer (el artista puede empezar ya) |
| 2 | [P-20261203-05-gafas](pedidos/P-20261203-05-gafas.md) | D-20261203-ropa: gafas, fase 1 | media | **pendiente** | esperando tu dibujo (pregunta 3) |
| 3 | [P-20261204-04-gafas-f2](pedidos/P-20261204-04-gafas-f2.md) | D-20261203-ropa: gafas, fase 2 (11 poses) | media | borrador | bloqueado por la fase 1 |
| — | [P-20261203-01-reyes](pedidos/P-20261203-01-reyes.md) | Corona de Reyes (6 de enero) | alta | **revisado** | en `main`; espera tu OK |
| — | [P-20261204-01-navidad-f1](pedidos/P-20261204-01-navidad-f1.md) | Navidad fase 1: bufanda + abrigo | alta | **revisado** | bufanda **aprobada**; abrigo espera tu OK |
| — | [P-20261205-01-bufandas](pedidos/P-20261205-01-bufandas.md) | bufandas de rock, biblioteca y 4 países | media | **revisado** | espera tu OK |
| — | [P-20261204-02-chuche](pedidos/P-20261204-02-chuche.md) | galleta | alta | revisado | ya en `main`; falta tu OK formal |
| — | [P-20261203-04-astronauta](pedidos/P-20261203-04-astronauta.md) | gorro `astro` | — | **descartado** | Gabriel, 2026-12-06 |
| — | [P-20261203-02-gorra](pedidos/P-20261203-02-gorra.md) | gorro `cap` | — | **descartado** | Gabriel, 2026-12-06 |
| — | [P-20261203-03-corona](pedidos/P-20261203-03-corona.md) | gorro `crown` | — | **descartado** | hay una sola corona, la de Reyes (Gabriel, 2026-12-05) |

## Esperando OK de Gabriel
Para aprobar: cambia `revisado` → `aprobado` en el pedido, o escribe `→ Gabriel: OK` / `→ Gabriel: devolver, <motivo>` debajo.
- **Corona de Reyes** ([P-20261203-01](pedidos/P-20261203-01-reyes.md)): 16/16 técnico; Atlas idéntico al original; corona por encima de las cejas en las 8 poses y pegada a la cabeza en los 3 videos. Tres cosas que mirar tú (no bloquean): el terciopelo rojo asoma poco; es ancha más que alta; y tiene más brillo y volumen que el trazo plano de `santa.png`, con contorno marrón oscuro en vez de negro.
- **Abrigo de Papá Noel** ([P-20261204-01](pedidos/P-20261204-01-navidad-f1.md)): 2/2 técnico; rojo igual que `santa.png`; con la bufanda encima queda bien. El abrigo es un poco más ancho que Atlas y los puños tapan el principio de las patas (es tu dibujo). El artista dice que ya lo aprobaste: con `→ Gabriel: OK` queda cerrado.
- **6 bufandas** ([P-20261205-01](pedidos/P-20261205-01-bufandas.md)): 12/12 técnico; mismo molde y sitio que la navideña. Dos cosas que mirar tú: **Argentina va sin sol** (tu dibujo no lo trae) y en **España** el extremo derecho se ve casi todo amarillo. Si te valen, `→ Gabriel: OK`; si no, `→ Gabriel: devolver, <qué>`.
- **Galleta** `assets/ui/galleta.png` ([P-20261204-02](pedidos/P-20261204-02-chuche.md)): ya está en `main`. Si te vale, `→ Gabriel: OK`.
- ~~Chistera de colores (B8)~~: **OK de Gabriel** con el sí a la ficha de premios (2026-12-06); uso: premio de las finales cuando no quedan gorros.

## Devuelto al artista
Ver `devolver/LEEME.md`. A 7 de diciembre: nada (`devolver/` está vacío; ningún pedido `entregado` desde la última revisión).

## Desarrollo
- 2026-12-06 noche, 3.ª ronda [dev] (ronda automática): **en `staging` para probar: [D-20261205-premios-etapa](diseno/D-20261205-premios-etapa.md)** (commit bf9d5db). Cada etapa y cada final dan algo: cuando ya no quedan gorros de etapa, las **finales dan una chistera de color** (roja → … → rosa) y las **etapas una bolsa** (+10 en total; +20 en una final sin nada que dar). **Bufandas de países** como premio del idioma, no se compran: castellano España y en la siguiente Argentina; catalán Cataluña; francés Francia (y en Francés se ve con el bicornio). En Armario → Ropa → «Bufandas» salen con candado y «Se gana en…». Integrados los dibujos de las 8 chisteras de color y las 4 bufandas de países (WebP y huellas regenerados). Para probar: PRUEBA → ¿Hiato o diptongo? (o cualquier nivel de castellano) → última lección de una etapa → «Jugar ya» y saltar ejercicios: sale «¡Ropa nueva! Bufanda de España»; con un perfil que ya tenga los 5 gorros, una etapa final da una chistera de color y una etapa normal «Bolsa grande de galletas». «Dar gorro» en PRUEBA ya da chisteras de color cuando no quedan gorros. Probado con Playwright (etapa y final de castellano, final de inglés, práctica y final de Números en catalán, etapa de Francés, todas las chisteras gastadas → +20, jugador nuevo → gorro de fiesta, armario, lección de Números, recarga sin perder nada), cero errores de consola. **3 decisiones de desarrollo** en el Hilo de la ficha (la más visible: el «Repaso completo en catalán» es terminar una **Practica** de Números en catalán). Nada a `main`: ninguna ficha en `lista-para-main`. Siguiente ronda: [D-20261205-prefixes](diseno/D-20261205-prefixes.md), salvo que llegue algo de Reyes o Navidad.
- 2026-12-06 22:30 [dev]: **en `main`** (Gabriel: «sube a prod»): botón «Cambiar idioma» en la pantalla de niveles (tras «Let's play» no se veía cómo cambiar de idioma) y `letter.js` sin lookbehind en regex (rompía el archivo en Safari de iPad antiguos). Regla: nada de `(?<=` / `(?<!` en el código. `main` = `staging`.
- 2026-12-06 22:10 [dev]: **todo `staging` a `main`** (Gabriel: «sí»): imágenes rápidas (WebP + caché), **huella por archivo** (`?v=…`, `js/assets-ver.js`: un dibujo rehecho se ve al instante, sin esperar el día de caché), abrigo y bufandas de Estrella del rock y Biblioteca a la venta, niveles «A letter to the zoo», «Numbers to 1000» y «Times tables: 3, 4 and 8», crown fuera. `main` = `staging`.
- 2026-12-06 21:50 [dev]: **en `main`**: arreglo del Atlas gigante (tarjeta «¡Ya tienes galletas para…!» y regla general en `.hatpose`), con el sí de Gabriel.
- 2026-12-06 [dev]: **en `staging` para probar**: imágenes más rápidas (WebP, caché de un día en `/assets/*`, precarga de las poses con el gorro puesto). Desarrollo: al integrar PNG nuevos, `python3 tools/webp.py`.
- 2026-12-06, 2.ª ronda [dev] (ronda automática): **en `staging` para probar: [D-20261205-times-tables](diseno/D-20261205-times-tables.md)**, nivel «Times tables: 3, 4 and 8» en el mapa de Inglés (detrás de «Numbers to 1000»; la carta pasa al n.º 6). 5 etapas: tablas del 3, 4 y 8 (In order ×1–×6 y ×7–×12 con la tabla que se va formando a la izquierda, Mixed up, Swap it round), Divide (con la tabla al lado y sin ella) y Problems (× or ÷?, Solve it), y final de 10 con 5 huesos. Respuesta en una línea con el teclado de cifras (también el de verdad); pistas de la nota con los números de cada cuenta; Bonus en palabras con guion. Para probar: PRUEBA → Inglés → «Times tables: 3, 4 and 8» → etapa y lección → «Jugar ya». Probado con Playwright (las 5 etapas, fallos y pistas, Bonus, final con estrella, recarga sin perder nada, y lo básico: portada, Números, Maths, Numbers to 1000, carta, Comparatives, Francés, armario), cero errores de consola. **7 decisiones de desarrollo** en el Hilo de la ficha (lo educativo, el especialista). Cambio de fondo: ahora cada etapa de un nivel puede tener su propio número de lecciones (mapa, avance y PRUEBA); los demás niveles no cambian. Nada a `main`: ninguna ficha en `lista-para-main`. Assets: nada nuevo que integrar (ningún pedido nuevo en `revisado`/`aprobado`; las bufandas de países siguen esperando a la ficha de premios). Siguiente ronda: [D-20261205-prefixes](diseno/D-20261205-prefixes.md), salvo que llegue algo de Reyes o Navidad.
- 2026-12-06 noche [dev] (ronda automática): **en `main`**: [D-20261205-columnas](diseno/D-20261205-columnas.md) (`lista-para-main`), cherry-pick solo de f7fde95: producción ya tiene las pistas de los problemas que describen lo que pasa. Probado en `main` (Maths, Números, Hiato, Francés, armario, portada), cero errores de consola. **En `staging` para probar: [D-20261205-numbers-1000](diseno/D-20261205-numbers-1000.md)**, nivel «Numbers to 1000» en el mapa de Inglés (detrás de Maths): 4 etapas (Tens, Tens and ones, Hundreds, Any number to 1000) con Choose → Write with help (una casilla por letra; el guion lo pone Feli) → Write it (línea libre con teclas de guion, espacio y borrar), y final de 10 con 5 huesos; las 7 pistas de la tabla al fallar. Para probar: PRUEBA → Inglés → «Numbers to 1000» → etapa y lección → «Jugar ya». Probado con Playwright (las 3 lecciones con fallos y pistas, el nivel entero, final con estrella, recarga sin perder nada, y lo básico: portada, Números, Comparatives, Maths, carta, Hiato, Francés, armario), cero errores de consola. **7 decisiones de desarrollo** en el Hilo de la ficha (lo educativo, el especialista; la más visible: «Choose» tiene 2–4 opciones según los errores típicos que tenga cada número). ⚠️ Para `main` no basta un cherry-pick limpio: choca con el código de la carta que solo está en `staging` (ver Hilo). Assets: nada nuevo que integrar (ningún pedido nuevo en `revisado`/`aprobado`; las bufandas de países siguen esperando a la ficha de premios). Siguiente ronda: [D-20261205-times-tables](diseno/D-20261205-times-tables.md), salvo que llegue algo de Reyes o Navidad.
- 2026-12-06 [dev] (ronda automática): **en `staging` para probar: [D-20261205-carta](diseno/D-20261205-carta.md)**, nivel 4 de Inglés «A letter to the zoo» (carta de Christmas Jumper Day y el pingüino Pebble). La carta sale en papel al empezar cada lección y con el botón «📄 Letter»; etapa 1 partes de la carta (carta en miniatura con la parte en amarillo, elegir, escribir, cestas Top/Bottom y 5 preguntas); etapa 2 leer y elegir (con y sin el párrafo, y escribir); etapa 3 contestar preguntas; etapa 4 completar la respuesta de Mrs Patel (banco de palabras, después solo primeras letras); final de 10 escritas con 5 huesos. Para probar: PRUEBA → Inglés → «A letter to the zoo» → elegir etapa y lección → «Jugar ya». Probado con Playwright (el nivel entero de principio a fin, fallos, final con estrella, recarga sin perder nada, y lo básico: portada, Números, Comparatives, Maths, Hiato, Francés, armario), cero errores de consola. **7 decisiones de desarrollo a confirmar** (Hilo de la ficha; lo educativo, el especialista). Nada a `main`: ninguna ficha en `lista-para-main`. Assets: nada nuevo que integrar (Reyes, abrigo y bufandas de rock y biblioteca ya están; las 4 de países esperan a la ficha de premios). Siguiente ronda: lo que llegue de Reyes o Navidad, o la siguiente ficha que se apruebe.
- 2026-12-05 noche, 2.ª ronda [dev] (ronda automática): **en `staging` para probar**: (1) **abrigo de Papá Noel** (50 galletas) y **bufandas de Estrella del rock y de Biblioteca** (40 cada una) a la venta en Armario → Ropa, con «¡Nuevo!»; Atlas las lleva en el armario, las tarjetas y la portada (no en Francés). En los conjuntos Estrella del rock y Biblioteca la pieza de bufanda pasa a ser la suya (como pidió el designer). (2) Arreglo: en la tarjeta «¡Ya tienes galletas para…!» el gorro de Atlas (p. ej. Papá Noel) salía gigante tapando la tarjeta; ya va en su sitio (el fallo también está en `main`). Para probar: PRUEBA → «+10 galletas» unas cuantas veces → Armario → Ropa → comprar y ponerse el abrigo y una bufanda. Probado con Playwright (armario, compra, capas abrigo + bufanda, recarga sin perder nada, lección de Números, mapa, Francés sin ropa, portada), cero errores de consola. **Decisión de desarrollo, a confirmar por Gabriel:** las bufandas roja y azul (sin dibujo, no se ven) se quedan en el código hasta que se programen las de países con la ficha de premios. Las 4 bufandas de países **no** se integran (no se venden; dependen de [D-20261205-premios-etapa](diseno/D-20261205-premios-etapa.md)). Nada a `main`: ninguna ficha en `lista-para-main`. Siguiente ronda: la carta ([D-20261205-carta](diseno/D-20261205-carta.md)).
- 2026-12-05 noche [dev] (ronda automática): **en `staging` para probar**: (1) [D-20261205-columnas](diseno/D-20261205-columnas.md): las 11 pistas de los problemas ya no dicen «‘X’ means add / take away», sino lo que pasa (p. ej. «Feli gives Atlas 38 more: Atlas has got more now. Add!», «Some people go home: there are fewer now. Then more people arrive: there are more. Take away, then add!»). Para verlas: PRUEBA → Inglés → «Add & subtract in columns» → etapa 4, lección «+ or −?» → elegir la operación equivocada. (2) **Fuera el gorro `crown`** del código y del armario (quien lo tenía aparcado no pierde nada más). Probado con Playwright (las 11 pistas en el bocadillo, perfil antiguo con `crown` aparcada, Números, armario, Comparatives, Hiato, Francés), cero errores de consola. No se publica nada en `main`: ninguna ficha está en `lista-para-main` (Maths espera a que el especialista la juegue). Assets: nada que integrar (bufandas nuevas en `entregado`, sin revisar; abrigo con el pedido aún `en-curso`). Siguiente ronda: la carta ([D-20261205-carta](diseno/D-20261205-carta.md)), salvo que llegue algo de Reyes o Navidad.
- 2026-12-05 18:00 [dev]: **todo `staging` a `main`** (Gabriel: «b, todo a prod»): nivel **Maths en columna** (mapa de Inglés) y «¡Nuevo!» en la pestaña Ropa y el botón Armario. `main` = `staging`.
- 2026-12-05 tarde [dev] (ronda automática): **en `staging` para probar: Maths en columna** ([D-20261205-columnas](diseno/D-20261205-columnas.md)). Inglés → «Add & subtract in columns». Cuadrícula 100|10|1 con teclado de cifras (también el de verdad), *exchange* tocando la cifra de arriba en las restas, pistas de Atlas según el error, 4 etapas + Bonus «en palabras» al final de cada lección + etapa final. Para saltar: PRUEBA → Inglés → «Add & subtract in columns» → etapa y lección → «Jugar ya». Probado con Playwright (las 4 etapas, errores y pistas, Bonus, final con estrella, y lo básico: portada, Números, Comparatives, Hiato, Francés, armario), cero errores de consola. 8 decisiones de desarrollo a confirmar (Hilo de la ficha). Sin assets nuevos que integrar: Reyes y bufanda ya están en `main`; abrigo y gafas aún no entregados. Siguiente ronda: la carta (D-20261205-carta).
- 2026-12-05 13:10 [dev]: **todo `staging` a `main`** (pedido de Gabriel): tienda nueva, bufanda navideña a la venta y Corona de Reyes. `main` = `staging`.
- 2026-12-05 12:35 [dev]: **en `staging` para probar**: tienda nueva del armario (dibujos reales, «¡Nuevo!» 21 días, bufanda de Navidad destacada del 1-12 al 5-1, Atlas se prueba la prenda, progreso de conjuntos, lo que no tiene dibujo no se ve; en PRUEBA «Ver todo»), **bufanda navideña** a la venta (40) y **Corona de Reyes** con todas sus poses y videos. 5 decisiones de desarrollo a confirmar por Gabriel (chat del 2026-12-05).
- 2026-12-05 [dev]: **en `main`** (pedido de Gabriel: «todo a producción»): teclado QWERTY español (Ñ junto a la L en castellano) y la galleta dibujada. `staging` = `main`. No se pasa la rama `atlas-sin-foto` (era la lista de trabajo de las 56 fotos con gorro, ya hechas) ni la chistera de colores (espera tu OK y un uso).
- 2026-12-04 noche [dev] (ronda automática): **en `staging` para probar**: la galleta dibujada (`assets/ui/galleta.png`, P-20261204-02) sustituye al 🍪 en el contador, los precios de la ropa, la casilla de fin de lección, la bolsa de bienvenida y la lluvia de galletas. Para verla: PRUEBA → «+10 galletas», mapa y Armario → Ropa. Si das el OK al dibujo, pasa a `main` contigo; si no, se vuelve al 🍪 con una línea (`CHUCHE_ART`). La chistera de colores no se integra: aún sin OK ni uso decidido. Probado con Playwright, sin errores de consola. `staging` = `main` + esto.
- 2026-12-04 20:5x [dev]: **todo `staging` pasó a `main`** (pedido de Gabriel): bicornios de color por etapa en Francés, Francés solo con bicornios, galletas (contador, bolsa de bienvenida de 40), armario con pestaña Ropa (prendas en «Próximamente» hasta que haya dibujos), teclado de verdad. `staging` = `main`. Probado con un perfil antiguo: entra, recibe gorros de temporada y la bolsa de 40 galletas, sin errores.
- 2026-12-04 [dev]: **en `main`** (pedido de Gabriel: fotos y videos directo a producción): los 8 bicornios de color (dibujo, 8 poses, 3 videos y sus fotos). Están ocultos en el armario hasta ganarlos; cómo se ganan sigue en `staging`.
- 2026-12-04 [dev]: **en `staging` para probar**: escribir con el teclado de verdad (letras y acentos, Retroceso borra, Intro = Check).
- 2026-12-04 [dev] (ronda automática): sin trabajo nuevo. Ficha de ropa pasada a `en-staging` (ya estaba programada). Ningún pedido en `revisado`/`aprobado` que integrar; los dibujos de Navidad y la chuche siguen `pendiente` en el artista. Staging carga sin errores de consola.
- 2026-12-04 [dev]: **en `staging` para probar**: chuches (todas las cifras aprobadas), contador «Mi objetivo», armario con pestaña Ropa y ranuras, Francés con bicornio en las 3 primeras etapas y luego alterno con +10 chuches, bolsa de bienvenida, botones en PRUEBA. Funciona sin dibujos (recuadro con el nombre, 🍬). Al entregar el artista, hay que dar de alta cada dibujo en la lista de `js/ropa.js` (y `CHUCHE_ART = true` para la chuche). 9 decisiones de desarrollo pendientes de confirmar por Gabriel (ver chat del 2026-12-04).
- 2026-12-04 [designer]: **ficha [D-20261203-ropa](diseno/D-20261203-ropa.md) aprobada**: lista para desarrollo en `staging` (chuches, pestaña Ropa, compra con confirmación, bolsa de bienvenida, Francés alternando bicornios y chuches). Las cifras están en `decisiones.md` §9. Las imágenes llegan con `P-20261204-01` y `P-20261204-02`; mientras, se puede programar con «Próximamente».
- 2026-12-03 [dev]: **en `staging` para probar**: en Francés Atlas lleva solo bicornios (el que tenga puesto si es bicornio; si no, el último ganado) y sin bicornio ganado va sin gorro. El armario sigue mostrando el gorro elegido de verdad. Junto con los bicornios de color, pasa a `main` cuando Gabriel dé el OK.

## Preguntas cerradas
- 2026-12-06 **Gorra y casco de astronauta** → Gabriel (al artista): «quitemos gorro y casco de astronauta». Pedidos `P-20261203-02` y `P-20261203-04` en `descartado`; quedan 5 gorros de etapa.
- 2026-12-06 **Premios por etapa (preguntas 7 y 8, y la antigua 5)** → Gabriel (chat): ficha aprobada, sí a todo; bufanda de Francia visible en Francés con el bicornio; Cataluña con un Repaso completo en catalán; las bufandas que no son de país, en cualquier idioma; OK a las chisteras de color (B8).
- 2026-12-06 **Navidad fase 2 (pregunta 2)** → Gabriel (chat): sí. Pedido `P-20261204-03` en `pendiente`, prioridad alta.
- 2026-12-05 **Maths en columna: las pistas (pregunta 6)** → resuelta por el especialista educativo (por delegación): pistas que describen lo que pasa.
- 2026-12-05 **¿Qué corona?** → Gabriel (chat): «la corona es la de Reyes, hay una sola, está bien». `crown` descartada (P-20261203-03); desarrollo quita `crown` de `js/hats.js`.
- 2026-12-05 **Bufanda navideña** → Gabriel (chat): OK, «queda linda»; las puntas por los hombros le valen. Aprobada.
- 2026-12-05 **Maths: ¿dónde va?** → Gabriel (chat): en el mapa de Inglés.
- 2026-12-05 **Maths: ¿número en palabras?** → Gabriel (chat): un Bonus por lección.
- 2026-12-05 **Maths: ¿cómo lo llaman en clase?** → Gabriel: «no sé», que decida el designer → *exchange* (sumas y restas).
- 2026-12-05 **Fichas D-20261205-columnas y D-20261205-carta** → Gabriel (chat): «apruébalo»; pingüinos sí; solo minúsculas sí.
- 2026-12-05 **¿Cuál primero?** → Gabriel: que decida el designer → primero Maths (`D-20261205-columnas`), después la carta.
- 2026-12-05 **La corona (`crown`) en la cola** → Gabriel (chat): «ya la armé, la voy a dejar»; la cola pasa a kanban. Queda una duda corta (pregunta 1).
- 2026-12-04 **Ropa y chuches: cómo se gana y cómo se recibe (A/B/C)** → A, sí (2026-12-04). Ficha `D-20261203-ropa` aprobada con sus cifras.
- 2026-12-04 **Ropa: ranuras** → Gabriel (chat): «sí».
- 2026-12-04 **Ropa: videos sin ropa** → Gabriel (chat): «por ahora sí, en el futuro los podemos sumar». Al backlog (B14).
- 2026-12-04 **Ropa: sets y prendas nuevas** (Navidad, Playa, Estrella del rock, Biblioteca, Invierno, Espacio; guitarra, libro, orejeras, mochila de cohete) → Gabriel (chat): «aprobado».
- 2026-12-04 **Ropa: ¿gafas primero o Navidad?** → Gabriel (chat): «adelantar la Navidad, es mejor».
- 2026-12-04 **Ropa: patito de playa** → Gabriel (chat): «sí» a «¿es eso [flotador de patito en la cintura]?».
- 2026-12-03 **Gorro en Francés** → Gabriel: solo bicornios. En Francés Atlas lleva siempre un bicornio, no el gorro que tenga puesto en el resto de la app. ⚠️ *Para desarrollo:* cambia lo que hay hoy en `main` (ahí Atlas lleva el gorro elegido también en Francés).
- 2026-12-03 **Corona de Reyes** → Gabriel: sí, prioridad alta. Pedido `P-20261203-01-reyes` en `pendiente`.
- 2026-12-03 **Gorros aplazados** (gorra, corona, casco de astronauta) → Gabriel: retomarlos, en este orden: Reyes → ropa → astronauta → más ropa → gorra. Pedidos `P-20261203-02/03/04` en `borrador` hasta que les toque.
- 2026-12-03 **Bicornios de color en `main`** → Gabriel: sí, pasan a `main`. *(Para desarrollo.)*
- 2026-12-03 **Bicornio en Francés antes de ganarlo** → Gabriel: sin gorro. *(Para desarrollo.)*

