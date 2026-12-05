# Tablero del estudio

Última ronda del designer: 2026-12-05, tarde (OK de Gabriel a la bufanda navideña apuntado; abierto el pedido de bufandas de Estrella del rock, Biblioteca y países; el abrigo aún no ha llegado; nota lingüística sobre las pistas de Maths)

## Cómo funciona la cola (kanban, Gabriel 2026-12-05)
Hay prioridades, pero lo que entra se trabaja cuando haya hueco, sin esperar a que se acabe lo anterior. **Desarrollo y el artista cogen siempre lo de más arriba en «Por hacer» que puedan hacer.** Nada pasa por delante de la Corona de Reyes ni del set de Navidad fase 1: si llega su dibujo, se hacen primero.

## Kanban

### Por hacer (por prioridad)
**Desarrollo**
0. ~~**Para desarrollo** · [D-20261205-columnas](diseno/D-20261205-columnas.md): cambiar las pistas de palabras clave.~~ **Hecho en `staging` (2026-12-05 noche).** Falta que el especialista la juegue y la marque `lista-para-main`; entonces desarrollo la publica.
1. [D-20261205-carta](diseno/D-20261205-carta.md) · carta de los pingüinos · prioridad media.

Integración de assets (va antes que las fichas, por el kanban: Reyes y Navidad pasan delante):
- ~~**Quitar el gorro `crown`**~~ **Hecho en `staging` (2026-12-05 noche)**: ya no sale en el armario. Pasa a `main` cuando Gabriel lo pida (no es una ficha de contenido).
- **Corona de Reyes** ([P-20261203-01](pedidos/P-20261203-01-reyes.md)): `revisado`, 16 archivos en `assets/`. Integrar (id `reyes` en `js/hats.js`) en cuanto Gabriel dé el OK; se puede preparar en `staging` ya.
- **Bufanda navideña**: **aprobada** por Gabriel y ya en `main`. Nada más que integrar hasta que lleguen el abrigo o las bufandas nuevas.

**Artista** (los que no esperan a nadie; Reyes y Navidad fase 1 van antes en cuanto lleguen sus dibujos)
0. **Abrigo de Papá Noel** ([P-20261204-01](pedidos/P-20261204-01-navidad-f1.md)) · alta · Gabriel dice que «ya está listo»: súbelo y pon `entregado`.
1. [P-20261203-04-astronauta](pedidos/P-20261203-04-astronauta.md) · casco `astro` · media · dibujo ya hecho.
2. **[P-20261205-01-bufandas](pedidos/P-20261205-01-bufandas.md)** · bufandas de Estrella del rock, Biblioteca, España, Argentina, Francia y Cataluña (fase 1) · media · **nuevo**, dibujos e imágenes ya de Gabriel.
3. [P-20261203-02-gorra](pedidos/P-20261203-02-gorra.md) · gorra `cap` · baja · dibujo ya hecho.
5. [P-20261204-04-gafas-f2](pedidos/P-20261204-04-gafas-f2.md) · gafas, 11 poses · media · `borrador`: bloqueado hasta que se apruebe la fase 1.

### Esperando a Gabriel
**Un dibujo tuyo** (Gemini/ChatGPT → `AI-Studio/referencias/ejemplos/`; ver `estudio/prompts-ropa.md`). En cuanto llegue, el artista lo hace con esta prioridad:
1. [P-20261203-05-gafas](pedidos/P-20261203-05-gafas.md) · gafas de sol, de leer y de estrellas, fase 1 · media · `pendiente`.

**Una respuesta tuya**
- [P-20261204-03-navidad-f2](pedidos/P-20261204-03-navidad-f2.md) · Navidad, las otras 11 poses · alta · `borrador` (pregunta 2).
- Bufandas de países: cómo se ganan (pregunta 5). Los dibujos no esperan; el código sí.
- [D-20261205-columnas](diseno/D-20261205-columnas.md) en `staging`: pruébalo y mira las pistas de los problemas (pregunta 6).

**Tu OK** (ver «Esperando OK de Gabriel», abajo): **Corona de Reyes** (`revisado`), galleta (`P-20261204-02`, ya en `main`) y chistera de colores (B8).

### En curso
- [P-20261204-01-navidad-f1](pedidos/P-20261204-01-navidad-f1.md) · artista · `en-curso`: bufanda **aprobada** y en `main`; falta subir el **abrigo** de Papá Noel (Gabriel: «ya está listo»; en la última ronda aún no estaba en `assets`).

### Revisado / en staging
- [D-20261205-columnas](diseno/D-20261205-columnas.md) · Maths en columna · **`en-staging`**: pistas nuevas ya en `staging`; espera a que el especialista la juegue y la marque `lista-para-main`.
- [P-20261203-01-reyes](pedidos/P-20261203-01-reyes.md) · Corona de Reyes (dibujo, 8 poses, 3 videos, 4 fotos) · **`revisado`**: pasa el primer filtro; espera tu OK.
- [D-20261203-ropa](diseno/D-20261203-ropa.md) · ropa y galletas · `en-staging` (lo que no depende de dibujos ya está en `main`; faltan los dibujos de la ropa).
- [P-20261204-02-chuche](pedidos/P-20261204-02-chuche.md) · galleta `assets/ui/galleta.png` · `revisado`; ya está en `main` con tu «todo a producción».
- Chistera de colores (B8) · pasa el primer filtro; sin uso decidido.

### Hecho (últimos)
- 2026-12-05: teclado QWERTY español y galleta dibujada en `main`.
- 2026-12-04: bicornios de color (8 poses, videos), Francés solo con bicornios, galletas, pestaña Ropa y teclado de verdad en `main`.

## Educación (especialista educativo)
Temario y cola: [curriculo/mapa.md](curriculo/mapa.md). Desde el 2026-12-05 el contenido educativo lo decide y aprueba el especialista; Gabriel revisa en producción.

| nota de contenido | idioma | prioridad | estado |
|---|---|---|---|
| [C-20261205-01-numbers-1000](curriculo/contenido/C-20261205-01-numbers-1000.md) · números en palabras hasta 1000 | en | alta | para-designer |
| [C-20261205-02-times-tables](curriculo/contenido/C-20261205-02-times-tables.md) · tablas del 3, 4 y 8 | en | alta | para-designer |
| [C-20261205-03-prefixes](curriculo/contenido/C-20261205-03-prefixes.md) · prefijos un-, dis-, mis-, re- | en | media | para-designer |

- 2026-12-05: OK educativo a [D-20261205-columnas](diseno/D-20261205-columnas.md) con un cambio para desarrollo (pistas). Ver su Hilo.

## Encargo para el designer (Gabriel, 2026-12-05 19:41, chat: «pasa»)
**Tapar el hueco de premios por etapa.** Hoy fuera de Francés hay ~24 momentos que dan gorro (cada etapa y cada final) y solo 5 gorros de etapa (fiesta, chef, pirata, vikingo, chistera): a partir del 5.º, cerrar una etapa solo da +5 galletas. Gabriel aprueba la dirección:
- volver a meter como gorros de etapa los aparcados que ya tienen dibujo y que el artista puede hacer: **gorra** y **casco de astronauta** (la corona `crown` está descartada por Gabriel);
- las **bufandas de países** como premio por etapa de su idioma (Argentina y España en castellano, Francia en francés, Cataluña en catalán), ya decididas;
- y lo que haga falta para que cada etapa y cada final tengan algo, sin romper la economía (galletas, tienda).
Designer: propuesta concreta con la tabla de qué da cada etapa/final por idioma, en una ficha nueva; las cifras y el orden son propuesta tuya para que Gabriel confirme.

## Preguntas para Gabriel
- **Bufandas de países: contestado (2026-12-05).** Argentina y España en castellano; Francia solo en francés; Cataluña solo en catalán; Estrella del rock y Biblioteca con bufanda propia dibujada por Gabriel. → Hecho por el designer: pedido [P-20261205-01-bufandas](pedidos/P-20261205-01-bufandas.md) abierto en `pendiente`; cómo se ganan las de países, en la pregunta 5.
Contesta debajo de cada pregunta con `→ Gabriel: …`.

1. *(Cerrada: hay una sola corona, la de Reyes. Ver «Preguntas cerradas».)*
2. **Set de Navidad, fase 2 (las otras 11 poses) → [P-20261204-03-navidad-f2](pedidos/P-20261204-03-navidad-f2.md)**, en `borrador`. Te lo explicamos en el chat: fase 1 = Atlas con la ropa en el armario, las tarjetas y la portada; fase 2 = también en los ejercicios. ¿Cuándo entra?
   - **A)** Justo después de la fase 1, para que Atlas lleve la ropa de Navidad en todo el juego estas fiestas.
   - **B)** Más tarde, como «más ropa», detrás del astronauta.
3. **Dibujos que te pide el artista.** Ya hechos: Corona de Reyes, bufanda navideña, bufandas de rock y biblioteca y (dices) el abrigo. **Faltan las 3 gafas** (sol, leer, estrellas). Contesta `→ Gabriel: hecho` cuando estén.
4. **Catalán:** la tercera hoja del 5 de diciembre no se lee. Si mandas otra foto (sin nombres), sale de ahí el primer nivel de Catalán por temas (backlog B22).
5. **Bufandas de países: ¿cómo se ganan?** Dijiste en qué idioma va cada una; falta el «cómo».
   - **A) (te lo recomiendo)** Son **premio del idioma, no se compran**: la próxima etapa que Feli complete en ese idioma (contando desde que salgan) le da la bufanda, además de lo de siempre. Castellano: primero España y en la siguiente etapa Argentina; Catalán: Cataluña; Francés: Francia. Es la «familia de premios por idioma» que te gusta (backlog B5/B6) y da a Catalán su primer premio propio. Ojo: en Catalán solo hay Números; si ya está terminado, Cataluña llega con el próximo nivel de Catalán (B22).
   - **B)** Se compran con **40 galletas**, como las demás, pero solo aparecen en la tienda abierta desde el mapa de ese idioma. Más flexible, pero a un niño de 8 años le costará entender por qué una bufanda «desaparece» de la tienda.
   - Y en las dos: **en Francés la ropa no se ve** (decidido el 2026-12-04). ¿La bufanda de Francia es la excepción y Atlas sí puede llevarla en Francés, con el bicornio? (Recomiendo **sí**: si no, se gana en Francés y no se ve nunca en Francés.)
6. ~~Maths en columna: las pistas de los problemas.~~ **Resuelta por el especialista educativo (2026-12-05, por delegación de Gabriel)**: valen las 8 decisiones de desarrollo; las pistas «‘X’ means add» se cambian por las que describen lo que pasa. Ver «Educación».

## Fichas de diseño
| ficha | idioma | estado | prioridad | nota |
|---|---|---|---|---|
| [D-20261205-columnas](diseno/D-20261205-columnas.md) | en (Maths, mapa de Inglés) | **en-staging** | **alta: 1.ª** | sumas y restas de 3 cifras en columna con *exchange* (etapa 3: dos seguidas) + problemas con frase de solución; Bonus «en palabras»; cuadrícula 100\|10\|1 y teclado de cifras nuevos; sin assets. **Lista para desarrollo.** |
| [D-20261205-carta](diseno/D-20261205-carta.md) | en | aprobada | media: 2.ª | carta de Christmas Jumper Day y el pingüino Pebble: partes de la carta, elegir, contestar, carta de respuesta; solo minúsculas; sin assets |
| [D-20261203-ropa](diseno/D-20261203-ropa.md) | todos (premio) | en-staging | — | ropa por ranuras y sets + galletas; faltan los dibujos de la ropa |

Por qué Maths primero (designer, por delegación de Gabriel): trabaja lo que a Feli le cuesta **ahora** (dos llevadas en la resta, problemas sin hacer) y lo está dando en clase; la carta reutiliza mecánicas, sale rápida cuando haya hueco y su tema sirve todo diciembre.

## Pedidos al artista
| orden | pedido | para | prioridad | estado | columna |
|---|---|---|---|---|---|
| 1 | [P-20261203-01-reyes](pedidos/P-20261203-01-reyes.md) | Corona de Reyes (6 de enero) | alta | **revisado** | esperando tu OK; desarrollo puede prepararla |
| 2 | [P-20261204-01-navidad-f1](pedidos/P-20261204-01-navidad-f1.md) | D-20261203-ropa: bufanda navideña + abrigo, fase 1 | alta | en-curso | bufanda **aprobada** y en `main`; falta subir el abrigo |
| 3 | [P-20261204-03-navidad-f2](pedidos/P-20261204-03-navidad-f2.md) | D-20261203-ropa: Navidad, fase 2 (11 poses) | alta | borrador | esperando tu respuesta (pregunta 2) y la fase 1 |
| 4 | [P-20261203-04-astronauta](pedidos/P-20261203-04-astronauta.md) | gorro `astro` | media | **pendiente** | por hacer (el artista puede empezar ya) |
| 5 | [P-20261203-05-gafas](pedidos/P-20261203-05-gafas.md) | D-20261203-ropa: gafas, fase 1 | media | **pendiente** | esperando tu dibujo |
| 5b | [P-20261205-01-bufandas](pedidos/P-20261205-01-bufandas.md) | D-20261203-ropa: bufandas de rock, biblioteca y 4 países, fase 1 | media | **pendiente** | por hacer, detrás del astronauta (nuevo) |
| 6 | [P-20261204-04-gafas-f2](pedidos/P-20261204-04-gafas-f2.md) | D-20261203-ropa: gafas, fase 2 (11 poses) | media | borrador | bloqueado por la fase 1 |
| 7 | [P-20261203-02-gorra](pedidos/P-20261203-02-gorra.md) | gorro `cap` | baja | **pendiente** | por hacer |
| — | [P-20261203-03-corona](pedidos/P-20261203-03-corona.md) | gorro `crown` | — | **descartado** | hay una sola corona, la de Reyes (Gabriel, 2026-12-05) |
| — | [P-20261204-02-chuche](pedidos/P-20261204-02-chuche.md) | D-20261203-ropa: galleta | alta | revisado | ya en `main`; falta tu OK formal |

## Esperando OK de Gabriel
Para aprobar: cambia `revisado` → `aprobado` en el pedido, o escribe `→ Gabriel: OK` / `→ Gabriel: devolver, <motivo>` debajo.
- **Corona de Reyes** ([P-20261203-01](pedidos/P-20261203-01-reyes.md)): 16/16 técnico; Atlas idéntico al original; corona por encima de las cejas en las 8 poses y pegada a la cabeza en los 3 videos; se distingue bien de `crown.png`. Tres cosas que mirar tú (no bloquean): el terciopelo rojo asoma poco; es más ancha que `crown.png`, no más alta; y tiene más brillo y volumen que el trazo plano de `santa.png`, con contorno marrón oscuro en vez de negro.
- **Galleta** `assets/ui/galleta.png` ([P-20261204-02](pedidos/P-20261204-02-chuche.md)): pasa el primer filtro y ya está en `main` (con tu «todo a producción» del 2026-12-05). Si te vale, escribe `→ Gabriel: OK` y la doy por aprobada.
- **Chistera de colores** (8 colores: `assets/hats/tophat-<color>.png` y `assets/atlas-sitting-tophat-<color>.png`, backlog B8): el artista la rehizo; ahora el contorno es continuo (visto ampliado) y los colores son tan vivos como los del bicornio aprobado. Si das el OK, ¿para qué se usa? Hoy no tiene uso decidido (igual que los colores de fiesta, pirata y Papá Noel, B9).

## Devuelto al artista
Ver `devolver/LEEME.md`. A 5 de diciembre: nada (Reyes y la bufanda pasan el primer filtro) (`devolver/` está vacío; la chistera de colores volvió corregida y está arriba, esperando tu OK).

## Desarrollo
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

