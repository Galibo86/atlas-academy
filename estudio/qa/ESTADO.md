# QA · estado (ronda 2026-12-19 10:13 · informe `2026-12-19-1013`)

| entorno | commit | deploy Netlify | batería (completa) | bugs abiertos (bloq/alta/media/baja) |
|---|---|---|---|---|
| prod | `85929db` | ✅ ready (commit = `main`) | ⚠️ 2 hallazgos, los dos ya conocidos (B-20261215-01 y -02); B-20261219-01 también está (su prueba se añadió después) | 0/0/1/2 |
| staging | `aa0828e` | ✅ ready (commit = `staging`, según Netlify); la web no se pudo abrir: WebFetch sin permiso en la ronda desatendida | ✅ 0 hallazgos (424 partidas, 30 niveles) | 0/0/0/0 |

Regresión prod → staging: ✅ ningún nivel, gorro ni prenda de prod desaparece en staging; el progreso guardado con prod se abre en staging sin perder nada.

## Salida del sábado
**La del 19 ya está en prod** (subida 3 de 4, 85929db) y funciona: «Dies, mesos i estacions», los premios del Italiano, la parte de la ropa que entró y los arreglos de B-20261213-01 y B-20261214-02.

**Siguiente: sábado 9 de enero. Ningún bug bloquea.** En `staging` pasan la batería completa las 8 fichas en `lista-para-main`: D-20261203-ropa (lo que falta), D-20261211-because-so, D-20261211-present-perfect, D-20261212-ayudas-frances, D-20261212-multiply-2x1, D-20261213-hora-ca, D-20261213-tricky-words y D-20261214-homophones. Qué entra depende de las preguntas 16 y 17 del tablero. El ensayo del 18 ya no vale (`main` ha cambiado): hay que repetirlo antes del 9.

Probadas a mano y sin fallos, a la espera del especialista: D-20261214-ha-a-aba y D-20261215-length-perimeter.

## Bugs abiertos
| bug | sev | entorno | estado | desde | para |
|---|---|---|---|---|---|
| [B-20261215-01](bugs/B-20261215-01-final-sin-huesos-numeros.md) · al perder la final de un nivel de palabras, la tarjeta dice «10 new numbers» | media | prod | verificado en staging | 2026-12-15 | desarrollo |
| [B-20261215-02](bugs/B-20261215-02-salir-recupera-huesos.md) · salir tras fallar y volver: la palabra cuenta como perfecta | baja | prod | verificado en staging | 2026-12-15 | desarrollo |
| [B-20261219-01](bugs/B-20261219-01-contador-galletas-se-mueve.md) · el contador de galletas salta abajo a la izquierda al sumar en la pantalla de niveles | baja | prod | verificado en staging | 2026-12-19 | desarrollo |

## Verificados esta semana
- B-20261213-01 y B-20261214-02 (2026-12-19, prod: cerrados)
- B-20261219-01 (2026-12-19, staging)
- B-20261215-01 y B-20261215-02 (2026-12-18, staging)
- B-20261214-01 (2026-12-15, staging; cerrado: nunca estuvo en prod)

## Sin probar
- Un envío real de «Quién juega»: los formularios de Netlify siguen sin activar (pregunta 15 del tablero).
- La web publicada de staging, abierta de verdad (solo el commit del deploy en Netlify).

## Cobertura
**Automatizado** (`run_qa.py`): sintaxis de todos los JS, sintaxis vetada en Safari antiguo, scripts y assets citados, números 1–20 en en/es/ca, plan de lecciones de números; todas las lecciones y finales de los 30 niveles de staging (22 de prod) generadas y validadas; partidas completas con «Saltar ejercicio» (muestra o `--full`); alta de jugador; código y protección del perfil de Feli; respuestas mal, huesos y «Try again»; tarjetas de nivel de los 5 idiomas; armario (gorros y ropa) e imágenes rotas; errores de consola y recursos que no cargan; desbordes en 1280×800 y 1024×768; regresión prod → staging; compra de una prenda de punta a punta; premios de etapa y final de todos los niveles; Italiano cerrado hasta Francés 4; salir a media lección y volver; copia de seguridad; pistas al fallar; regalos de temporada.

**Pruebas de regresión de bugs** (`BUG_TESTS`): B-20261213-01 (clip con gorro), B-20261214-01 (pista de la hora de antes en «Quina hora és?»), B-20261214-02 (tecla de espacio dentro de la pantalla), **B-20261215-01** (la final perdida de un nivel de palabras no habla de números), **B-20261215-02** (fallar, salir y volver: huesos llenos y palabra no perfecta), **B-20261219-01** (el contador de galletas no se mueve al sumar). Cada una comprobada: falla con el bug y pasa con el arreglo.

**Falta por automatizar**: las fuentes reales (la batería corre sin Baloo 2 ni Nunito, así que los saltos de línea de sus capturas no son los de la tableta; hoy probado a mano con ellas en los dos niveles nuevos); lo propio de «Length and perimeter» (tocar los lados, «Same unit») y de «ha o a» (parejas seguidas, borrar la línea entera), hoy a mano; lo propio de «Homophones» (botones al 2.º fallo, vuelta al final, parejas no seguidas), de «Tricky words» («Look again», ayuda al 2.º fallo, sinónimos, ⇧) y de «Quién juega» (paquetes, nombres borrados, cola y envío simulado), hoy probado a mano; la vista previa del armario (hoy probada a mano: no cambia nada guardado) y el orden de las filas del armario; el desborde de las pantallas de juego con teclado (hoy solo lo mira la prueba de B-20261214-02 en un nivel; el barrido de todas las lecciones se hizo a mano el 2026-12-14).

Duración: muestra ≈ 8 min (staging + prod); `--full` ≈ 15 min.
