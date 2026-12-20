# QA · estado (ronda 2026-12-20 10:13 · informe `2026-12-20-1014`)

| entorno | commit | deploy Netlify | batería (completa) | bugs abiertos (bloq/alta/media/baja) |
|---|---|---|---|---|
| prod | `eeb684f` | ✅ ready (commit = `main`) | ✅ 437 partidas, 31 niveles; solo B-20261219-03, ya conocido | 0/0/0/1 |
| staging | `aa49f27` | ✅ ready (commit = `staging`, según Netlify); la web no se pudo abrir: WebFetch sin permiso en la ronda desatendida | ✅ 0 hallazgos (480 partidas, 35 niveles); los 4 bugs nuevos salieron a mano | 0/0/1/3 |

Regresión prod → staging: ✅ ningún nivel, gorro ni prenda de prod desaparece; el progreso guardado con prod se abre sin perder nada.

## El bloque del 20 de diciembre, ya en prod
✅ Primera ronda sobre prod con el bloque (eeb684f): nada roto. Cerrados los 4 bugs que arreglaba.

## Salida del sábado 9 de enero
**Ningún bug bloquea.** En `lista-para-main`:
- D-20261219-more-most: ✅ batería completa; jugada a mano el 19. Va con 16b2abb (B-20261219-03, verificado).
- D-20261219-pol-sud: ✅ batería completa; jugada a mano el 19. Va con 096430c.

Todavía en `en-staging`, esperando al especialista: D-20261218-essa-ca ✅ y D-20261219-como-es ✅ (probadas a mano, sin bugs); D-20261219-reto-atlas ⚠️ (4 bugs, ninguno bloquea; mejor que B-20261220-02 salga con ella).

## Bugs abiertos
| bug | sev | entorno | estado | desde | para |
|---|---|---|---|---|---|
| [B-20261220-02](bugs/B-20261220-02-reto-a-medias-tras-actualizar.md) · el reto se queda parado hasta el día siguiente si la app se actualiza a medias y cambia el ejercicio que falla (poco probable) | media | staging | abierto | 2026-12-20 | desarrollo |
| [B-20261220-01](bugs/B-20261220-01-question-11-of-10.md) · «Question 11 of 10» al cerrar la app en el último acierto del reto | baja | staging | abierto | 2026-12-20 | desarrollo |
| [B-20261220-03](bugs/B-20261220-03-dos-huecos-pegados.md) · fin del reto: «wider than the widest», las dos respuestas pegadas | baja | staging | abierto | 2026-12-20 | desarrollo |
| [B-20261220-04](bugs/B-20261220-04-francais-signo-solo.md) · «Maintenant, en français !» con el signo solo en otra línea | baja | staging | abierto | 2026-12-20 | desarrollo |
| [B-20261219-03](bugs/B-20261219-03-globo-tapa-check.md) · con palabras de 13 casillas o más, el globo tapa la punta de «Check» | baja | prod | verificado en staging; sale el 9 de enero | 2026-12-19 | desarrollo |

## Verificados esta semana
- B-20261215-01, B-20261215-02, B-20261219-01 y B-20261219-02 (2026-12-20, prod: cerrados)
- B-20261219-03 (2026-12-20, staging)
- B-20261213-01 y B-20261214-02 (2026-12-19, prod: cerrados)
- B-20261214-01 (2026-12-15, staging; cerrado: nunca estuvo en prod)

## Para decidir (no es un bug)
- «El reto de Atlas»: algunas palabras falladas no vuelven, porque el reto solo usa la última lección de cada etapa y la final (16 de 60 en «El so S», 5 en «¿Cómo es?»). Detalle en el Hilo de la ficha, para el especialista y el designer.

## Sin probar
- Un envío real de «Quién juega»: ya está en prod y el formulario sigue con 0 envíos en Netlify. Se comprobará cuando Feli juegue.
- La web publicada, abierta de verdad (solo el commit del deploy en Netlify).

## Cobertura
**Automatizado** (`run_qa.py`): sintaxis de todos los JS, sintaxis vetada en Safari antiguo, scripts y assets citados, números 1–20 en en/es/ca, plan de lecciones de números; todas las lecciones y finales de los 35 niveles de staging (31 de prod) generadas y validadas; partidas completas con «Saltar ejercicio» (muestra o `--full`); alta de jugador; código y protección del perfil de Feli; respuestas mal, huesos y «Try again»; tarjetas de nivel de los 5 idiomas; armario (gorros y ropa) e imágenes rotas; errores de consola y recursos que no cargan; desbordes en 1280×800 y 1024×768; regresión prod → staging; compra de una prenda de punta a punta; premios de etapa y final de todos los niveles; Italiano cerrado hasta Francés 4; salir a media lección y volver; copia de seguridad; pistas al fallar; regalos de temporada; **nuevo:** «El reto de Atlas» (40 días simulados con las reglas de la ficha y un reto jugado entero).

**Pruebas de regresión de bugs** (`BUG_TESTS`): B-20261213-01 (clip con gorro), B-20261214-01 (pista de la hora de antes en «Quina hora és?»), B-20261214-02 (tecla de espacio dentro de la pantalla), **B-20261215-01** (la final perdida de un nivel de palabras no habla de números), **B-20261215-02** (fallar, salir y volver: huesos llenos y palabra no perfecta), **B-20261219-01** (el contador de galletas no se mueve al sumar), **B-20261219-02** (las filas de casillas largas caben en la pantalla), **B-20261219-03** (el globo no tapa «Check» con palabras largas). **B-20261220-01 a -04** (El reto de Atlas: contador al cerrar, ejercicio que ya no existe, respuestas de dos huecos, signo francés). Cada una comprobada: falla con el bug y pasa con el arreglo.

**Falta por automatizar**: lo propio de «El so S» y «¿Cómo es?» (errores típicos con su pista, palabras que también valen), hoy a mano; lo propio de «More, most», «Cap al pol Sud» y «My hobbies» (errores típicos con su pista, palabras que no quitan hueso), hoy a mano; las fuentes reales (la batería corre sin Baloo 2 ni Nunito, así que los saltos de línea de sus capturas no son los de la tableta; hoy probado a mano con ellas en los tres niveles nuevos); lo propio de «Length and perimeter» (tocar los lados, «Same unit») y de «ha o a» (parejas seguidas, borrar la línea entera), hoy a mano; lo propio de «Homophones» (botones al 2.º fallo, vuelta al final, parejas no seguidas), de «Tricky words» («Look again», ayuda al 2.º fallo, sinónimos, ⇧) y de «Quién juega» (paquetes, nombres borrados, cola y envío simulado), hoy probado a mano; la vista previa del armario (hoy probada a mano: no cambia nada guardado) y el orden de las filas del armario; el desborde de las pantallas de juego con teclado (hoy solo lo mira la prueba de B-20261214-02 en un nivel; el barrido de todas las lecciones se hizo a mano el 2026-12-14).

Duración: muestra ≈ 8 min (staging + prod); `--full` ≈ 21 min.
