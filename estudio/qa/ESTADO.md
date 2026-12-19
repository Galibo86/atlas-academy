# QA · estado (ronda 2026-12-19 21:13 · informe `2026-12-19-2113`)

| entorno | commit | deploy Netlify | batería (completa) | bugs abiertos (bloq/alta/media/baja) |
|---|---|---|---|---|
| prod | `85929db` | ✅ ready (commit = `main`) | ⚠️ 3 hallazgos, los tres ya conocidos; B-20261219-02 y -03 también están (sus pruebas se añadieron después) | 0/0/2/3 |
| staging | `edc9c0d` | ✅ ready (commit = `staging`, según Netlify); la web no se pudo abrir: WebFetch sin permiso en la ronda desatendida | ✅ 0 hallazgos (457 partidas, 33 niveles); B-20261219-03, con la prueba nueva | 0/0/0/1 |
| release (el bloque, sin publicar) | `b93540a` | no se despliega aparte | ✅ 0 hallazgos (batería completa); lleva B-20261219-02 y -03, como prod | 0/0/1/1 |

Regresión prod → staging y prod → release: ✅ ningún nivel, gorro ni prenda de prod desaparece; el progreso guardado con prod se abre sin perder nada.

## El bloque que espera la orden de Gabriel (`release`, b93540a)
**Ningún bug bloquea.** Probado entero. Arregla B-20261215-01, B-20261215-02 y B-20261219-01. No arregla B-20261219-02 (la primera casilla de las palabras más largas, cortada): eso queda como está hoy en prod.

## Salida del sábado 9 de enero
Ningún bug bloquea. Probadas a mano hoy y sin fallos: D-20261219-more-most y D-20261219-pol-sud (con un retoque, B-20261219-03), y D-20261219-hobbies-ing, que va en el bloque. Las demás fichas en `lista-para-main` pasan la batería completa.

## Bugs abiertos
| bug | sev | entorno | estado | desde | para |
|---|---|---|---|---|---|
| [B-20261219-02](bugs/B-20261219-02-casillas-cortadas.md) · la primera casilla de *cinquanta-quatre* y otras palabras muy largas sale cortada | media | prod | verificado en staging | 2026-12-19 | desarrollo |
| [B-20261215-01](bugs/B-20261215-01-final-sin-huesos-numeros.md) · al perder la final de un nivel de palabras, la tarjeta dice «10 new numbers» | media | prod | verificado en staging y en release | 2026-12-15 | desarrollo |
| [B-20261219-03](bugs/B-20261219-03-globo-tapa-check.md) · con palabras de 13 casillas o más, el globo tapa la punta de «Check» | baja | prod y staging | abierto | 2026-12-19 | desarrollo |
| [B-20261215-02](bugs/B-20261215-02-salir-recupera-huesos.md) · salir tras fallar y volver: la palabra cuenta como perfecta | baja | prod | verificado en staging y en release | 2026-12-15 | desarrollo |
| [B-20261219-01](bugs/B-20261219-01-contador-galletas-se-mueve.md) · el contador de galletas salta abajo a la izquierda al sumar en la pantalla de niveles | baja | prod | verificado en staging y en release | 2026-12-19 | desarrollo |

## Verificados esta semana
- B-20261219-02 (2026-12-19, staging)
- B-20261213-01 y B-20261214-02 (2026-12-19, prod: cerrados)
- B-20261219-01 (2026-12-19, staging)
- B-20261215-01 y B-20261215-02 (2026-12-18, staging)
- B-20261214-01 (2026-12-15, staging; cerrado: nunca estuvo en prod)

## Sin probar
- Un envío real de «Quién juega». Los formularios de Netlify ya están activos y el formulario `atlas-progreso` está registrado con sus 17 campos y 0 envíos; el envío solo se puede comprobar cuando salga el bloque.
- La web publicada de staging, abierta de verdad (solo el commit del deploy en Netlify).

## Cobertura
**Automatizado** (`run_qa.py`): sintaxis de todos los JS, sintaxis vetada en Safari antiguo, scripts y assets citados, números 1–20 en en/es/ca, plan de lecciones de números; todas las lecciones y finales de los 33 niveles de staging (22 de prod) generadas y validadas; partidas completas con «Saltar ejercicio» (muestra o `--full`); alta de jugador; código y protección del perfil de Feli; respuestas mal, huesos y «Try again»; tarjetas de nivel de los 5 idiomas; armario (gorros y ropa) e imágenes rotas; errores de consola y recursos que no cargan; desbordes en 1280×800 y 1024×768; regresión prod → staging; compra de una prenda de punta a punta; premios de etapa y final de todos los niveles; Italiano cerrado hasta Francés 4; salir a media lección y volver; copia de seguridad; pistas al fallar; regalos de temporada.

**Pruebas de regresión de bugs** (`BUG_TESTS`): B-20261213-01 (clip con gorro), B-20261214-01 (pista de la hora de antes en «Quina hora és?»), B-20261214-02 (tecla de espacio dentro de la pantalla), **B-20261215-01** (la final perdida de un nivel de palabras no habla de números), **B-20261215-02** (fallar, salir y volver: huesos llenos y palabra no perfecta), **B-20261219-01** (el contador de galletas no se mueve al sumar), **B-20261219-02** (las filas de casillas largas caben en la pantalla), **B-20261219-03** (el globo no tapa «Check» con palabras largas). Cada una comprobada: falla con el bug y pasa con el arreglo.

**Falta por automatizar**: lo propio de «More, most», «Cap al pol Sud» y «My hobbies» (errores típicos con su pista, palabras que no quitan hueso), hoy a mano; las fuentes reales (la batería corre sin Baloo 2 ni Nunito, así que los saltos de línea de sus capturas no son los de la tableta; hoy probado a mano con ellas en los tres niveles nuevos); lo propio de «Length and perimeter» (tocar los lados, «Same unit») y de «ha o a» (parejas seguidas, borrar la línea entera), hoy a mano; lo propio de «Homophones» (botones al 2.º fallo, vuelta al final, parejas no seguidas), de «Tricky words» («Look again», ayuda al 2.º fallo, sinónimos, ⇧) y de «Quién juega» (paquetes, nombres borrados, cola y envío simulado), hoy probado a mano; la vista previa del armario (hoy probada a mano: no cambia nada guardado) y el orden de las filas del armario; el desborde de las pantallas de juego con teclado (hoy solo lo mira la prueba de B-20261214-02 en un nivel; el barrido de todas las lecciones se hizo a mano el 2026-12-14).

Duración: muestra ≈ 8 min (staging + prod); `--full` ≈ 15 min.
