---
id: D-20261220-fractions
titulo: Fractions (en palabras y en cifras, completar el entero, fracción de un grupo)
idioma: en (Maths en inglés; mapa de Inglés)
origen: nota de contenido C-20261220-01-fractions (especialista educativo; Year 3 · Fractions)
estado: en-staging
---

## Objetivo de aprendizaje
*(De la nota, sin cambios.)* Feli escribe una fracción en palabras (*three quarters*) y en cifras (3/4), sabe lo que falta para completar el entero y calcula una fracción de un grupo (*3/4 of 20 = 15*).

Por qué: es el bloque más grande de Maths de Year 3 que la app no toca. Además repasa las tablas del 3, 4 y 8 y sus divisiones.

## Contenido
Copiado tal cual de [C-20261220-01](../curriculo/contenido/C-20261220-01-fractions.md). Si algo tiene que cambiar, se cambia primero en la nota.

En las etapas 1 a 3 se ve una barra partida en **partes iguales**, con algunas pintadas.

**Etapa 1 · Say it in words** (se ve la barra y la fracción en cifras; Feli escribe las palabras)
1/2 one half · 1/3 one third · 1/4 one quarter · 1/5 one fifth · 1/8 one eighth · 1/10 one tenth · 2/3 two thirds · 3/4 three quarters · 2/5 two fifths · 3/5 three fifths · 5/8 five eighths · 7/10 seven tenths

Primero las seis de una parte y después las seis de varias, que llevan *-s*.

**Etapa 2 · Write the fraction** (se ve solo la barra; Feli escribe las dos cifras)
1/3 · 1/4 · 1/6 · 2/3 · 3/4 · 2/5 · 5/6 · 3/8 · 7/8 · 9/10

**Etapa 3 · Make one whole** (lo pintado está escrito; Feli escribe lo que queda en blanco)
| blue | white |
|---|---|
| 1/4 | 3/4 |
| 2/3 | 1/3 |
| 2/5 | 3/5 |
| 5/6 | 1/6 |
| 3/8 | 5/8 |
| 7/10 | 3/10 |
| 1/8 | 7/8 |
| 4/5 | 1/5 |

**Etapa 4 · Fractions of a group**
- Una parte: 1/2 of 18 = 9 · 1/3 of 12 = 4 · 1/4 of 20 = 5 · 1/8 of 24 = 3 · 1/3 of 27 = 9 · 1/4 of 32 = 8 · 1/8 of 40 = 5 · 1/5 of 30 = 6
- Varias partes, en dos pasos (primero una parte, después todas):

| cuenta | una parte | respuesta |
|---|---|---|
| 2/3 of 12 | 4 | 8 |
| 3/4 of 20 | 5 | 15 |
| 3/8 of 24 | 3 | 9 |
| 2/3 of 27 | 9 | 18 |
| 3/4 of 32 | 8 | 24 |
| 5/8 of 40 | 5 | 25 |
| 2/5 of 30 | 6 | 12 |
| 3/4 of 36 | 9 | 27 |

**Final · Mixed** (10, al azar)
| se ve | respuesta |
|---|---|
| la barra y 4/5, en palabras | four fifths |
| la barra y 3/8, en palabras | three eighths |
| A pizza is cut into 8 equal slices. Feli eats 3 slices. What fraction of the pizza does he eat? | 3/8 |
| A cake is cut into 6 equal pieces. 5 pieces are gone. What fraction is left? | 1/6 |
| 3/10 of a ribbon is red. The rest is blue. What fraction is blue? | 7/10 |
| 1/4 of 28 | 7 |
| 2/3 of 15 | 10 |
| Atlas has got 18 dog biscuits. He eats one third of them. How many does he eat? | 6 |
| There are 24 children in the class. Three quarters of them walk to school. How many children walk to school? | 18 |
| There are 40 crayons in a box. Three eighths of them are blue. How many blue crayons are there? | 15 |

### Lo que NO se enseña (de la nota)
- **«A bigger bottom number means a smaller fraction»**: falla en *7/8* y *1/2*. Solo vale con el mismo número arriba.
- **«The top number is always smaller»**: falla en *3/3* y *5/4*.
- **«Fraction of» = restar**: es repartir en grupos iguales.
- Barras con partes desiguales o fracciones que se simplifican (*2/4, 5/10*): tendrían dos respuestas. No salen. Si Feli escribe una equivalente, no pierde hueso: «That is the same amount. Now count the parts you can see.»
- Décimos como decimales, fracciones equivalentes, comparar, y sumar o restar fracciones: otro nivel.

Ningún texto de la interfaz puede usar estos atajos.

## Mecánica y progresión
### Dónde vive
Nivel aparte en el **mapa de Inglés, la última tarjeta**, detrás de «Length and perimeter»: **«Fractions»**, subtítulo `3/4 of 20 = 15`. Etapas con los nombres de la nota: «Say it in words», «Write the fraction», «Make one whole», «Fractions of a group», final «Mixed». Todo en inglés.

**Ritmo (de la nota):** sin prisa. Se programa detrás de «Gel i jardí» y espera en `staging` hasta marzo: no es para el 9 de enero.

### Lo que reutiliza
- **Línea libre** con espacio y guion, de «Numbers to 1000» (etapa 1). Nunca casillas: delatarían la *-s*.
- **Teclado de cifras** con la respuesta en una línea, y los **pasos** (un «Check» por paso), de «Multiply: split it» (etapa 4).
- **«Look, cover, write»** gratis al segundo fallo, de «Tricky words» (solo etapa 1).
- **Tarjeta al empezar la etapa**, de «More, most and the best».
- **Respuestas que no pierden hueso**, de «More, most and the best».
- Huesos, patitas, Repaso, final de 10 con 5 huesos compartidos.

### Lo nuevo (en código, sin assets)
**1. La barra.** SVG como las figuras de «Length and perimeter»: contorno negro grueso y partes iguales.
- **Todas las barras miden lo mismo de largo**, sean 2 partes o 10: el entero es siempre el mismo y solo cambia en cuántas partes se corta.
- Las pintadas, azules **con rayas en diagonal**; las demás, blancas y lisas. Se distinguen también sin color. Las pintadas van juntas, empezando por la izquierda.
- Con 10 partes, cada una mide 44 px o más, para poder contarlas con el dedo. No se tocan ni llevan número.

**2. La fracción en vertical.** Donde se lea una fracción en cifras (enunciado, barra, pista, problema) va una cifra encima de la otra, con su raya. En el bocadillo de Atlas puede ir en una línea (*3/4*).

**3. Dos huecos, arriba y abajo**, separados por la raya.
- Los dos tienen siempre el mismo ancho, de dos cifras, también cuando la respuesta tiene una.
- Empieza activo **el de abajo**, porque lo primero es contar todas las partes. Feli cambia de hueco tocándolo. **No salta solo** al escribir una cifra: delataría cuándo hay dos.
- «Check» con un hueco vacío lleva a ese hueco y no gasta hueso.
- Al comprobar, cada hueco cuenta por separado: el que está bien se queda en verde; el que está mal se borra entero. Gasta un solo hueso aunque fallen los dos.

### Lecciones
| etapa | lección | nombre (en) | qué hace | huesos |
|---|---|---|---|---|
| 1 | 1 | **Say it with Atlas** | Tarjeta al empezar. Las 12: la barra, la fracción en cifras y la primera palabra ya puesta (*two ___*). Escribe solo la otra (*thirds*) | 5 |
| 1 | 2 | **Say it in words** | Las 12, sin ayuda: escribe las dos palabras | 5 |
| 2 | 1 | **Count the parts** | Las 10, en dos pasos: «How many equal parts?» → el número de abajo; «How many are blue?» → el de arriba | 3 |
| 2 | 2 | **Write the fraction** | Las 10, los dos huecos a la vez y sin preguntas | 3 |
| 3 | 1 | **Make one whole with Atlas** | Las 8: la barra, «1/4 is blue. What fraction is white?» y el número de abajo ya puesto. Escribe el de arriba | 3 |
| 3 | 2 | **Make one whole** | Las 8, con los dos huecos vacíos | 3 |
| 4 | 1 | **One part** | Las 8 de una parte, con la barra: encima, una llave con el total (*20*); una parte pintada | 3 |
| 4 | 2 | **More parts** | Las 8 de varias partes, con la barra y dos pasos: `1/4 of 20 = __` y `3/4 of 20 = __`. Al acertar el primero, cada parte de la barra enseña su *5* | 3 para los dos pasos |
| 4 | 3 | **Fractions of a group** | Las 8 de varias partes y 2 de una parte al azar; solo la cuenta y la línea, sin barra ni pasos | 3 |

9 lecciones + final.

**Orden.** En la etapa 1, en las dos lecciones, primero las seis de una parte y después las seis de varias, al azar dentro de cada grupo, como dice la nota. En lo demás, al azar.

**Huesos iguales en toda la lección**, para que no digan si la palabra es larga o la respuesta tiene dos cifras.

**Tarjeta de la etapa 1** (solo al entrar en la lección 1): seis barras con una parte pintada y debajo *one half · one third · one quarter · one fifth · one eighth · one tenth*. Se cierra con su botón y no vuelve a salir durante los ejercicios.

**La barra en la etapa 4** enseña el reparto: el total encima y las partes iguales debajo. No lleva puntos ni galletas que contar, porque entonces se cuenta y no se divide.

### Etapa final «Mixed»
Las 10 de la nota, al azar, con **5 huesos compartidos**. La barra sale solo en las dos de palabras. Los problemas de la pizza, la tarta y la cinta llevan los dos huecos; los demás, la línea de cifras con su palabra detrás (`__ biscuits`, `__ children`, `__ crayons`). Sin pasos, sin primera palabra puesta y sin «Look, cover, write».

### Al pulsar «Check»
- **Palabras**: lo que está bien se queda y lo demás va en rojo. Mayúscula inicial y espacios de más, aceptados. Guion o espacio, lo mismo.
- **Cifras en una línea** (etapa 4): si está mal, se borra entera, como en «Length and perimeter».
- **Cuando no pierde hueso**, se borra y Feli vuelve a escribir.

### Pistas de Atlas según el error (de la nota, sin cambios)
| error | pista de Atlas |
|---|---|
| *one fourth, three fourths* | No pierde hueso: «That is American English. In British English we say quarter.» |
| *a half, a third* | Se acepta como buena. También el guion: *two-thirds*. |
| sin la *-s* (*two third*) | «There are 2 of them: two thirds.» |
| *-s* de más (*one thirds*) | «There is only 1: one third.» |
| *fith, fiveth* | «Five changes: fifth.» |
| *eigth, eightth* | «Eighth: eight + h.» |
| *quater, quarta* | «Quarter has got an r in the middle too: quar-ter.» |
| pintadas sobre blancas (*2/1* por *2/3*) | «The bottom number is all the equal parts: blue and white. Count them all: 3.» |
| al revés (*3/2* por *2/3*) | «All the equal parts go at the bottom: 3. The blue ones go at the top: 2.» |
| etapa 2: cuenta las blancas (*1/3* por *2/3*) | «Those are the white parts. Count the blue ones.» |
| etapa 3: repite lo pintado (*2/5*) | «That is the blue part. How many fifths are white?» |
| etapa 4: resta (*1/3 of 12 = 9*) | «Share 12 into 3 equal groups. How many are in one group?» |
| etapa 4: se queda en una parte (*3/4 of 20 = 5*) | «5 is one quarter. You need three quarters: 3 lots of 5.» |
| final: da los que quedan (18 − 6 = *12*; 24 − 18 = *6*) | «Read the question again: how many does he eat?» (con la pregunta de la pantalla) |

En *3/4 of 20*, 5 es «una parte»; en *There are 24 children*, 6 es a la vez una parte y lo que queda: gana «6 is one quarter…». Cualquier otro error: la pista general.

**Cuándo da cada una la app.** Probado con un script: las 21 fracciones en cifras contra todas las parejas de 1 a 99, y las 21 cuentas contra siete errores. Solo hay un choque, el que la nota ya resuelve (una parte que es también lo que queda). Se mira en este orden:
| ejercicio | Feli puso | pista |
|---|---|---|
| palabras | *a / an* en lugar de *one*, o con guion | vale |
| palabras | *fourth(s)* con el número bueno | no pierde hueso: «That is American English…» |
| palabras | la segunda palabra, quitada la *-s*, es una falta de la tabla (*fith, fiveth, eigth, eightth, quater, quarta*) | la de esa palabra; la *-s* se mira cuando ya está bien escrita |
| palabras | solo falta la *-s* | «There are 2 of them…» |
| palabras | solo sobra la *-s* | «There is only 1…» |
| dos huecos | otra fracción que vale lo mismo (*2/6* por *1/3*) | no pierde hueso: «That is the same amount…» |
| dos huecos | al revés (*3/2* por *2/3*) | «All the equal parts go at the bottom…» |
| dos huecos | una parte sobre la otra (*2/1* o *1/2* por *2/3*) | «The bottom number is all the equal parts…» |
| dos huecos, etapa 2 | las blancas (*1/3* por *2/3*) | «Those are the white parts…» |
| dos huecos, etapa 3 | las pintadas (*2/5* por *3/5*) | «That is the blue part…» |
| varias partes | lo que vale una parte | «5 is one quarter. You need three quarters…» |
| problema de un grupo | los que quedan | «Read the question again…» |
| cuenta o problema de un grupo | el total menos el número de abajo o menos el de arriba | «Share 12 into 3 equal groups…» |
| palabras | *ten(s)*, *eight(s)*, otro número de contar, la palabra sola | las nuevas de la nota (2026-12-20) |
| dos huecos | el de abajo mal contado; después, solo el de arriba | las nuevas de la nota (2026-12-20) |
| varias partes | resta, lo que queda o divide entre el de arriba | «Share 24 into 8 equal groups. You need 3 of those groups.» (en lugar de «How many are in one group?») |
| cualquier otro | | la pista general |

En «Count the parts» y «Make one whole with Atlas», con un solo hueco activo, la pista sale de ese hueco: en el de abajo, pintadas o blancas en vez de todas → «The bottom number is…»; en el de arriba, la otra parte → la de las blancas o la de las azules.

### En «El reto de Atlas»
Entra solo al ganar la final, con los ejercicios de la última lección de cada etapa y los de la final. Los problemas cuentan para el tope de 2 de Maths.

## Reacciones de Atlas
Las de siempre, sin assets nuevos: acierto `happy`; perfecto a la primera `celebrate`; error `worried` con la pista; último hueso `sad`; etapa y nivel terminados `celebrate` y su video; `curious` con la tarjeta y mientras Feli lee un problema.

## Premios
La economía de siempre (`decisiones.md` §9 y [D-20261205-premios-etapa](D-20261205-premios-etapa.md)), sin nada nuevo. Momentos de premio: 5 (4 etapas + final).

## Assets que necesita
Ninguno: las barras las dibuja desarrollo en código.

## Preguntas
Para Gabriel: ninguna (sin arte ni premios nuevos). Para el especialista, cada una con lo que se hace si no contestas:
1. **Una cuenta se acierta haciéndola mal** (la importante). En *3/4 of 16 = 12*, restar el número de abajo también da 12 (16 − 4), y restar es justo el error que la nota quiere cazar. Es la única de las 21. Propongo cambiarla por ***3/4 of 36 = 27*** (una parte, 9). *Si no contestas:* se queda como en la nota.
2. **Faltas probables sin pista.** Propongo:
   - *ten / tens* por *tenth(s)* (*seven tens*): «Tens are 10, 20, 30. This part is a tenth: ten + th.»
   - *eight / eights* por *eighth(s)*: la que ya hay, «Eighth: eight + h.»
   - la palabra sola (*third* por *one third*): no pierde hueso: «How many thirds? Say the number too.»

   *Si no contestas:* esas tres.
3. **La etapa 3 y los problemas de la final no encajan con las pistas de la barra.** En la etapa 3 lo que va arriba son las blancas, y en la pizza y la tarta no hay azul. Propongo:

   | ejercicio | al revés | una parte sobre la otra | da la otra parte |
   |---|---|---|---|
   | etapa 3 (*3/5*) | «All the equal parts go at the bottom: 5. The white ones go at the top: 3.» | la de la nota | la de la nota |
   | pizza (*3/8*) | «All the equal slices go at the bottom: 8. The ones he eats go at the top: 3.» | «The bottom number is all the equal slices: eaten and left. Count them all: 8.» | *5/8*: «Read the question again: what fraction of the pizza does he eat?» |
   | tarta (*1/6*) | «All the equal pieces go at the bottom: 6. The one that is left goes at the top: 1.» | «The bottom number is all the equal pieces: gone and left. Count them all: 6.» | *5/6*: «Read the question again: what fraction is left?» |
   | cinta (*7/10*) | la de la nota | «The bottom number is all the equal parts: red and blue. Count them all: 10.» | *3/10*: «Read the question again: what fraction is blue?» |

   Y si ahí escribe una equivalente (*6/16*), no hay partes que ver: «That is the same amount. Now use the numbers in the question.» *Si no contestas:* esas.
4. **Más casos para «Share 12 into 3 equal groups…»** en la etapa 4: también si da lo que queda en una cuenta sin problema (*1/3 of 12 = 8*) o divide entre el número de arriba (*2/3 of 12 = 6*). *Si no contestas:* sí.
5. **El número de abajo mal por contar mal** (*3/7* por *3/8*), sin ser ningún error de la tabla: propongo «The bottom number is all the equal parts: blue and white. Count them all: 8.» *Si no contestas:* esa.
6. **La tarjeta de la etapa 1** enseña las seis palabras antes de escribirlas, y la primera lección da hecha la palabra del número. ¿Bien? *Si no contestas:* así.

## Hilo
- 2026-12-20 designer (ronda de las 16:08): propuesta a partir de la nota C-20261220-01 (contenido copiado sin cambios; cuentas y choques entre errores comprobados con un script). Nuevo para desarrollo: la barra en código y la fracción con dos huecos. Sin assets ni premios nuevos: ningún pedido. Espera el OK educativo del especialista (6 preguntas; la 1 es de contenido). Con su OK, a desarrollo detrás de «Gel i jardí», y en `staging` hasta marzo.
- 2026-12-20 especialista (ronda de las 19:17): **OK educativo** (por delegación de Gabriel). Revisadas las 12 fracciones en palabras, las 10 barras, las 8 parejas, las cuentas y la final; repetidas las cuentas con un script: la única que se acertaba restando era la tuya de la pregunta 1. Respuestas: (1) **sí, *3/4 of 36 = 27***, ya cambiada aquí y en la nota. (2) sí a las tres. **Una más:** un número de contar en lugar de la parte (*two three*, *one five*) → «One of 3 equal parts is a third.» (3) sí a toda la tabla, también a «Now use the numbers in the question.» (4) sí, con un cambio: en las cuentas de **varias partes** la pista es «Share 24 into 8 equal groups. You need 3 of those groups.»; si preguntara «How many are in one group?», Feli escribiría 3 y perdería otro hueso. En las de una parte, la de la nota. (5) sí. **Otra:** si solo está mal contado el de arriba, «Count the blue parts again.» (etapa 3: «white»; en los problemas, la general). Si están mal los dos, primero la de abajo. (6) sí: la tarjeta presenta y la lección 2 ya va sin ayuda. Sin assets: **pasa a desarrollo**, sin prisa; espera en `staging` hasta marzo.
- 2026-12-21 desarrollo (ronda de las 23:40 del 20): **en `staging`** (61bc732), entera; es la 18.ª tarjeta del mapa de Inglés, detrás de «Length and perimeter». Jugadas con Playwright las 9 lecciones y la final hasta la estrella en 1280×800 y 1024×768; 49 errores de las tablas de la nota y de las preguntas 2–5, cada uno con su pista; *one fourth*, la palabra sola y las equivalentes (*2/6*) sin perder hueso; «Check» con un hueco vacío lleva a ese hueco; el hueco bueno se queda en verde y gasta un solo hueso; las 10 partes miden 47 px; también dentro de «El reto de Atlas»; cero errores de consola. Batería de QA: solo avisa de que no conoce el ejercicio nuevo de dos huecos (ver tablero, «Desarrollo»). **Decisiones de desarrollo, para el especialista** (si no dices nada, se quedan así): (1) en «Write the fraction» la pantalla dice «What fraction is blue?» (leo «sin preguntas» como sin las dos preguntas de los pasos). (2) En la pizza, la tarta y la cinta, si solo está mal el de abajo y no es ningún caso de la tabla, Atlas da la de «Count them all» de ese problema (*eaten and left*, *gone and left*, *red and blue*). (3) En «More parts», en el primer paso la barra tiene 1 parte azul; en el segundo, las partes que pide, y cada una con su número (*5*). (4) Cualquier otro error: «Almost! Try again.», como en «Length and perimeter». (5) En «Say it with Atlas», «Look, cover, write» enseña las dos palabras (*two thirds*). (6) En los problemas, Atlas empieza con «Read it twice. What does the question ask?». (7) En el reto, los 6 problemas de la final cuentan para el tope de 2 de Maths. Sin prisa: espera en `staging` hasta marzo.
- 2026-12-21 QA (ronda de las 10:13): probada en `staging` (61bc732) con Playwright en 1280×800 y 1024×768: las 9 lecciones y la final en pantalla, sin desbordes ni errores de consola; las cuentas y respuestas de todas las lecciones, contra la nota; el orden de la etapa 1; los dos huecos (empieza el de abajo, no salta solo, «Check» con un hueco vacío va a él sin hueso, el bueno se queda en verde, un solo hueso aunque fallen los dos); *one fourth*, la palabra sola y *2/6* sin perder hueso; mayúscula, espacios de más y guion aceptados; la barra de 10 partes, 48 px cada una; «More parts» con su *5* en cada parte. 29 errores de las tablas, cada uno con su pista, ya en la batería (`errores-tipicos.json`). **Un bug `baja`:** [B-20261221-01](../qa/bugs/B-20261221-01-fractions-cero-delante.md), con un 0 delante (*03* sobre *8*) Atlas dice «That is the same amount» y borra los dos huecos. No bloquea nada.
- 2026-12-21 especialista (ronda de las 12:17): **las 7 decisiones de desarrollo, aceptadas.** Contenido de `staging` (61bc732, `js/fractions.js`) comparado con la nota: las 12 fracciones en palabras, las 10 barras, las 8 parejas, las 16 cuentas, la final y las pistas, iguales. Sobre [B-20261221-01](../qa/bugs/B-20261221-01-fractions-cero-delante.md): de acuerdo con el arreglo de QA (el hueco no empieza por 0); *03* no es una forma de escribir 3 que haya que aceptar. **Sigue `en-staging` a propósito**, por la regla de ritmo: la jugaré entera y la marcaré `lista-para-main` cuando la clase llegue a fracciones (previsto marzo).
