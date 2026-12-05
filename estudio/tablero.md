# Tablero del estudio

Última ronda del designer: 2026-12-05 (ronda automática, sin novedades: ninguna entrega, ninguna respuesta tuya; las preguntas 1-7 siguen abiertas)

## Respuestas de Gabriel del 2026-12-05 (chat, apuntadas por dev; el designer las ordena)
- Fichas **D-20261205-columnas** y **D-20261205-carta: aprobadas** («apruébalo»). Maths en el mapa de Inglés · Bonus de número en palabras por lección · exchange/carry/borrow: «no sé» (decide el designer) · pingüinos: sí · solo minúsculas: sí · cuál primero: «que decida el game designer».
- Corona (`crown`) en la cola: «ya la armé, la voy a dejar; también puede trabajar a modo kanban: tiene sus prioridades, pero si entran cosas las pueden trabajar».
- Navidad fase 2: Gabriel pregunta qué es la fase 2 (se le explica en el chat); sigue abierta.

## Preguntas para Gabriel
Contesta debajo de cada pregunta con `→ Gabriel: …`.

1. **La corona (`crown`) en la cola.** No la nombraste en el orden. ¿Dónde va, o se queda aparcada?
2. **Set de Navidad, fase 2 (las otras 11 poses) → [P-20261204-03-navidad-f2](pedidos/P-20261204-03-navidad-f2.md)**, en `borrador`. ¿Cuándo entra en la cola?
   - **A)** Justo después de la fase 1 (antes del astronauta), para que Atlas lleve la ropa de Navidad en todo el juego estas fiestas.
   - **B)** En su sitio de «más ropa», detrás del astronauta (en diciembre la ropa de Navidad se vería solo en el armario, las tarjetas y la portada).
3. **Dibujos que te pide el artista (bloquean la cola).** La Corona de Reyes ([P-20261203-01](pedidos/P-20261203-01-reyes.md)) y la bufanda + abrigo de Navidad ([P-20261204-01](pedidos/P-20261204-01-navidad-f1.md)) necesitan un **dibujo nuevo** hecho por ti en Gemini/ChatGPT y guardado en `AI-Studio/referencias/ejemplos/`: el artista coloca y limpia, pero no dibuja ilustraciones con volumen. Para Reyes (6 de enero) va justo de tiempo. ¿Puedes generarlos? (Contesta con `→ Gabriel: hecho` cuando estén.)
4. **Ficha [D-20261205-columnas](diseno/D-20261205-columnas.md) (Maths: sumas y restas en columna + problemas).** Cuentas nuevas; la etapa 3 entera es para dos llevadas seguidas en la resta, lo que le cuesta a Feli. Sin assets.
   - 4a. **¿Dónde va?** A) en el mapa de Inglés, junto a Comparatives (*recomendado*) · B) asignatura nueva «Maths» en la portada.
   - 4b. **¿El número en palabras?** A) solo cifras · B) un Bonus por lección: «Write 324 in words» (*recomendado*) · C) todos los resultados también en palabras.
   - 4c. **¿Cómo lo llaman en clase?** A) *exchange* · B) *borrow* / *carry* · C) otra (dímela).
   - 4d. ¿Aprobada? (`propuesta` → `aprobada`, o dime qué cambiar.)
5. **Ficha [D-20261205-carta](diseno/D-20261205-carta.md) (English: carta nueva, Christmas Jumper Day y el pingüino Pebble).** Partes de la carta → elegir → contestar → escribir la carta de respuesta. Sin assets.
   - 5a. **La carta:** A) me vale · B) otro tema (¿cuál?).
   - 5b. **Mayúsculas y puntos:** A) solo palabras en minúscula; nombres y frases enteras se eligen (*recomendado*, sale ya) · B) añadir tecla de mayúscula y puntuación ya (más trabajo; hoy en el backlog, B18).
   - 5c. ¿Aprobada?
6. **¿Cuál primero?** A) Maths (lo que le cuesta ahora) · B) English · C) las dos a la vez.
7. **Catalán:** la tercera hoja del 5 de diciembre no se lee. Si mandas otra foto (sin nombres), sale de ahí el primer nivel de Catalán por temas (backlog B22).

## Desarrollo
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

## Fichas de diseño
| ficha | idioma | estado | nota |
|---|---|---|---|
| [D-20261203-ropa](diseno/D-20261203-ropa.md) | todos (premio) | en-staging | ropa por ranuras y sets + chuches: en `staging` para que Gabriel la pruebe; faltan los dibujos (P-20261204-01/02) |
| [D-20261205-columnas](diseno/D-20261205-columnas.md) | en (Maths) | propuesta | sumas y restas de 3 cifras en columna con llevadas (etapa 3: dos llevadas seguidas) + problemas de 1 y 2 operaciones con frase de solución; cuadrícula 100\|10\|1 y teclado de cifras nuevos; sin assets (preguntas 4 y 6) |
| [D-20261205-carta](diseno/D-20261205-carta.md) | en | propuesta | carta nueva (Christmas Jumper Day, pingüino Pebble): partes de la carta, cloze con elección, respuestas escritas y carta de respuesta; sin assets (preguntas 5 y 6) |

## Pedidos al artista
| pedido | para | prioridad | estado |
|---|---|---|---|
| [P-20261203-01-reyes](pedidos/P-20261203-01-reyes.md) | Corona de Reyes (regalo 6 de enero) | alta | pendiente (1.º en la cola; espera tu dibujo: pregunta 3) |
| [P-20261204-01-navidad-f1](pedidos/P-20261204-01-navidad-f1.md) | D-20261203-ropa: bufanda navideña + abrigo, fase 1 (dibujo + Atlas sentado) | alta | pendiente (2.º; espera tu dibujo: pregunta 3) |
| [P-20261204-02-chuche](pedidos/P-20261204-02-chuche.md) | D-20261203-ropa: dibujo de galleta `assets/ui/galleta.png` | alta | **revisado** (espera tu OK) |
| [P-20261204-03-navidad-f2](pedidos/P-20261204-03-navidad-f2.md) | D-20261203-ropa: bufanda navideña + abrigo, fase 2 (11 poses) | alta | borrador (pregunta 2) |
| [P-20261203-04-astronauta](pedidos/P-20261203-04-astronauta.md) | gorro `astro` | media | borrador (3.º en la cola) |
| [P-20261203-05-gafas](pedidos/P-20261203-05-gafas.md) | D-20261203-ropa: gafas, fase 1 (dibujo + Atlas sentado) | media | borrador (detrás del astronauta) |
| [P-20261204-04-gafas-f2](pedidos/P-20261204-04-gafas-f2.md) | D-20261203-ropa: gafas, fase 2 (11 poses) | media | borrador (detrás de gafas fase 1) |
| [P-20261203-02-gorra](pedidos/P-20261203-02-gorra.md) | gorro `cap` | baja | borrador (último en la cola) |
| [P-20261203-03-corona](pedidos/P-20261203-03-corona.md) | gorro `crown` | baja | borrador (sin colocar: pregunta 1) |

## Esperando OK de Gabriel
Para aprobar: cambia `revisado` → `aprobado` en el pedido, o escribe `→ Gabriel: OK` / `→ Gabriel: devolver, <motivo>` debajo.
- **Galleta** `assets/ui/galleta.png` ([P-20261204-02](pedidos/P-20261204-02-chuche.md)): pasa el primer filtro. Se lee bien a 32 px; contorno marrón muy oscuro (no negro puro) y tono galleta más suave que los gorros, tal como se pidió. Con tu OK, desarrollo la pone en lugar del 🍪.
- **Chistera de colores** (8 colores: `assets/hats/tophat-<color>.png` y `assets/atlas-sitting-tophat-<color>.png`, backlog B8): el artista la rehizo; ahora el contorno es continuo (visto ampliado) y los colores son tan vivos como los del bicornio aprobado. Si das el OK, ¿para qué se usa? Hoy no tiene uso decidido (igual que los colores de fiesta, pirata y Papá Noel, B9).

## Devuelto al artista
Ver `devolver/LEEME.md`. A 4 de diciembre: nada (`devolver/` está vacío; la chistera de colores volvió corregida y está arriba, esperando tu OK).
