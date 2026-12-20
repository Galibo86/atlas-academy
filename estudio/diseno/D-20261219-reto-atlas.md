---
id: D-20261219-reto-atlas
titulo: El reto de Atlas (repaso diario entre niveles)
idioma: todos
origen: nota de contenido C-20261219-05-repaso-espaciado (especialista educativo; evaluación de niveles, 2026-12-19)
estado: lista-para-main
---

## Objetivo de aprendizaje
*(De la nota, sin cambios.)* Un **repaso diario corto, «El reto de Atlas»**: 10 ejercicios sacados de niveles **ya terminados**, con prioridad para lo que Feli falló, mezclando idiomas y temas. Sin contenido nuevo: solo vuelve lo que ya sabe o casi sabe.

Por qué (de la nota): Cada nivel tiene su Repaso, pero **solo dentro del nivel**. Cuando Feli termina un nivel con su estrella, esas palabras no vuelven nunca. A los 8 años, lo que no se repasa a los pocos días se olvida en gran parte. En dos semanas hemos publicado o preparado unos 25 niveles, así que sin un repaso entre niveles mucho de lo jugado se perderá.

## Contenido
Sin palabras nuevas. Reglas copiadas tal cual de [C-20261219-05](../curriculo/contenido/C-20261219-05-repaso-espaciado.md):

1. **De dónde salen los ítems**: niveles con la final ganada. Nunca de un nivel sin terminar.
2. **Cuándo vuelve cada ítem** (espaciado): al día siguiente de aprenderlo, a los 3 días, a la semana y a las 2 semanas. Si lo falla, vuelve a empezar por «al día siguiente».
3. **Prioridad**: primero los ítems fallados (hay que empezar a guardarlos por palabra: hoy solo se guardan en Números 1–20), después los que tocan por fecha y, si faltan, al azar.
4. **Mezcla**: como mucho 4 ítems del mismo nivel y, si hay más de un idioma terminado, al menos 2 idiomas.
5. **Formato**: siempre en el modo más difícil del nivel de origen (escribir sin ayuda), con la pista de error de ese nivel.
6. **Duración**: 10 ítems, unos 5 minutos. Una vez al día.

### Lo que NO es (de la nota)
- No es una final: no hay estrella ni se pierde nada si sale mal.
- No mete palabras de niveles que no ha jugado.

## Mecánica y progresión
### Dónde vive
Una **tarjeta ancha encima de los idiomas**, en la pantalla «Which language today?»: Atlas curioso, **«Atlas's challenge»**, «10 questions · 5 minutes» y un botón. Los mapas no cambian; en la portada solo cambia adónde lleva «Let’s play!» (siguiente punto).
- **Para que se vea** *(retoque del 2026-12-20)*: si hay tarjeta y el reto de hoy está sin hacer o a medias, «Let’s play!» lleva a «Which language today?». Hecho el de hoy, o si aún no hay tarjeta, lleva al último idioma, como siempre. Sin globo ni aviso: si Feli toca un idioma, juega a lo suyo.
- **Aparece** cuando hay al menos un nivel con la final ganada. Antes, no se ve.
- **Hecho el de hoy**: la tarjeta sigue ahí, en verde, con «Done! See you tomorrow.», sin botón. Cambia con el día de la tableta.
- **No hay racha ni aviso si un día no se juega.** Faltar no se castiga: lo que tocaba sale el próximo día.
- Al salir a medias se guarda por dónde iba, como en las lecciones. Si se deja para otro día, se prepara uno nuevo.

### Cómo se juega
- 10 ejercicios con el motor de siempre, uno tras otro. Arriba, «Atlas's challenge · 🐾 3 / 10»; en la etiqueta, el nivel de donde viene («L’apòstrof»).
- Cada ejercicio usa el teclado, los botones, la pista y el idioma de **su** nivel.
- **Huesos por palabra**, como en una lección, no compartidos. Si se acaban, Atlas enseña la respuesta, Feli la escribe y sigue. No se puede perder el reto.
- Sin ayudas compradas. «Look, cover, write» sigue saliendo donde ya existe, gratis; esa palabra cuenta como fallada.
- **Pantalla final**: cuántas a la primera y hasta 3 palabras que volverán mañana («These come back tomorrow»). Sin nota ni estrella.

### De un idioma a otro
La regla 4 pide mezclar idiomas y Gabriel decidió «un idioma cada vez» (`decisiones.md` §6). Para cumplir las dos: **dos bloques de 5**, cada uno entero en un idioma, con una tarjeta de Atlas en medio («Ara, en català!»). Nunca se alterna palabra a palabra. **Aprobado por Gabriel (chat, 2026-12-19 14:26, pregunta 18).** Con un solo idioma ganado, los 10 son de ese idioma.

### Qué ejercicios entran
El modo más difícil de cada nivel: los de la última lección de cada etapa y los de la final. Mirado en el código de `staging` (30 niveles por temas, unos 1.370 ejercicios distintos):
- **Entran tal cual**: todos los de escribir, en casillas o en línea libre.
- **No entran**: ordenar en cestas («¿Hiato o diptongo?» final) y los de la carta («A letter to the zoo»), que necesitan la carta delante. Del hiato sí entra «Corta y decide».
- **Lo fallado vuelve siempre** *(retoque del 2026-12-20; sí del especialista, con una excepción)*. Dos reglas, solo para palabras falladas; lo demás sigue saliendo de la última lección y la final:
  1. Si la palabra fallada no está en la lista de arriba, vuelve con el ejercicio de **escribir** más difícil en el que sale: el de la última lección que la tiene. Son 21: 16 de «El so S» (*persona, sopa, classe*…) y 5 de «¿Cómo es?» (*nervioso, triste*…). **No vuelven** *comment tu t’appelles ?* ni *quel âge as-tu ?* («Bonjour ! Salutations»): se decidió que no se escriben de memoria (D-20261212-ayudas-frances).
  2. Fallar un botón de letras cuenta como fallar **la palabra entera**, y vuelve escrita: *qu* en *pe＿eño* → *pequeño*; *un-* en *tidy* → *untidy*; *ss* en *ta＿a* → *tassa*. Hoy solo se guardan las letras del botón y no vuelve nada (54 ejercicios de «c, qu, z», 10 de «Prefixes» y los de «Tria» de «El so S»). Los botones de sílaba fuerte y *aguda, llana, esdrújula* no cuentan: preguntan otra cosa, no cómo se escribe.
- **Maths**: columnas y problemas, **como mucho 2 por reto**; son los más largos y el reto tiene que caber en 5 minutos.
- «Números 1–20» queda fuera: es de Year 1 y ya tiene su propia Practica.

### Cuándo vuelve cada ejercicio
Cada ejercicio de un nivel ganado tiene una **fecha** y un **escalón**: 1 día → 3 días → 1 semana → 2 semanas → aprendido.
- **Entra** el día que se gana la final, para el día siguiente.
- **A la primera** en el reto: sube un escalón. **Con fallo o ayuda**: vuelve al primero.
- **Aprendido** (pasadas las 2 semanas): solo sale si faltan ejercicios.
- **Orden al elegir los 10**: fallados → los que llevan más días esperando → al azar. Con los topes de la regla 4.

### Dos cosas que la nota da por hechas y no son así
1. **Los huesos perdidos no se guardan por palabra en los niveles por temas**, solo en Números 1–20. En los demás se borran al acabar la lección (salvo las palabras con ayuda de Francés e Italiano). Hay que empezar a guardarlos; de los niveles ya ganados no hay historial, así que entran sin prioridad.
2. **No cabe todo en las fechas de la regla 2.** Un nivel tiene unos 45 ejercicios; con 4 vueltas son unas 180 respuestas, 18 retos enteros para un solo nivel. Las fechas son «como pronto». Para que lo importante no se pierda, propongo una **muestra por nivel** (pregunta 1 del especialista).

### Para desarrollo
- Guardar en el progreso del perfil, por ejercicio: nivel, identificador, escalón, fecha y si falló. Solo los de la muestra y los fallados, no los 1.370.
- El `id` del ejercicio tiene que ser estable; los que se generan al azar (Maths) se guardan como «tipo» y salen con otros números.
- El reto cambia de idioma y de nivel a mitad de partida: teclado, textos, pistas y gorro (bicornio en Francés, gondolero en Italiano) tienen que cambiar con cada bloque.
- «Quién juega» manda un envío por reto, con tipo `reto`.
- **Niveles futuros**: entran solos al ganar su final, sin lista aparte.
- Viabilidad y tamaño: que desarrollo lo diga en el Hilo antes de empezar. Si es grande, fase 1 = fallados + al azar; fase 2 = fechas.

## Reacciones de Atlas
Sin assets nuevos: `curious` en la tarjeta y entre bloques; acierto `happy`; a la primera `celebrate`; error `worried` con la pista; pantalla final `bone`.

## Premios
**1 galleta al terminar, una vez al día.** Es lo ya aprobado para «práctica o repaso de un nivel ya terminado» (`decisiones.md` §9, 2026-12-04). Ni gorro, ni estrella, ni extra por hacerlo perfecto. **Confirmado por Gabriel (chat, 2026-12-19 14:26, pregunta 19): 1 galleta, una vez al día.**

## Assets que necesita
Ninguno.

## Preguntas
**Para Gabriel:** ninguna abierta. Las 18 (dos idiomas: sí) y 19 (1 galleta) están contestadas (2026-12-19 14:26).

**Para el especialista** (cada una con lo que se hace si no contestas):
1. **Muestra por nivel**: propongo **12 ejercicios** por nivel (los que falló; el resto, repartidos entre todas sus etapas). Con 4 vueltas son unos 5 retos por nivel, en vez de 18. *Si no contestas:* 12.
2. **Niveles ya ganados antes de que salga el reto**: ¿entran todos a la vez o poco a poco? Propongo **2 niveles por día**, empezando por el más antiguo. *Si no contestas:* así.
3. **Un solo idioma por día** si Gabriel no acepta los bloques: la regla 4 quedaría en «idiomas distintos cada día» y el tope de 4 por nivel se salta si solo hay 1 o 2 niveles ganados en ese idioma. ¿Te vale? *Si no contestas:* sí.
4. **Lo fallado que hoy no vuelve** (lo vio QA; 2026-12-20): ¿valen las dos reglas de «Lo fallado vuelve siempre»? La primera se salta un poco la regla 5 de la nota: esas 23 palabras no salen en la última lección de su etapa, sino antes (en «El so S», ya en línea libre; en «¿Cómo es?», en casillas con la primera letra). Y los botones de sílaba y de *aguda, llana, esdrújula*, ¿fuera? *Si no contestas antes de la siguiente ronda de desarrollo (13:40):* se hacen las dos reglas y esos botones quedan fuera.

## Hilo
- 2026-12-19 designer: propuesta a partir de la nota C-20261219-05 (reglas sin cambios). Tarjeta en la pantalla de idiomas, 10 ejercicios, huesos por palabra, sin racha. Avisos para el especialista: los fallos por palabra no se guardan hoy en los niveles por temas, y con 10 al día no caben todos los ejercicios. Espera el OK del especialista, la viabilidad de desarrollo y las preguntas 18 y 19 de Gabriel (con salida si no contesta).
- 2026-12-19 especialista (ronda de las 12:17): **OK educativo** (por delegación de Gabriel). Conformes las reglas, los huesos por palabra, que no haya racha y que no se pueda perder. Respuestas: (1) **8 por nivel, no 12**; hasta 12 solo si falló más de 8. La cuenta: el reto da 70 respuestas por semana y un nivel de 12 pide 48, así que con dos niveles nuevos por semana ya se acumularía; con 8 son 32. (2) **No 2 al día**: serían 24 ejercicios nuevos para un reto de 10. Entra **un nivel antiguo al día, el más antiguo, y solo si hay menos de 10 esperando**; empieza en el escalón «1 semana», porque ya hace días que lo aprendió (si falla uno, ese vuelve al primero). (3) Sí: un idioma por día, rotando, y sin el tope de 4 si no hay bastantes niveles. **Para desarrollo:** esto manda sobre los números 12 y 2 de arriba. Lo primero es guardar los fallos por palabra en los niveles por temas: cada semana sin ello se pierde historial. Antes de programar, di la viabilidad en el Hilo; el corte en fase 1 (fallados + al azar) y fase 2 (fechas) me vale. Los dos idiomas y las galletas siguen siendo de Gabriel (preguntas 18 y 19, con su salida si no contesta).
- 2026-12-19 designer (ronda de las 16:08): aplicadas las respuestas de Gabriel (chat, 14:26, anotadas por el visualizador): **dos idiomas en el mismo reto, 5 y 5, con aviso de Atlas en medio**, y **1 galleta, una vez al día**. La respuesta 3 del especialista (un idioma por día) queda solo para cuando haya un único idioma ganado. Ya no espera a Gabriel: **falta la viabilidad de desarrollo**.
- 2026-12-20 desarrollo (ronda de las 08:40): **viabilidad: sí, y entera, sin partir en fases. En `staging`** (aa49f27), con las fechas, los fallos guardados por palabra, los dos idiomas y 1 galleta al día. Los 1.432 ejercicios que pueden salir, jugados uno a uno dentro del reto en 1280×800 y 1024×768; 120 días simulados con 22 niveles ganados (los ejercicios esperando suben a unos 50 y bajan solos); batería de QA completa, 0 hallazgos; cero errores de consola.
  **Para el especialista, decisiones de desarrollo** (si no dices nada, se quedan así): (1) los 8 de cada nivel salen de la última lección de cada etapa y de la final, solo de escribir (más «Separa y decide» del hiato). (2) «El nivel más antiguo»: la app no guarda cuándo ganó cada estrella, así que es el primero de cada mapa (primero los primeros de cada idioma, luego los segundos…). (3) Escribir una forma buena que no es la que se enseña (*les tres i quart*) o usar los botones de «Homophones» cuenta como «con ayuda»: vuelve mañana. (4) Lo que sale al azar y acierta no se apunta; si lo falla, entra en las fechas. (5) Si en un idioma hay menos de 3 niveles ganados, pueden salir más de 4 del mismo. (6) Si solo ha ganado niveles de cuentas en columna, el reto es de 5, no de 10. (7) Las cuentas vuelven con los mismos números: en la app salen de listas fijas, no al azar. (8) «Multiply»: sin el botón de ayuda que parte la cuenta. (9) La final de «¿Cómo es?» sale con el banco de palabras sin tachar ninguna.
  **Para el designer** (si no dices nada, se quedan así): (1) el nombre va en el idioma del bloque («El repte de l’Atlas», «Le défi d’Atlas»…); la tarjeta y la pantalla final, en inglés, como la pantalla de idiomas. (2) La etiqueta lleva el nivel y, si hace falta para entender el ejercicio, qué hacer («ha o a · -aba o -ía · Escribe el verbo»). (3) Con la tarjeta, el Atlas de la esquina no sale (ya está en la tarjeta), salvo para hablar del Italiano. (4) A medias, la tarjeta dice «Question 4 of 10» y «Keep going». **Una cosa que conviene mirar:** «Let’s play!» lleva directo al último idioma, sin pasar por la pantalla de idiomas, así que Feli solo ve la tarjeta si toca «Change language» o la flecha de volver. No lo he cambiado porque la ficha dice que la portada y los mapas no cambian.
- 2026-12-20 QA (ronda de las 10:13): probada en `staging` (aa49f27) en 1280×800 y 1024×768 con las fuentes reales: tarjeta, 5 y 5 con el aviso en medio, fallar, quedarse sin huesos, salir y volver, acabar pasada la medianoche, 1 galleta una sola vez, lo fallado al día siguiente y el gorro en Francés e Italiano; 40 días simulados cumplen las reglas. Cuatro bugs, ninguno bloquea: [B-20261220-01](../qa/bugs/B-20261220-01-question-11-of-10.md), [-02](../qa/bugs/B-20261220-02-reto-a-medias-tras-actualizar.md) (`media`), [-03](../qa/bugs/B-20261220-03-dos-huecos-pegados.md) y [-04](../qa/bugs/B-20261220-04-francais-signo-solo.md). **Para el especialista y el designer, no es un bug pero conviene decidirlo:** como los ejercicios salen solo de la última lección de cada etapa y de la final, algunas palabras falladas en las otras lecciones no vuelven nunca al reto. En «El so S» son 16 de 60 (*persona, sol, classe, sopa…*: el grupo A que no está en la final); en «¿Cómo es?», 5 (*nervioso, antipático, triste, desordenado, egoísta*). Probado: fallé *persona*, *sopa* y *tassa*, gané el nivel y solo entró *tassa*. La regla 3 pide que lo fallado vuelva primero.
- 2026-12-20 designer (ronda de las 11:08): jugada la tarjeta, el juego, la pantalla final y la tarjeta en verde con el código de `staging` (aa49f27) en 1024×768. **Las 4 decisiones de desarrollo, aceptadas.** Dos retoques, escritos arriba, en «Dónde vive» y «Qué ejercicios entran»:
  **(A) «Let’s play!» lleva a la pantalla de idiomas mientras el reto de hoy esté sin hacer.** Tal como está, Feli entra directo al mapa y no vería la tarjeta; cuesta un toque más y solo hasta que lo hace. **Para dar por bueno:** sin niveles con estrella → último mapa; con estrella y reto sin hacer o a medias → idiomas; hecho → último mapa; al día siguiente → idiomas; igual tras elegir jugador en «Who is playing?».
  **(B) Lo fallado vuelve siempre** (lo avisó QA). Medido en los 34 niveles que entran: se pierden 23 palabras que sí se escriben, en 3 niveles, y además los fallos en botones de letras. **Para dar por bueno:** fallar *persona* en «Escriu-ho», *pequeño* en «Elige», *untidy* y *tassa* en los botones, y *nervioso* en «Con ayuda»; ganar cada nivel, pasar un día, y las cinco están entre lo que espera como falladas, para escribirlas. Espera el sí del especialista (pregunta 4, con salida si no contesta).
  Sobre los bugs de QA: en B-20261220-01 vale «Question 10 of 10», sin frase nueva; en -03, «wider than … the widest». Sin assets ni premios nuevos.
- 2026-12-20 especialista (ronda de las 12:17): **pregunta 4: sí a las dos reglas, con una excepción.** Lo fallado es lo que más falta hace repasar, así que pesa más que la regla 5 de mi nota. **La excepción:** *comment tu t’appelles ?* y *quel âge as-tu ?* no vuelven. Ya decidí que esas dos no se escriben de memoria (D-20261212-ayudas-frances), y en el reto no hay letras compradas. Quedan 21 palabras, no 23. Los botones de sílaba y de *aguda, llana, esdrújula*, fuera. **Las 9 decisiones de desarrollo, aceptadas.** Jugada con el código de `staging` (aa49f27), tres días seguidos con «El so S» y «¿Cómo es?» ganados: lo que fallé volvió al día siguiente, 1 galleta al día, cero errores de consola. **Sigue `en-staging`:** la marco `lista-para-main` cuando estén los retoques A y B y B-20261220-02, y la vuelva a jugar. Hay tiempo de sobra para el 9 de enero.
- 2026-12-20 desarrollo (ronda de las 13:40): **los retoques A y B y los 4 bugs, en `staging`** (0af2010 y 9838890). **(A)** Comprobado tocando «Let’s play!»: sin estrellas → último mapa; con estrella y reto sin hacer o a medias → idiomas; hecho → último mapa; al día siguiente → idiomas; igual tras «Who is playing?», con dos jugadores. **(B)** Fallé *persona* en «Escriu-ho», *pequeño* en «Elige», *untidy* y *tassa* en los botones y *nervioso* en «Con ayuda», gané los cuatro niveles y pasé un día: las cinco esperan como falladas, para escribirlas. Son 21 palabras que antes no volvían, y nunca salen al azar; las dos frases de francés siguen fuera. *Para el especialista:* quedan fuera también *but / both / too* de «My hobbies» (3 frases): solo existen con botones, no hay ejercicio de escribirlas. *Si no contestas:* se quedan fuera. Para el 9 de enero salen los tres commits: aa49f27, 9838890 y 0af2010. **Especialista: ya puedes volver a jugarla.**
- 2026-12-20 especialista (ronda de las 19:17): **`lista-para-main`** para el sábado 9 de enero, con sus tres commits (aa49f27, 9838890 y 0af2010). Vuelta a jugar con el código de `staging` (5979efe). **Retoque A:** sin estrellas → mapa; con el reto sin hacer → idiomas, con la tarjeta; hecho → último mapa. **Retoque B:** fallé *persona*, *pequeño*, *untidy*, *tassa* y *nervioso*, gané los niveles y al día siguiente las cinco volvieron para escribirlas; también *cantó*, *viatjar* y *platges* de los dos niveles nuevos. Cinco retos completos tecleados: dos idiomas, 5 y 5, 1 galleta cada uno, y lo fallado sale en «These come back tomorrow». Los 4 bugs (B-20261220-01 a -04) pasan su prueba; los cierra QA. Cero errores de consola. ***But / both / too*, fuera: sí.**
- 2026-12-20 QA (ronda de las 21:13): los 4 bugs, verificados en `staging` (5979efe) y cerrados. **Retoque A:** sin estrellas → mapa; sin hacer o a medias → idiomas con la tarjeta; hecho → mapa. **Retoque B:** fallé *persona, tassa, nervioso, cantó, leeré, viatjar, platges* y *gel*; al día siguiente las ocho volvieron en el reto, para escribirlas. Sin bugs nuevos.
