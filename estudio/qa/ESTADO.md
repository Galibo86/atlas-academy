# QA · estado (ronda 2026-12-20 21:13 · informe `2026-12-20-2113`)

| entorno | commit | deploy Netlify | batería (completa) | bugs abiertos (bloq/alta/media/baja) |
|---|---|---|---|---|
| prod | `eeb684f` | ✅ ready (commit = `main`) | ✅ 437 partidas, 31 niveles; solo B-20261219-03, ya conocido | 0/0/0/1 |
| staging | `5979efe` | ✅ ready (commit = `staging`, según Netlify); la web no se pudo abrir: WebFetch sin permiso en la ronda desatendida | ✅ 0 hallazgos (505 partidas, 37 niveles) | 0/0/0/0 |

Regresión prod → staging: ✅ ningún nivel, gorro ni prenda de prod desaparece; el progreso guardado con prod se abre sin perder nada.

## Salida del sábado 9 de enero
**Ningún bug bloquea.** Las 6 fichas en `lista-para-main`, con la batería completa en verde:
- D-20261219-more-most: ✅ jugada a mano el 19. Va con 16b2abb (B-20261219-03, verificado).
- D-20261219-pol-sud: ✅ jugada a mano el 19; hoy, «més d’una: les…» con *foca* y «més d’un: els…» con *ós* y *pingüí*.
- D-20261218-essa-ca: ✅ jugada a mano el 20; «més d’una» con *plaça* y «més d’un» con *gos*.
- D-20261219-como-es: ✅ jugada a mano el 20; en la final, *cobarde, miedica, olvidadizo, cotilla, atrevido, valeroso* y *simpática* no quitan hueso.
- D-20261219-reto-atlas: ✅ los 4 bugs cerrados y los retoques A y B comprobados. Va con sus tres commits (aa49f27, 9838890 y 0af2010).
- D-20261219-ayer-ahora-manana: ✅ jugada entera a mano, con errores típicos. Sin bugs.

En `en-staging`, para el 30 de enero: D-20261219-gel-jardi ✅ jugada entera a mano, con errores típicos. Sin bugs.

## Bugs abiertos
| bug | sev | entorno | estado | desde | para |
|---|---|---|---|---|---|
| [B-20261219-03](bugs/B-20261219-03-globo-tapa-check.md) · con palabras de 13 casillas o más, el globo tapa la punta de «Check» | baja | prod | verificado en staging; sale el 9 de enero | 2026-12-19 | desarrollo |

## Verificados esta semana
- B-20261220-01, -02, -03 y -04 (2026-12-20, staging; cerrados: nunca estuvieron en prod)
- B-20261215-01, B-20261215-02, B-20261219-01 y B-20261219-02 (2026-12-20, prod: cerrados)
- B-20261219-03 (2026-12-20, staging)
- B-20261213-01 y B-20261214-02 (2026-12-19, prod: cerrados)
- B-20261214-01 (2026-12-15, staging; cerrado: nunca estuvo en prod)

## Sin probar
- Un envío real de «Quién juega»: ya está en prod; en la ronda de las 10:13 el formulario tenía 0 envíos en Netlify (esta noche no se ha vuelto a mirar). Se comprobará cuando Feli juegue.
- La web publicada, abierta de verdad (solo el commit del deploy en Netlify).

## Cobertura
**Automatizado** (`run_qa.py`): sintaxis de todos los JS, sintaxis vetada en Safari antiguo, scripts y assets citados, números 1–20 en en/es/ca, plan de lecciones de números; todas las lecciones y finales de los 37 niveles de staging (31 de prod) generadas y validadas; partidas completas con «Saltar ejercicio» (muestra o `--full`); alta de jugador; código y protección del perfil de Feli; respuestas mal, huesos y «Try again»; tarjetas de nivel de los 5 idiomas; armario (gorros y ropa) e imágenes rotas; errores de consola y recursos que no cargan; desbordes en 1280×800 y 1024×768; regresión prod → staging; compra de una prenda de punta a punta; premios de etapa y final de todos los niveles; Italiano cerrado hasta Francés 4; salir a media lección y volver; copia de seguridad; pistas al fallar; regalos de temporada; «El reto de Atlas» (40 días simulados con las reglas de la ficha y un reto jugado entero); **nuevo:** errores típicos tecleados, con su pista y su hueso (`pruebas/errores-tipicos.json`: «Ayer, ahora y mañana», «Gel i jardí», la final de «¿Cómo es?» y los plurales de «El so S»; comprobado: falla en una copia estropeada a propósito). Se añadió al acabar la batería de esta ronda y se pasó aparte: 0 fallos en staging; en prod aún no están esos niveles.

**Pruebas de regresión de bugs** (`BUG_TESTS`): B-20261213-01 (clip con gorro), B-20261214-01 (pista de la hora de antes en «Quina hora és?»), B-20261214-02 (tecla de espacio dentro de la pantalla), **B-20261215-01** (la final perdida de un nivel de palabras no habla de números), **B-20261215-02** (fallar, salir y volver: huesos llenos y palabra no perfecta), **B-20261219-01** (el contador de galletas no se mueve al sumar), **B-20261219-02** (las filas de casillas largas caben en la pantalla), **B-20261219-03** (el globo no tapa «Check» con palabras largas). **B-20261220-01 a -04** (El reto de Atlas: contador al cerrar, ejercicio que ya no existe, respuestas de dos huecos, signo francés). Cada una comprobada: falla con el bug y pasa con el arreglo.

**Falta por automatizar**: el resto de errores típicos de «El so S» y «¿Cómo es?», hoy a mano; adónde lleva «Let’s play!» con el reto sin hacer y que lo fallado vuelva (retoques A y B del reto), hoy a mano; lo propio de «More, most», «Cap al pol Sud» y «My hobbies» (errores típicos con su pista, palabras que no quitan hueso), hoy a mano; las fuentes reales (la batería corre sin Baloo 2 ni Nunito, así que los saltos de línea de sus capturas no son los de la tableta; probado a mano con ellas en los cinco niveles nuevos); lo propio de «Length and perimeter» (tocar los lados, «Same unit») y de «ha o a» (parejas seguidas, borrar la línea entera), hoy a mano; lo propio de «Homophones» (botones al 2.º fallo, vuelta al final, parejas no seguidas), de «Tricky words» («Look again», ayuda al 2.º fallo, sinónimos, ⇧) y de «Quién juega» (paquetes, nombres borrados, cola y envío simulado), hoy probado a mano; la vista previa del armario (hoy probada a mano: no cambia nada guardado) y el orden de las filas del armario; el desborde de las pantallas de juego con teclado (hoy solo lo mira la prueba de B-20261214-02 en un nivel; el barrido de todas las lecciones se hizo a mano el 2026-12-14).

Duración: muestra ≈ 8 min (staging + prod); `--full` ≈ 21 min.
