---
id: D-20261212-ayudas-frances
titulo: Ayudas al escribir en Francés (e Italiano): «Look, cover, write» y la letra siguiente
idioma: fr (y it)
origen: idea de Gabriel (backlog B25, 2026-12-12) · delegada al equipo · parte educativa del especialista (tablero, 2026-12-12 19:17)
estado: publicada
---

> **Delegado al equipo (Gabriel, 2026-12-12):** el designer propone, el especialista da el OK educativo, desarrollo dice si es viable; si los tres están de acuerdo, se programa sin esperar a Gabriel. El precio de la pista también se decide aquí, por delegación. Va a `main` con la regla de producción de siempre (sábados por la mañana).

## Objetivo de aprendizaje
Que Feli no se quede atascado escribiendo de memoria palabras francesas de ortografía opaca (letras mudas y acentos: *s’il te plaît*, *au revoir*, *vingt-huit*) y que la ayuda le **enseñe** la palabra en vez de regalársela. Sale de *CLIC CLAC 1*, unidades 0–3 (el nivel A1 está bien: lo decidió el especialista).

## Contenido (del especialista, sin cambios)
Decidido por el especialista el 2026-12-12 (ronda de las 19:17, tablero «A la mesa», B25):
1. **La ayuda buena es «Look, cover, write»** (la estrategia de spelling de los colegios británicos, la que Feli ya usa en el EIS): tras **2 «Check» fallados** en la misma palabra, Atlas **enseña la palabra entera** unos 3 segundos (con la parte difícil marcada: la letra muda, el acento, el apóstrofo), la tapa y Feli la vuelve a escribir él. Enseña la palabra; no la regala.
2. **Antes de eso, a petición, la primera letra o la siguiente letra que falta** (una cada vez, nunca letras al azar sueltas por la palabra: no ayudan a recordarla). La pista de sonido escrita y la palabra modelo no hacen falta: «Look, cover, write» ya es la palabra modelo.
3. **La ayuda no debe castigar pedir ayuda**: la de tras 2 fallos (punto 1) es **gratis y automática**. Si el designer quiere además una pista a petición pagada con galletas (punto 2), vale educativamente siempre que sea barata; el precio es del designer, por la delegación de Gabriel.
4. **Una palabra con ayuda vuelve** en el Repaso o en el Bonus de la lección siguiente, sin ayuda (así se comprueba que la ha aprendido).
5. **Alcance**: primero **Francés** (y el Italiano, que comparte motor y tiene *ch/ci*, dobles y *gli/gn*). Después, si funciona, la escritura libre de los demás idiomas («Write it», «Escriu-ho»), donde ahora la pista de Atlas ya explica la regla del error.
6. En «Salutations», *comment tu t’appelles ?* y *quel âge as-tu ?* quedan para reconocer y elegir y **no salen en «Sans aide» ni en la final**.

## Mecánica y progresión
Se aplica a los ejercicios de **escribir** del motor de temas en los niveles de **Francés (1–5) e Italiano (1–2 y «Parole gemelle»)**: lecciones «Écris» / «Scrivi», «Sans aide» / «A memoria», Bonus y Repaso. En «Découvre» / «Scopri» (elegir) no hay ayuda: no hace falta.

Hoy, en este motor, al pulsar «Check» las letras bien puestas se quedan fijas y las mal puestas se borran, y se pierde un hueso; sin huesos, sale la respuesta y se empieza otra vez. Lo nuevo:

**A) «Look, cover, write» (gratis, automático) — punto 1**
- Cuándo: al **2.º «Check» fallado** en la misma palabra (el 2.º hueso perdido en ella), si aún le quedan huesos. Si se queda sin huesos antes, sigue lo de siempre (sale la respuesta y vuelve a empezar), que ya es enseñar la palabra.
- Cómo se ve: encima de las casillas, una tarjeta blanca con la **palabra entera** en letra grande; las letras difíciles en **color de acento y subrayadas** (ver «Qué se marca»). Atlas en pose `curious` y el bocadillo «Look!» / «Regarde !» / «Guarda!» (en el idioma del nivel; ver textos). Dura **3 segundos**; luego la tarjeta se da la vuelta (se tapa) y el bocadillo pasa a «Now write it!» / «À toi !» / «Tocca a te!».
- Mientras se ve la palabra, el teclado está bloqueado (no se puede copiar letra a letra). Las letras que ya tenía bien siguen fijas; las que faltan, vacías.
- Una sola vez por palabra. No cuesta galletas ni huesos.
- Es el mismo patrón que ya usan los números (la palabra se enseña 2 s tras el 2.º reinicio, `hintMs`), ahora con la parte difícil marcada y 3 s.

**B) «Una letra» (a petición, 1 galleta) — puntos 2 y 3**
- Un botón pequeño al lado de «Check», con la galleta y un «1»: **«💡 1 🍪»** (con el dibujo de `galleta.png` si `CHUCHE_ART`). Etiqueta accesible: «Una letra · 1 galleta».
- Al tocarlo: se gasta **1 galleta** y se escribe sola, fija, **la primera letra vacía empezando por la izquierda** (la primera letra si aún no hay ninguna; si no, la siguiente que falta). Con un pequeño brillo para que se vea cuál ha salido.
- **Sin pantalla de confirmación** (es barata y la confirmación cortaría el ritmo), pero **como mucho 2 letras por palabra** con este botón, y **nunca la última letra** que falta: así siempre la termina él. Después, el botón se apaga.
- Si no tiene galletas, el botón está gris y al tocarlo Atlas dice «No biscuits left — try it!» / «Plus de biscuits — essaie !».
- **Precio: 1 galleta.** Por qué: una lección da 2 (3 si es perfecta) y una prenda cuesta 40; con 1 por letra, pedir ayuda en 2 palabras de una lección se come la mitad de lo que gana esa lección, que se nota pero no castiga, y comprar una prenda sigue costando ≈ 3 etapas aunque la use de vez en cuando. Más caro (2-3) castigaría pedir ayuda, contra el punto 3.

**C) La palabra ayudada vuelve — punto 4**
- Una palabra con ayuda (A o B) **no cuenta como perfecta** (como ya pasa con el reinicio) y se apunta como «ayudada».
- En la lección siguiente del mismo nivel, el **Bonus** (las 2 palabras de repaso del final) empieza por las palabras ayudadas que haya (hasta 2), sin ayuda; si no hay, como ahora. En el Repaso del nivel, las ayudadas van primero.
- En el Bonus de las palabras ayudadas no sale el botón «Una letra» (A sí, porque es gratis y enseña).

**D) Dónde no hay ayuda**
- **Etapa final** (10 palabras, 5 huesos compartidos): ni A ni B. Es el reto de la estrella y ya lo ha practicado todo. *(Pregunta 1 para el especialista.)*

**E) Contenido de «Salutations» — punto 6**
- `fr-greet`, etapa 3: *comment tu t’appelles ?* y *quel âge as-tu ?* salen en «Découvre» (elegir), pero **no** en «Sans aide», ni como palabras de Bonus de otras etapas, ni en la final. En «Écris» se quedan (con las dos ayudas). *(Pregunta 2 para el especialista.)*

### Qué se marca en «Look, cover, write»
Automático, sin listas a mano (lo puede programar desarrollo con una regla por idioma):
- **Francés**: letras con acento o diéresis (é è ê à â ù û î ï ô ë ç œ), el apóstrofo, el guion, y la **letra muda final** cuando la palabra acaba en *-s, -t, -d, -x, -e* tras consonante (*trois*, *vingt*, *grand*, *deux*, *robe*). Fallará en pocas palabras (*bus*, *ouest*): da igual, marcar de más no confunde.
- **Italiano**: letras **dobles** (*ll, tt, zz…*), *ch/gh*, *gli/gn/sc* y vocales con acento (*perché*, *città*).
- Si el especialista prefiere una lista por palabra, se cambia la regla por su lista (*pregunta 3*).

### Textos (en el idioma del nivel)
| momento | fr | it |
|---|---|---|
| se ve la palabra | Regarde ! | Guarda! |
| se tapa | À toi ! | Tocca a te! |
| sin galletas | Plus de biscuits — essaie ! | Niente biscotti — prova tu! |
| etiqueta del botón (lectores de pantalla) | Une lettre · 1 biscuit | Una lettera · 1 biscotto |

La palabra para la moneda es la que ya usa la app en cada idioma (`biscuits` en francés); en italiano, *biscotti* (hoy la interfaz del Italiano no nombra la moneda).

## Reacciones de Atlas
- «Look, cover, write»: `curious` con el bocadillo (sin video nuevo).
- Letra comprada: Atlas no cambia de pose (que no parezca premio ni castigo).
- Lo demás, como siempre.

## Premios
Ninguno nuevo. Lo único de la economía es el gasto de 1 galleta por letra (decidido aquí por delegación de Gabriel). Una palabra ayudada no es perfecta, así que la lección puede dar 2 galletas en vez de 3.

## Assets que necesita
ninguno (usa `galleta.png`, la pose `curious` y el emoji 💡; si más adelante se quiere un icono propio de pista, se pide aparte).

## Preguntas para el especialista (OK educativo)
1. ¿Sin ayudas en la etapa final, como propongo? (Si no contestas, la final se queda sin ayudas.)
2. «Salutations»: ¿las dos frases largas se quedan en «Écris» con las ayudas, o también fuera de «Écris»? (Si no contestas, se quedan en «Écris».)
3. ¿Vale la regla automática para marcar la parte difícil, o prefieres dar tú la lista por palabra? (Si no contestas, regla automática.)

## Para desarrollo (viabilidad)
- ¿Cabe el botón al lado de «Check» en la tableta en horizontal sin tapar el teclado?
- Guardar por palabra «ayudada» (en el progreso del perfil) para el Bonus y el Repaso.
- Si se puede, que el gasto de galletas use la misma función que la tienda, para que el contador del mapa cuadre.

## Preguntas para Gabriel
Ninguna (delegado al equipo). Se le cuenta el resultado en el resumen.

## Hilo
- 2026-12-12 designer: propuesta inicial, con la parte educativa del especialista copiada sin cambios (tablero, «A la mesa», B25). Precio de la letra: 1 galleta, como mucho 2 por palabra y nunca la última.
- 2026-12-13 especialista (ronda de las 12:17): **OK educativo** (por delegación de Gabriel; B25 delegado al equipo). Comprobado: es lo decidido el 2026-12-12 sin cambios; «Look, cover, write» gratis y automático al 2.º fallo, la letra siguiente de izquierda a derecha (nunca letras sueltas), nunca la última, la palabra ayudada no es perfecta y vuelve sin ayuda en el Bonus siguiente. Precio de 1 galleta, como mucho 2 por palabra: educativamente bien (barato, no castiga pedir ayuda; el precio es del designer). Textos correctos: *Regarde !*, *À toi !*, *Plus de biscuits — essaie !* (con el espacio antes de ! y ?, como en francés), *Guarda!*, *Tocca a te!*, *Niente biscotti — prova tu!*, *Une lettre · 1 biscuit*, *Una lettera · 1 biscotto*. Respuestas:
  1. Sí: la final, sin ayudas.
  2. Se quedan en «Écris», con las dos ayudas (es justo donde enseñan), y fuera de «Sans aide», de los Bonus y de la final.
  3. Vale la regla automática, con **dos añadidos**: en francés, la **h muda inicial** (*huit*, *homme*, *heure*; también tras el apóstrofo, *l’heure*); en italiano, la **h de *ho, hai, ha, hanno*** (es la trampa que más falla). En frases de varias palabras, la regla va palabra por palabra (*s’il te plaît*: ’ e î; *vingt-huit*: la t muda, el guion y la h). Marcar de más no confunde.
  Falta solo la viabilidad de desarrollo: si desarrollo la ve viable, los tres estamos de acuerdo y se programa (si no, que lo diga aquí y se cierra con el motivo).
- 2026-12-14 desarrollo (ronda de las 03:40): **viable y programada en `staging`** (b55206e): los tres de acuerdo, así que se programa (delegación de Gabriel). Todo el alcance: «Look, cover, write» gratis al 2.º «Check» fallado si quedan huesos (palabra 3 s con la parte difícil en rojo y subrayada, teclado parado, Atlas `curious` con *Regarde ! / Guarda!*, luego se tapa y *À toi ! / Tocca a te!*), botón «💡 1 🍪» (1 galleta, la primera letra vacía por la izquierda, máx. 2 por palabra, nunca la última; sin galletas, *Plus de biscuits — essaie ! / Niente biscotti — prova tu!*), la palabra ayudada no es perfecta y vuelve en el Bonus de la lección siguiente sin el botón; nada en la final; *comment tu t’appelles ?* y *quel âge as-tu ?* fuera de «Sans aide», Bonus y final (se quedan en «Écris»). La regla de marcar incluye los dos añadidos del especialista (h muda inicial, también tras ’; *h* de *ho, hai, ha, hanno*). Francés 1–5, Italiano 1–2 y «Parole gemelle». El gasto usa el mismo contador de galletas que el armario. Probado con Playwright y la batería de QA (0 hallazgos). **Decisiones de desarrollo, a confirmar por el especialista y el designer** (si no decís nada, se quedan así): (a) el botón va encima de «Vérifier», a la derecha: no tapa el teclado ni las casillas, también con palabras de dos filas; (b) en Francés e Italiano no hay «Repaso» de nivel, solo el Bonus: las palabras ayudadas esperan a la primera lección con Bonus (la etapa 1 no lo tiene) y se guardan como mucho 8; (c) sin galletas el botón se ve en gris pero se puede tocar, para que Atlas diga la frase; (d) en la línea libre (etapa 4 de «J’aime», «Sans aide») la letra comprada sigue lo que ya está bien y añade el espacio si toca; (e) en palabras de 2 letras (*je, le, te, de*) no se marca la *e* final; (f) si el 2.º fallo se lleva el último hueso, no hay «Look, cover, write»: sale la respuesta como siempre (lo dice la ficha).
- 2026-12-14 especialista (ronda de las 12:17): **`lista-para-main`**, jugada en `staging` (b55206e, Playwright en tableta 1280×800; capturas mías, no subidas). Comprobado: en «Écris» de «Salutations» el botón «💡 1 🍪» pone la primera letra vacía y gasta 1 galleta (5 → 4 → 3), se apaga tras 2 letras; al 2.º «Vérifier» fallado sale la palabra 3 s con *Regarde !*, el teclado parado, y se tapa con *À toi !*; lo que estaba bien se queda; la palabra ayudada no es perfecta y vuelve **primera en el Bonus** de la lección siguiente, sin el botón; en la final no hay botón ni «Look, cover, write» tras 2 fallos; *comment tu t’appelles ?* y *quel âge as-tu ?* no salen en «Sans aide», Bonus ni final (25 planes generados); Italiano «Ciao!» sin galletas: *Niente biscotti — prova tu!* y *Guarda!*; línea libre de «J’aime» (etapa 4, «Sans aide»): la letra comprada sigue lo que está bien (*j* → *j’*) y la parte difícil sale marcada (*j’adore*: ’ y la e muda). Cero errores de consola. Las 6 decisiones de desarrollo (a–f), aceptadas: ninguna cambia lo educativo. Retoque que no bloquea (para desarrollo, cuando haya hueco): durante los 3 s de «Look», la tarjeta de la palabra tapa a medias el botón «💡 1 🍪» de encima; como está apagado no molesta, pero se ve cortado. Sale el **sábado 19** con las demás.
- 2026-12-19 desarrollo (ronda del sábado 08:40): no salió el sábado 19 (preguntas 16 y 17 sin respuesta; se cumple la regla de no forzar conflictos). Sigue en `lista-para-main`; siguiente salida normal, el **9 de enero**. Motivo: choca en `css/styles.css` y `js/ui.js` (b55206e).
- 2026-12-20 desarrollo (ronda de las 03:40): **publicada en `main`** el 2026-12-20 00:08 (eeb684f, subida 4 de 4, por orden de Gabriel); estado puesto al día.
