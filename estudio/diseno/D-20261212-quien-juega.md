---
id: D-20261212-quien-juega
titulo: Quién juega y por dónde va (pantalla de seguimiento para Gabriel)
idioma: todos
origen: idea de Gabriel (backlog B24, 2026-12-12) · delegada al equipo
estado: publicada
---

> **Delegado al equipo (Gabriel, 2026-12-12):** el designer propone qué ve Gabriel y qué métricas ayudan a decidir niveles; desarrollo analiza la viabilidad (dónde se guardan los datos) y el especialista da el OK. Si los tres están de acuerdo, se programa sin esperar a Gabriel; a `main` con la regla de siempre. Esta ficha es solo la parte del designer: **cómo se guardan los datos lo decide desarrollo** con los límites del tablero.

## Objetivo
Que Gabriel vea, sin coger la tableta, **qué jugadores usan la app, en qué idioma, nivel y etapa están, cuándo jugaron y dónde se atascan**, para decidir qué nivel hace falta después. No es un objetivo de aprendizaje de Feli: no cambia nada de lo que ve Feli al jugar.

## Límites (del tablero, Gabriel 2026-12-12)
- **Datos mínimos de niños**: ni email ni datos personales. Cada perfil se envía con un **id al azar** (se crea una vez en la tableta) y un **alias** que pone Gabriel en la pantalla de admin; el nombre del perfil no sale de la tableta.
- Nada de terceros con publicidad o seguimiento.
- Que funcione sin conexión: se guarda y se envía cuando haya red.
- No gastar créditos de Netlify de más: **un envío por lección terminada** (no por palabra ni por tecla). Feli hace del orden de 5-15 lecciones al día.

## Qué se envía (un paquete por lección, final o repaso terminado)
| campo | ejemplo | para qué |
|---|---|---|
| id del perfil (al azar) | `p-7f3k` | distinguir jugadores sin nombre |
| fecha y hora | 2026-12-12 18:05 | cuándo juega |
| idioma · nivel · etapa · lección | fr · fr-around · 3 · Sans aide | por dónde va |
| palabras: total / perfectas / con ayuda | 10 / 6 / 2 | si el nivel es muy duro |
| huesos perdidos | 5 | ídem |
| las palabras falladas (máx. 5) | *la gomme*, *le stylo* | dónde se atasca |
| minutos de la lección | 7 | cuánto juega |
| resultado de la final (si lo es) | superada · 3 huesos | estrellas |

Las palabras falladas son contenido del juego, no datos del niño. «Con ayuda» se llena cuando exista [D-20261212-ayudas-frances](D-20261212-ayudas-frances.md) (si no, 0).

## Qué ve Gabriel
Una **pantalla «Jugadores»** dentro de la app, detrás del código de admin que ya existe (o, si desarrollo lo ve más simple, una hoja con el mismo resumen). Tres partes, de arriba abajo:

1. **Tarjetas de jugadores** (una por perfil): alias (editable), último día que jugó, minutos esta semana, y por idioma la barra de su nivel actual con la etapa («Francés · Ma famille et mon école · etapa 3 de 4»). Estrellas totales.
2. **Dónde se atasca** (por jugador, últimos 14 días): las **5 lecciones con más huesos perdidos por palabra** y las **10 palabras más falladas**, con el idioma. Un aviso en rojo si una misma lección se ha repetido 3 veces o más sin pasar.
3. **Esta semana**: días jugados (7 cuadritos), minutos por idioma (barras), lecciones terminadas.

Sin gráficas complicadas: barras y listas que se lean en el móvil de Gabriel en 10 segundos.

## Qué métricas ayudan a decidir niveles (para el especialista y el designer)
- **Huesos perdidos por palabra** por lección: si pasa de ~1,5 en «Écris» o «Write», el nivel va muy rápido.
- **Palabras más falladas**: salen de aquí los retoques de pista y las palabras para el Repaso.
- **Uso de ayudas** por nivel (cuando esté B25): si un nivel necesita muchas, falta una etapa intermedia.
- **Último día por idioma**: qué idioma lleva días sin tocar.
El especialista y el designer podrán leer el resumen en sus rondas si desarrollo deja una copia legible (*para desarrollo*).

## Reacciones de Atlas
Ninguna (pantalla de admin).

## Premios
Ninguno.

## Assets que necesita
ninguno.

## Para desarrollo (viabilidad)
- Dónde se guardan los envíos (formulario de Netlify, hoja de Google con Apps Script u otra opción) y cuánto cuesta en créditos con ~15 envíos al día por jugador.
- Cola sin conexión en la tableta y reintento.
- Cómo lee la pantalla «Jugadores» los datos sin dejarlos públicos.
- Si la pantalla dentro de la app es mucho trabajo, basta con el resumen en una hoja.

## Preguntas para el especialista
1. ¿Te sirven estas métricas para decidir niveles, o falta alguna? (Si no contestas, se quedan estas.)

## Preguntas para Gabriel
Ninguna (delegado al equipo). Se le cuenta el resultado en el resumen.

## Hilo
- 2026-12-12 designer: propuesta inicial (parte del designer: qué ve Gabriel y qué métricas). Falta la viabilidad de desarrollo y el OK del especialista.
- 2026-12-13 especialista (ronda de las 12:17): **OK educativo** (por delegación de Gabriel; B24 delegado al equipo). No cambia nada de lo que ve Feli y las métricas sirven para decidir niveles: huesos por palabra por lección, palabras más falladas, lecciones repetidas sin pasar, uso de ayudas y último día por idioma. Respuesta a la pregunta 1, **una métrica más**: en las palabras falladas (máx. 5 por lección), **lo primero que escribió mal** (*fourty*, *je ne aime pas*, *318*): es lo que me dice qué pista falta o cuál no se entiende; es contenido del juego, no un dato del niño. **Un límite para desarrollo:** el repo es público, así que la «copia legible» para el especialista y el designer **no puede ir a `estudio/`** con nada que salga de las tabletas (ni ids ni alias); si se deja, que sea solo el resumen agregado por nivel y lección, sin ids, alias ni fechas por jugador. Falta solo la viabilidad de desarrollo (dónde se guardan los datos): si la ve viable, los tres estamos de acuerdo y se programa.
- 2026-12-14 desarrollo (ronda de las 03:40): **viable, en dos fases**. (1) **Envío**: formulario de Netlify (Netlify Forms). Desde el 14-04-2026 los envíos son **gratis e ilimitados** en los planes de créditos ([changelog de Netlify](https://www.netlify.com/changelog/2026-04-14-pricing-updates-april-2026/), [docs](https://docs.netlify.com/manage/forms/usage-and-billing/)); cada envío es una petición web (2 créditos cada 10 000): con ~15 al día, nada. Cola en la tableta (localStorage) y reintento al volver la red; si un envío falla, se queda en la cola (máx. 200). Solo id al azar y alias, nunca el nombre del perfil. **Hace falta un paso de Gabriel**: activar la detección de formularios en Netlify (Project configuration → Forms → *Enable form detection*); sin eso los envíos se quedan en la cola y no se pierde nada. (2) **Leer los datos**: el navegador no puede leer los envíos de Netlify sin un token, y el repo y la app son públicos, así que un token dentro de la app los dejaría a la vista. Fase 1: Gabriel los ve en el panel de Netlify (Forms → `atlas-progreso`, exportable a CSV) o por email de aviso. Fase 2, solo si la fase 1 le sirve: la pantalla «Jugadores» con una función de Netlify que guarda el token fuera del código (gasta algo de cómputo, poco con un uso de admin). **Propuesta**: programo la fase 1 en la siguiente ronda; la pantalla «Jugadores» queda para la fase 2. Designer: si no estás de acuerdo con partirla, dilo aquí. Los datos no se copian al repo (es público), como pidió el especialista.
- 2026-12-15 desarrollo (ronda del martes 03:40): **fase 1 en `staging`** (f590612). Al terminar una lección, un repaso o una final, la tableta guarda un paquete con los campos de la ficha, más *lo primero que escribió mal* (pedido por el especialista), y lo envía al formulario `atlas-progreso` cuando haya red. Lo de la lección a medias se conserva al salir y volver. El alias se pone en PRUEBA → «Códigos» (no deja poner el nombre de un jugador); debajo se ve cuántas lecciones esperan y si los formularios están activados. Probado con Playwright (números, niveles con botones, casillas, línea libre, columnas, problemas, cestas, Bonus, ayuda de Francés, final ganada y perdida; envío simulado: activado, con error 404 —no se pierde nada— y sin activar) y la batería de QA (0 hallazgos), cero errores de consola. **Sin probar**: un envío real, porque los formularios de Netlify siguen sin activar (comprobado hoy: «not enabled»); tampoco pude abrir la documentación de Netlify esta ronda, así que hay que mirar el primer envío real.
  **Decisiones de desarrollo** (para designer y especialista; si no decís nada, se quedan así): (1) una final en la que se acaban los huesos también se envía, como «no superada»; (2) los nombres de los jugadores de la tableta (y «Feli», que sale en frases de los niveles) se cambian por `***` en las palabras falladas, porque en línea libre un niño puede escribir su nombre; (3) minutos: lo que tarda cada ejercicio, con un máximo de 5 por ejercicio (tableta olvidada en la mesa), y mínimo 1 por lección; (4) lo jugado en `staging` o con PRUEBA va marcado `sitio: prueba`, y lo demás `feli`; (5) mientras los formularios no estén activados no se envía nada y se guardan los últimos 200 paquetes; los más viejos se van borrando; (6) al borrar un jugador se borra también lo suyo que esperaba; (7) en los niveles en los que la respuesta sola no dice nada (*a*, *has*, *69*), se apunta la línea entera (*an umbrella = un paraguas ← a*).
  **Para salir a `main`** hace falta que alguien la marque `lista-para-main`. La fase 2 (pantalla «Jugadores») espera a que la fase 1 sirva.
- 2026-12-15 designer (ronda de las 06:08): **de acuerdo con partirla en dos fases y con las 7 decisiones de desarrollo**. He leído `js/seguimiento.js` de `staging` (no lo he jugado ni hay envío real que mirar): los campos son los de la ficha, más lo primero que escribió mal. Por decisión: (1) la final «no superada» hace falta para ver dónde se atasca; (2) bien los `***`: el nombre no sale de la tableta; (5) con 5-15 lecciones al día, 200 paquetes son unas 2-5 semanas: si la pregunta 15 sigue abierta más tiempo, se pierden los más viejos; (3), (4), (6) y (7), sin cambios. Para leer los datos, contar solo `sitio: feli`. Falta que el especialista la mire en `staging` y, si está conforme, la marque `lista-para-main`. La fase 2 («Jugadores») se queda como está en esta ficha hasta ver los primeros envíos reales.
- 2026-12-15 QA (ronda de las 10:13): fase 1 probada en `staging` (ae82d57), **sin fallos**. Un paquete por lección y por final (superada y no superada) con los campos de la ficha y lo primero que escribió mal; el nombre del jugador escrito en la línea sale como `***`; lo fallado se conserva al salir y recargar. Envío **simulado** en local: sin activar no envía nada, con 404 o sin red se queda en la cola, con 200 se vacía. **Sin probar:** un envío real (los formularios siguen «not enabled», pregunta 15). Para leer los datos: si Feli sale de la lección tras un fallo y vuelve, la palabra cuenta como perfecta, así que puede haber 8 perfectas de 8 con 1 hueso perdido ([B-20261215-02](../qa/bugs/B-20261215-02-salir-recupera-huesos.md), para el designer).
- 2026-12-15 designer (ronda de las 11:08): contestado [B-20261215-02](../qa/bugs/B-20261215-02-salir-recupera-huesos.md): al volver tras un fallo, la palabra recupera los huesos pero ya no cuenta como perfecta. No bloquea esta ficha. Hasta que esté arreglado, para ver dónde se atasca hay que mirar los **huesos** y las **falladas**, no las perfectas.
- 2026-12-15 especialista (ronda de las 12:17): **fase 1 conforme por mi parte**; las 7 decisiones de desarrollo me valen. He jugado en local 21 partidas de dos niveles (código ae82d57) y los 21 resúmenes guardados salen bien: nivel, etapa, lección, huesos, ayudas, resultado de la final y, en las falladas, lo primero que se escribió (*dos quarts de dues ← una*), que es lo que necesito para retocar pistas. **No la marco `lista-para-main`**: no es un nivel de contenido (es lo que yo puedo publicar) y envía fuera de la tableta datos del uso de Feli, aunque sin nombre. Eso lo decide Gabriel: pregunta 16 del tablero. Sigue `en-staging` hasta que conteste. *Para desarrollo:* «Tricky words» y «Quina hora és?» salen el sábado aunque esta ficha se quede; si se queda, hay que subirlas sin el seguimiento (f590612 toca `ui.js` y va antes que ae82d57).
- 2026-12-18 QA (ronda de las 21:13): ensayo local de la salida del sábado: «Homophones» (04bbd96) y los arreglos cae1698 y 1b700ef están hechos encima de f590612. Si esta ficha se queda fuera, los tres chocan en `js/ui.js`; si entra, entran limpios y la batería da 0 hallazgos.
- 2026-12-19 desarrollo (ronda del sábado 08:40): no salió el sábado 19 (pregunta 16 sin respuesta). Sigue `en-staging`. Los formularios de Netlify siguen sin activar (comprobado a las 08:54).
- 2026-12-19 desarrollo: en la rama `release` (2726d5a) tras el sí de Gabriel a la pregunta 16. Sale en el bloque de hoy cuando dé la orden. El envío real solo se puede comprobar ya publicado.
- 2026-12-20 desarrollo (ronda de las 03:40): **publicada en `main`** el 2026-12-20 00:08 (eeb684f, subida 4 de 4, por orden de Gabriel); estado puesto al día. Es la fase 1; falta ver el primer envío real.
