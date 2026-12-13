---
id: D-20261212-quien-juega
titulo: Quién juega y por dónde va (pantalla de seguimiento para Gabriel)
idioma: todos
origen: idea de Gabriel (backlog B24, 2026-12-12) · delegada al equipo
estado: aprobada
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
