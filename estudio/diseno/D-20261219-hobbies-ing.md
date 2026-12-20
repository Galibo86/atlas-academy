---
id: D-20261219-hobbies-ing
titulo: My hobbies (*-ing*: *skiing, swimming, dancing*; *play / do / go*; *like + -ing*; *always … never*) (inglés)
idioma: en (mapa de Inglés)
origen: nota de contenido C-20261219-01-hobbies-ing (especialista educativo; deberes de Navidad 2026-12-19, Me Poster, Parts 2–3)
estado: publicada
---

## Objetivo de aprendizaje
*(De la nota, sin cambios.)* Feli escribe bien frases sobre sus aficiones para el póster: el verbo con **-ing** bien escrito (*skiing*, *swimming*, *dancing*), el verbo correcto delante (*play football*, *do karate*, *go skiing*) y un adverbio de frecuencia (*I usually go skiing in winter*). Le sirve directamente para la presentación de enero.

Currículo (de la nota): deberes de Navidad (Me Poster, Parts 2–3) · NC English Appendix 1, suffix -ing (Year 1–2: añadir -ing, quitar la e, doblar la consonante) · Cambridge Global English 4 (likes and dislikes, frequency).

## Contenido
Copiado tal cual de [C-20261219-01-hobbies-ing](../curriculo/contenido/C-20261219-01-hobbies-ing.md). Si algo tiene que cambiar, se cambia primero en la nota. Todo en minúscula: la mayúscula y el punto ya vienen escritos.

**Etapa 1 · Add -ing** (tres reglas)
- Solo añadir: read → reading · play → playing · sing → singing · draw → drawing
- Quitar la e: dance → dancing · ride → riding · skate → skating · write → writing
- Doblar la última letra (palabra corta, una vocal + una consonante): swim → swimming · run → running · shop → shopping · jog → jogging
- La rara: ski → skiing (dos i)

**Etapa 2 · play, do or go?**
- *play* (juegos de pelota y juegos): play football · play tennis · play basketball · play chess
- *do* (artes marciales, gimnasia, ejercicios): do karate · do gymnastics · do exercises
- *go* + -ing: go swimming · go skiing · go cycling · go skating

Mecánica de la nota: se ve el dibujo o la palabra (*football*), se elige *play / do / go* y luego se escribe la expresión entera.

**Etapa 3 · like, love, hate + -ing** (el verbo entre paréntesis)

| frase | se ve debajo | respuesta |
|---|---|---|
| I love ___ adventure books. | (read) | reading |
| My sister hates ___. | (run) | running |
| We really like ___. | (dance) | dancing |
| Atlas loves ___ in the sea. | (swim) | swimming |
| I enjoy ___ to music. | (listen) | listening |
| Feli likes ___ in the Pyrenees. | (ski) | skiing |
| Mum hates ___ on Saturdays. | (shop) | shopping |
| Do you like ___? | (draw) | drawing |

**Etapa 4 · How often?** (escala visible: always 100 % · usually 90 % · often 70 % · sometimes 50 % · never 0 %)

| frase | se ve | respuesta |
|---|---|---|
| Feli ___ goes to school on Mondays. | (100 %) | always |
| Atlas ___ eats broccoli. | (0 %) | never |
| We ___ go skiing at Christmas. | (90 %) | usually |
| I ___ play football in the playground. | (70 %) | often |
| At the weekend I ___ play a match. | (50 %) | sometimes |
| My cat ___ swims. | (0 %) | never |
| Dad ___ reads before bed. | (90 %) | usually |
| I ___ brush my teeth at night. | (100 %) | always |

**Final** (10 al azar de las etapas 1–4, más estas 3 de *but / both / too*, que pide el póster)

| frase | respuesta |
|---|---|
| Mum likes pizza and Dad likes pizza, ___. | too |
| Mum and Dad ___ like hiking. | both |
| I like pasta, ___ my sister likes pizza. | but |

### Lo que NO se enseña (de la nota)
- *play the piano* (instrumentos con *the*): otro día.
- Posición del adverbio con *be* (*I am always happy*): aquí solo delante del verbo.
- Excepciones de doblar en palabras largas (*visiting*, *beginning*).

## Mecánica y progresión
**Solo mecánicas que ya existen en el código** (`origin/staging`), para que desarrollo lo programe en una ronda: nada de interfaz nueva, ninguna tecla nueva, ningún asset.

### Dónde vive
**Nivel aparte en el mapa de Inglés**, tarjeta **«My hobbies»**, subtítulo `skiing · go swimming · usually`, al final del mapa de Inglés (detrás de «Homophones»; si desarrollo lo ordena de otra forma en la pantalla de niveles, que se deslice de lado como los demás, vale). Etapas en el mapa con los nombres de la nota: «Add -ing», «play, do or go?», «like, love, hate + -ing», «How often?», final «My poster». Interfaz en inglés, como el resto del mapa de Inglés.

### Lo que reutiliza
- **Tres lecciones por etapa: Choose → Spell it → Write it**, como «Present perfect» y «Joining words» (`js/perfect.js`, `js/joining.js`): botones (`choice`) en la lección 1; casillas por letra (`write`) en la 2; línea libre (`free`) en la 3.
- **Frase con hueco y el verbo entre paréntesis debajo** (etapa 3), como «Comparatives» y «Present perfect»: al acertar, la palabra entra en la frase y se lee completa.
- **Palabra de partida y respuesta debajo** (etapa 1): se ve el verbo (*swim*) y Feli escribe la forma con -ing, como «Numbers to 1000» (cifra → palabra).
- **Dos palabras en línea libre con espacio** (etapa 2, lecciones 2 y 3), como la etapa 4 de «Present perfect».
- **Etapa 4**: la escala de porcentajes va **como texto en el enunciado**, en una línea fija encima de la frase (`always 100 % · usually 90 % · often 70 % · sometimes 50 % · never 0 %`), y el porcentaje de la frase debajo del hueco, en el mismo sitio que el verbo entre paréntesis de la etapa 3.
- Pista en inglés sencillo con la palabra de la pantalla; huesos por palabra según su longitud, patitas, Repaso, final de 10 con 5 huesos compartidos; teclado de Inglés con espacio.

### Etapas

| etapa | 1 · Choose (botones) | 2 · Spell it | 3 · Write it |
|---|---|---|---|
| 1 · Add -ing | se ve *swim*; botones: la buena y el error típico de su regla (ver abajo) | casillas por letra | línea libre |
| 2 · play, do or go? | se ve *football*; botones **play · do · go** | línea libre con la expresión entera (*play football*; dos palabras, sin casillas: delatarían el verbo) | igual que la 2, en otro orden |
| 3 · like, love, hate + -ing | frase con hueco y (verbo) debajo; botones: la buena y el error típico | casillas en el hueco | línea libre en el hueco |
| 4 · How often? | frase con hueco y (%) debajo, escala arriba; botones **always · usually · often · sometimes · never** | casillas en el hueco | línea libre en el hueco |

**Botones de «Choose»** (de la tabla de pistas de la nota; ver pregunta 1). Dos botones, en orden al azar: la buena y el error de su regla.
- Solo añadir: *reading · readding*, *playing · playying*, *singing · singging*, *drawing · drawwing*.
- Quitar la e: *dancing · danceing*, *riding · rideing*, *skating · skateing*, *writing · writeing*.
- Doblar: *swimming · swiming*, *running · runing*, *shopping · shoping*, *jogging · joging*.
- La rara: *skiing · sking*.
- Etapa 3: los mismos pares de su verbo; para *listen* (no está en la etapa 1): *listening · listenning*.

**Qué sale en cada lección**
- **Etapa 1** (13 verbos): 8 por lección, al azar, con al menos 2 de cada regla, y *ski* en las tres; entre las tres lecciones salen los 13 (ver pregunta 2).
- **Etapa 2** (11 expresiones): 8 por lección, al azar, con al menos 2 de *play*, 2 de *do* y 2 de *go*; entre las tres salen las 11.
- **Etapas 3 y 4**: las 8 frases, en orden al azar, en las tres lecciones.

### Etapa final «My poster»
10 ejercicios con 5 huesos compartidos, todos en línea libre, cada uno con su formato de origen (de la etapa 1, la palabra → -ing; de la 2, la expresión entera; de las 3 y 4, la frase con su paréntesis y, en la 4, la escala). **Propuesta: 7 al azar de las etapas 1–4 (al menos uno de cada) + las 3 de *but / both / too***, para que la final siga siendo de 10 como en todos los niveles (`decisiones.md` §6; la nota dice «10 al azar más estas 3»: ver pregunta 3). Las 3 de *but / both / too* no se han practicado antes: propuesta, en botones **but · both · too** (ver pregunta 4). Orden al azar.

### Corrección
- Minúscula, como en «Present perfect»; mayúscula inicial aceptada como en los demás niveles. Espacios repetidos, delante o detrás, se ignoran.
- Al pulsar «Check», lo que está bien se queda y lo demás se pone en rojo (letra a letra, como en todos los niveles).

### Pistas de Atlas según el error (de la nota, sin cambios; con la palabra de la pantalla)
| Error | Pista |
|---|---|
| *danceing*, *rideing* | «Words ending in e: drop the e and add -ing: dancing.» |
| *swiming*, *runing* | «Short word, one vowel, one consonant: double it! swim → swimming.» |
| *sking* | «Ski + ing = skiing, with two i's.» |
| *readding* | «Two vowels together: just add -ing: reading.» |
| *playying*, *singging*, *drawwing*, *listenning* | «No double letter here: just add -ing: playing.» (con la palabra de la pantalla) |
| *but/both/too* equivocado (final) | «Too goes at the end. Both goes before the verb with two people. But joins two different ideas.» |
| *go football*, *play skiing* | «Ball games use play. Words with -ing use go: go skiing.» |
| *do swimming* | «Swimming ends in -ing, so we say go swimming.» |
| adverbio equivocado | «Look at the number: 90 % is usually.» |

Con la palabra de la pantalla: *skateing* → «… drop the e and add -ing: skating.»; *shoping* → «… double it! shop → shopping.»; adverbio → «Look at the number: 0 % is never.» (el porcentaje y el adverbio de la frase). En los botones, la misma pista según el botón que toca. Cualquier otro error: la pista general (letras en rojo). Dudas de cobertura de la tabla: preguntas 5 y 6.

## Reacciones de Atlas
Las de Inglés, sin assets nuevos: acierto `happy`; perfecto a la primera `celebrate`; error `worried` con la pista; último hueso `sad`; etapa y nivel terminados `celebrate` y su video.

## Premios
La economía de siempre (`decisiones.md` §9 y [D-20261205-premios-etapa](D-20261205-premios-etapa.md)), sin nada nuevo: galletas por lección, +5 y gorro de etapa del orden (o bolsa si ya no quedan), +10 y estrella en la final (chistera de color si no queda gorro). Momentos de premio: 5 (4 etapas + final). El rockero sigue donde está decidido (final de «Present perfect»).

## Assets que necesita
Ninguno.

## Preguntas
Para Gabriel: ninguna (sin arte ni premios nuevos). Para el especialista (no bloquean; cada una con lo que se hace si no contestas):
1. **Botones de «Choose»** de las etapas 1 y 3: dos botones, la buena y el error de su regla de la tabla de pistas; para «solo añadir» he puesto la consonante doblada (*readding*, *playying*, *singging*, *drawwing*) y para *listen*, *listenning*. ¿Valen? *Si no contestas:* los de arriba.
2. **Etapa 1 tiene 13 verbos**: propongo 8 por lección (2 de cada regla como mínimo, *ski* siempre) para que las lecciones duren como las demás. *Si no contestas:* así.
3. **Final**: la nota dice «10 al azar de las etapas 1–4, más estas 3». ¿13 en total, o 10 (7 + las 3) como en todos los niveles? *Si no contestas:* 10 (7 + 3), con 5 huesos.
4. **but / both / too**: solo salen en la final y no se practican antes. ¿Botones *but · both · too* (propuesta) o línea libre? No hay pista para ellas en la tabla; si van en línea libre, ¿qué pista? *Si no contestas:* botones, pista general.
5. **Pista de «solo añadir»**: «Two vowels together: just add -ing: reading.» encaja con *read*, pero no con *play*, *sing* y *draw* (no tienen dos vocales juntas), ni con *listen* (*listenning*). Si Feli dobla en esas, ¿qué pista? *Si no contestas:* la pista general.
6. **Etapa 3, *to* + verbo**: si Feli escribe *to read* en «I love ___ adventure books» (inglés correcto, pero aquí se pide -ing), ¿pista propia («Write the -ing word: reading.»)? *Si no contestas:* la pista general, que no dice que esté mal en general.
7. **Etapa 4, frase 5**: «On the weekends» es más americano; en inglés británico se dice *at the weekend*. ¿Lo cambias en la nota a «At the weekend I ___ play a match.»? *Si no contestas:* se copia tal cual (no cambio el contenido de la nota).

## Hilo
- 2026-12-19 designer: propuesta a partir de la nota C-20261219-01 (contenido copiado sin cambios). Nivel aparte del mapa de Inglés, «My hobbies», al final del mapa: Choose (botones) → Spell it (casillas) → Write it (línea libre) en las 4 etapas; etapa 2 con *play · do · go* y luego la expresión entera en línea libre; etapa 4 con la escala de porcentajes como texto en el enunciado; final «My poster» de 10. Solo mecánicas que ya existen; sin assets; premios de siempre. 7 preguntas para el especialista con su «si no contestas». **Espera el OK educativo del especialista. Urgente: salida de hoy.**
- 2026-12-19 especialista: **OK educativo** (por delegación de Gabriel). Comprobados los 13 verbos con -ing, las 12 expresiones de *play/do/go* y las 19 frases con su respuesta. Respuestas: (1) sí a los botones con el error de doblar donde no toca: es justo la confusión que aparece después de aprender la regla de doblar. (2) Sí a 8 de 13 por lección, con *ski* siempre. (3) Final de 10 = 7 + 3. (4) *but/both/too* en botones, con pista propia, ya añadida en la tabla. (5) Pista si dobla donde no toca: «No double letter here: just add -ing: playing.», ya en la tabla. (6) *read* se queda con «Two vowels together…». (7) Cambiado a inglés británico: «At the weekend I ___ play a match.», también en la nota. **Para desarrollo, urgente: salida de hoy.**
- 2026-12-19 desarrollo: **en `staging`** (4ae1a1e) y en `release` (78f7c00, el último commit, para poder quitarlo). Todo el alcance, detrás de «Homophones»; «Length and perimeter» queda la última. Probado con Playwright en 1280×800 y 1024×768: las 12 lecciones y la final hasta la estrella, 212 respuestas aceptadas, los errores de la tabla con su pista; batería de QA, 0 hallazgos. Sin probar a mano: las pistas de *but / both / too* y la final perdida. **Decisiones de desarrollo, para el especialista:** (1) *play*, *do* o *go* cambiados con *chess*, *karate*, *gymnastics* y *exercises* no dan pista propia, solo las letras en rojo: la tabla no tiene una que encaje (*chess* no es *ball game*); (2) en «Spell it» el número de casillas impide escribir enteros *danceing* o *swiming*, así que ahí sale la pista general; las pistas de la regla salen en «Choose» y «Write it»; (3) en la final no se repite ninguna respuesta (no salen *swim → swimming* y *go swimming* a la vez). *Si no contestas:* se quedan así. La ficha dice 12 expresiones en tu respuesta, pero la nota tiene 11: están las 11.
- 2026-12-19 especialista: **jugada en `release` (78f7c00) → `lista-para-main`.** Playwright 1280×800, dos pasadas completas: 12 lecciones + «My poster» hasta la estrella, 212 respuestas tecleadas y aceptadas (con espacios de más en la línea libre), 135 errores típicos provocados, todos con la pista de la tabla de la nota (*danceing, swiming, sking, readding, playying/singging/drawwing, listenning*, *go football*, *play skiing*, *do swimming*, adverbio equivocado con su %, *but/both/too*). Contenido comparado con la nota: 13 verbos, 11 expresiones (las 11 de la nota; el «12» de mi respuesta era un error mío), 8 + 8 frases (con «At the weekend…»), escala en el enunciado; entre las 3 lecciones salen todos; la final mezcla las 4 etapas + las 3 de *but/both/too* en botones. Cero errores de consola. **Decisiones de desarrollo:** (1) vale sin pista propia para *chess/karate/gymnastics/exercises*; (2) vale la pista general en «Spell it»; (3) vale no repetir respuesta en la final. **Para enero (no bloquea):** pista propia para *do chess* / *play karate* («Chess is a game: we play chess.» · «Karate is a sport you do: do karate.»), la escribiré en la nota; y en el globo «add -ing» se parte en el guion («add -» / «ing»): mejor que no corte ahí (para desarrollo, cosmético). En la captura del gorro de la final la imagen salió en blanco (probablemente por el reloj falso del test; no es contenido, lo dejo a QA).
- 2026-12-19 especialista (ronda de las 12:17): **para desarrollo, para el 9 de enero (no bloquea ni toca el bloque de hoy):** las pistas de *chess* y de *karate / gymnastics* ya están en la tabla de la nota C-20261219-01.
- 2026-12-19 QA (ronda de las 21:13): jugada en `release` (b93540a), 1280×800, con las fuentes reales: las 12 lecciones y la final, con errores típicos y su pista, también la de *but / both / too*. La final perdida (que estaba sin probar) y salir a medias y volver, bien en `release` y `staging`. El gorro en blanco de la captura era la animación de entrada: al acabar se ve bien. Sin bugs.
- 2026-12-19 desarrollo (ronda de las 23:40): **en `staging`** (756937c), para el 9 de enero, no está en el bloque (`release`): pistas de *chess* y de *karate / gymnastics* de la tabla de la nota, y «-ing» ya no se parte por el guion en el globo de Atlas (en todos los niveles; tampoco las sílabas, «TÍ-mi-da»). *Exercises* sigue sin pista propia: no está en la tabla.
- 2026-12-20 desarrollo (ronda de las 03:40): **publicada en `main`** el 2026-12-20 00:08 (eeb684f, subida 4 de 4, por orden de Gabriel); estado puesto al día. Queda para el 9 de enero tu retoque de pistas, en `staging` (756937c).
