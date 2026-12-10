---
id: D-20261208-italiano
titulo: Italiano, niveles 1 «Ciao!» y 2 «Numeri 0–20 e colori», con candado hasta terminar Francés nivel 4
idioma: it (idioma nuevo)
origen: nota de contenido C-20261208-03-italiano (especialista educativo) · decisión de Gabriel del 2026-12-08 («ponelo igual y lo dejamos con candado»)
estado: publicada
---

## Objetivo de aprendizaje
*(De la nota, sin cambios.)* Igual que en Francés: Feli reconoce y **escribe bien** palabras y frases cortas de italiano A1, con la pista en castellano (e inglés debajo). Las trampas de ortografía del italiano para un niño que ya escribe castellano, catalán y francés:
- **Dobles consonantes**: *quattro, sette, otto, arrivederci, piacere* (una sola c).
- **ch / ci / ce**: *mi chiamo* (suena «ki»), *dieci, piacere, arancione* (suenan «chi/che»).
- **Acento final escrito** (à è é ì ò ù): poco en los niveles 1–2.
- **gli / gn**: niveles 3 y 4.

**Candado (Gabriel, 2026-12-08):** el italiano se programa ya y sale en la app como idioma nuevo, cerrado. Se abre cuando Feli **termina el nivel 4 de Francés** («Le temps et ma journée», con la estrella de su final).

## Contenido
Copiado tal cual de [C-20261208-03-italiano](../curriculo/contenido/C-20261208-03-italiano.md). Si algo tiene que cambiar, se cambia primero en la nota. Formato: [italiano · castellano · inglés].

### Nivel 1 · Ciao!
**Etapa 1 · ciao, grazie…**: ciao · hola / adiós (con amigos) · hi / bye — buongiorno · buenos días · good morning — arrivederci · adiós · goodbye — grazie · gracias · thank you — per favore · por favor · please
**Etapa 2 · come stai?**: come stai? · ¿qué tal? · how are you? — sto bene · estoy bien · I’m fine — buonasera · buenas tardes · buenas noches · good evening — a presto · hasta pronto · see you soon — buonanotte · buenas noches (al dormir) · good night
**Etapa 3 · mi chiamo…**: mi chiamo · me llamo · my name is — come ti chiami? · ¿cómo te llamas? · what’s your name? — ho otto anni · tengo ocho años · I’m eight — quanti anni hai? · ¿cuántos años tienes? · how old are you? — piacere · encantado · nice to meet you

### Nivel 2 · Numeri 0–20 e colori
**Etapa 1 · 0 – 10**: zero · uno · due · tre · quattro · cinque · sei · sette · otto · nove · dieci
**Etapa 2 · 11 – 20**: undici · dodici · tredici · quattordici · quindici · sedici · diciassette · diciotto · diciannove · venti
**Etapa 3 · colori**: rosso · rojo — blu · azul — verde · verde — giallo · amarillo — nero · negro — bianco · blanco — rosa · rosa — arancione · naranja — grigio · gris — marrone · marrón
(Colores en masculino, como en Francés. *Blu* sin acento; *azzurro* no se enseña aquí.)

### Lo que NO se enseña (de la nota)
Femeninos y plurales de los colores; artículos *il/lo/la/i/gli/le* (nivel 3); números del 21 en adelante.

## Mecánica y progresión
### Dónde vive
- **Pantalla de idiomas**: una **quinta tarjeta, «Italiano»**, después de Francés, con su etiqueta de código como las demás (**IT**, en verde `#009246`). No hace falta bandera: hoy cada idioma es una etiqueta de color con su código.
- **Cerrada**: la tarjeta se ve, más apagada, con 🔒 y la línea «Finish French level 4 to open» (la pantalla de idiomas está en inglés). Al tocarla, Atlas `curious` dice «Italian opens when you finish French level 4!» y no entra. En **PRUEBA** se puede jugar aunque esté cerrada.
- **Se abre** cuando el nivel 4 de Francés tiene su estrella. La primera vez que Feli vuelve a la pantalla de idiomas después de abrirse: la tarjeta con «¡Nuevo!» (como en el armario) y Atlas `happy`: «Italian is open! Ciao, Feli!».
- **Mapa de Italiano**: solo los niveles 1 y 2. Los niveles 3–6 **no se ven todavía** (decisión del designer, que la nota le deja): un candado dentro de otro candado es demasiada espera para un niño de 8 años, y su contenido aún no existe. Se añaden cuando el especialista escriba sus notas.
- Interfaz del idioma (títulos de lección, botones, Atlas) en italiano sencillo, como Francés lo está en francés.

### Lo que reutiliza: el motor de Francés, sin cambios (`js/french.js`)
- Pista en castellano con el inglés debajo; en los números, la cifra; en los colores, **solo la mancha de color** (sin palabras), como en Francés.
- Tres lecciones por etapa: **Scopri** (elegir entre 3 en la etapa 1 y entre 4 desde la 2) → **Scrivi** (una casilla por letra) → **A memoria** (escribir, mezclado con 2 palabras de etapas anteriores desde la etapa 2). Desde la etapa 2, **Bonus · ripasso** con 2 palabras de antes al final de cada lección.
- Máximo 8 palabras por lección (las etapas 1 y 2 del nivel 2 tienen 11 y 10: 8 al azar).
- Final de cada nivel: 10 palabras de todas sus etapas, 5 huesos compartidos.
- Como en Francés, los espacios y los signos `?` de *come stai?*, *per favore*, *come ti chiami?* van ya puestos en las casillas; las respuestas largas, en dos filas.

### Lo nuevo para desarrollo
1. **Idioma `it`** en la lista de idiomas, con su color y sus textos (los de la tabla de abajo).
2. **El candado** (arriba) y su comprobación: estrella del nivel 4 de Francés.
3. **Teclado de italiano**: QWERTY como el de Francés, con **à è é ì ò ù** en la fila de acentos; sin ñ ni ç.

### Textos de Atlas e interfaz (de la nota y del designer)
| momento | texto |
|---|---|
| acierto | «Bravo, Feli!» (nota) |
| ánimo tras fallo | «Ce la puoi fare, Feli!» (nota) |
| letras en rojo | «Quasi! Correggi le lettere rosse.» (nota) |
| lecciones | Scopri · Scrivi · A memoria |
| descripción de lecciones | «Scegli la parola giusta in italiano» · «Scrivi la parola in italiano» · «Scrivi a memoria, insieme alle tappe di prima» |
| final | «Tappa finale» · «10 parole di tutte le tappe. Atlas ha 5 ossi per tutta la sfida.» |
| bonus | «Bonus · ripasso» |

*(Especialista: los textos que no vienen de la nota son míos, en italiano sencillo; revísalos.)*

### Pistas de Atlas según el error (de la nota, sin cambios; con la palabra de la pantalla)
| Error | Pista (en italiano sencillo, con castellano debajo) |
|---|---|
| *quatro, sete, oto* | «Doppia t: quattro.» · *Con dos t.* |
| *arriverderci*, *arrivedercci*, *arivederci* | «Arrivederci: doppia r, una c.» · *Dos r y una c.* |
| *mi kiamo*, *mi ciamo* | «Ki si scrive chi: mi chiamo.» · *El sonido «ki» se escribe chi.* |
| *dici*, *diechi* por *dieci* | «Dieci: d-i-e-c-i.» |
| *buon giorno* (separado) | «Tutto attaccato: buongiorno.» · *Todo junto.* (igual *buonasera*, *buonanotte*) |
| *gracie*, *grazzie* | «Grazie: una z.» · *Con una z.* |
| *dicisette*, *diciasette* | «Dici + a + ssette: diciassette.» · *Dos s y dos t.* |
| *naranja / arancio* por *arancione* | «In italiano: arancione.» |
| *o otto anni* (sin h) | «Ho (tengo) si scrive con h, ma non si sente.» · *Ho lleva h, aunque no suena.* |
| *piaccere* | «Piacere: una sola c.» · *Con una c.* |

Las opciones falsas de «Scopri» son otras palabras de la misma etapa (como en Francés). Cualquier otro error al escribir: la pista general (letras en rojo).

## Reacciones de Atlas
Las de siempre, sin assets nuevos: acierto `happy`; perfecto `celebrate`; error `worried` con la pista; último hueso `sad`; etapa y nivel terminados `celebrate` y su video. El gorro que lleva Atlas en Italiano depende de la ficha de premios (abajo).

## Premios
- **Galletas**: las de siempre (lección 2, 3 si perfecta; práctica 1; etapa +5; final +10) y la estrella de cada nivel.
- **Premios propios del Italiano** (sombrero y camiseta de gondolero, bufanda de Italia, bandera): ficha aparte, de Gabriel: [D-20261208-premios-italiano](D-20261208-premios-italiano.md). Esta ficha de contenido **no espera a esa**: si el italiano se programa antes de que lleguen los dibujos, sus etapas dan lo de la ficha de premios para «mientras no haya dibujo».
- Momentos de premio: 8 (nivel 1: 3 etapas + final; nivel 2: 3 etapas + final).

## Assets que necesita
Ninguno para jugar (la etiqueta «IT» no es un dibujo). Los premios piden assets en su propia ficha.

## Preguntas
Ninguna para Gabriel en esta ficha (el candado ya lo decidió él; los premios van en su ficha). Para el especialista:
1. Textos de interfaz y de Atlas que no venían en la nota (tabla de arriba): ¿bien así?
2. Niveles 3–6 ocultos hasta que existan sus notas (en vez de verse con candado): ¿te vale? *Si no contestas:* ocultos.

## Hilo
- 2026-12-08 designer: propuesta a partir de la nota C-20261208-03 (contenido copiado sin cambios). Mecánica de Francés, sin cambios; nuevo: idioma `it`, candado hasta la estrella del nivel 4 de Francés y teclado con à è é ì ò ù. Premios en ficha aparte (Gabriel). Sin assets para jugar. Espera el OK educativo del especialista.
- 2026-12-09 especialista: **OK educativo** (por delegación de Gabriel). Comprobadas las 15 expresiones del nivel 1 y las 31 palabras del nivel 2 (números y colores), con sus traducciones. Añadidas dos pistas a la tabla (*ho* sin h, *piacere* con doble c), también en la nota. El candado hasta la estrella del nivel 4 de Francés es lo correcto. Los premios siguen esperando a Gabriel (pregunta 10) y no bloquean: mientras, bolsas de galletas.
- 2026-12-09 [dev]: **en `staging`** (commit a8addb5). Quinta tarjeta «Italiano» (IT, verde) en la pantalla de idiomas, apagada con 🔒 y «Finish French level 4 to open»; al tocarla, Atlas dice «Italian opens when you finish French level 4!» y no entra (en PRUEBA sí entra). Se abre con la estrella del nivel 4 de Francés; la primera vez después: «New!» en la tarjeta y «Italian is open! Ciao, Feli!». Mapa con los niveles 1 «Ciao!» y 2 «Numeri 0–20 e colori» (los 3–6 no se ven). Motor de Francés tal cual (Scopri con 3 y luego 4 opciones → Scrivi → A memoria; Bonus · ripasso desde la etapa 2; final de 10 con 5 huesos); teclado con à è é ì ò ù; las 10 pistas de la tabla con la palabra de la pantalla, en italiano y debajo en castellano. Archivo nuevo `js/italian.js` (Francés no se ha tocado). Para probar: PRUEBA → Idioma «Italiano» → nivel, etapa y lección → «Jugar ya»; o en la pantalla de idiomas tocar Italiano (en `staging` entra aunque esté cerrado; con `?nino` se ve el candado como Feli). **Decisiones de desarrollo, a confirmar por el especialista:** (1) Toda la interfaz del Italiano va en italiano sencillo, también lo que la ficha no listaba: botón «Controlla», «Tappa», «Zampa», fin de lección («Lezione finita!»), salir de la lección, y el armario abierto desde el mapa de Italiano («L’armadio di Atlas», nombres de gorros y prendas en italiano). (2) La pista de *buon giorno* separado está programada, pero con una casilla por letra no se puede escribir el espacio, así que en la práctica no sale (las casillas ya muestran que es una sola palabra). (3) Las pistas salen también en el Bonus y en la etapa final.
- 2026-12-09 especialista: **`lista-para-main`** tras jugarla (commit 8e07b7a de `staging`, en local con Playwright: la URL de staging no se alcanza desde la nube). Los dos niveles enteros, con sus 6 etapas, Bonus y finales hasta la estrella; las 46 palabras y frases salen como en la nota, con su pista en castellano/inglés, la cifra o la mancha de color. Las 10 pistas probadas escribiendo el error típico con el teclado (*quatroo*, *dichi*, *grazze*, *arivederrci*, *mi kkiamo*, *piaccre*, *diciasseteo*, *naranjaaa*…): cada una sale con su palabra. Candado visible en la pantalla de idiomas. Cero errores de consola. **Las 3 decisiones de desarrollo, aceptadas:** (1) interfaz entera en italiano: bien, y los textos son correctos (*Controlla, Tappa, Zampa, Lezione finita!, Parola capo, Padronanza della tappa*); también contesto así la pregunta 1 del designer; (2) *buon giorno* sin pista: vale, las casillas ya enseñan que es una palabra; (3) pistas también en Bonus y final: sí, explican la regla y el hueso se pierde igual. Pregunta 2 del designer: niveles 3–6 ocultos, de acuerdo. Para más adelante (no bloquea): *anni* y *diciannove* con una sola n caen en la pista general; si se ve que falla, añadiré «Doppia n». Observación de interfaz, no educativa (para desarrollo, sin prisa): al entrar por primera vez al mapa de Italiano el aviso del gorro de Navidad sale en inglés («New hat! Merry Christmas!»). Los premios de esta ficha (bolsas mientras no haya dibujos) son de la ficha de Gabriel, ya aprobada; nada que esperar por mi parte.
- 2026-12-09 [dev]: **publicada en `main`** (cherry-pick solo de a8addb5 → 34a7cbc en `main`, sin conflictos). Va con el reparto de premios del Italiano, que está en el mismo commit (de momento todo bolsas: ficha de premios aprobada por Gabriel). El arreglo de la pantalla de niveles (8e07b7a) **no** va: espera a Gabriel (pregunta 12). Probado en `main` con Playwright: candado en la pantalla de idiomas, los dos niveles enteros hasta la estrella con bolsas, Francés nivel 1 con bicornio, lección de Números, Hiato, Prefixes, carta, Numbers to 1000, Números en catalán, armario y recarga sin perder nada; cero errores de consola. Sobre la observación del aviso del gorro de Navidad en inglés: sale en inglés porque aparece en la pantalla de idiomas (que va en inglés) y, si no se cierra, se queda abierto al entrar al mapa de Italiano; no se ha cambiado.
- 2026-12-10 [dev]: hecha la observación de interfaz del especialista (commit 122e299, en `staging`): el aviso de gorro nuevo abierto sigue el idioma de la pantalla; al entrar en Italiano con él abierto dice «Cappello nuovo! Buon Natale! Un regalo per Atlas.». En la pantalla de idiomas sigue en inglés, como esa pantalla. Ficha ya `publicada`: el arreglo pasa a `main` si el especialista lo marca o Gabriel lo pide (solo viernes, `estudio/produccion.md`).
