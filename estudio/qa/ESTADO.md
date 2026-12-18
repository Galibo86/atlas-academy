# QA · estado (ronda 2026-12-18 21:13 · informe `2026-12-18-2113`)

| entorno | commit | deploy Netlify | batería (completa) | bugs abiertos (bloq/alta/media/baja) |
|---|---|---|---|---|
| prod | `b99cfb3` | ✅ ready (commit = `main`) | ⚠️ 4 hallazgos de 3 bugs ya conocidos (B-20261213-01, B-20261214-02, B-20261215-01); B-20261215-02 también sigue (su prueba se añadió después) | 0/0/1/3 |
| staging | `04bbd96` | ✅ ready (commit = `staging`, según Netlify); la web no se pudo abrir: WebFetch sin permiso en la ronda desatendida | ✅ 0 hallazgos (406 partidas, 28 niveles) | 0/0/0/0 |

Regresión prod → staging: ✅ ningún nivel, gorro ni prenda de prod desaparece en staging; el progreso guardado con prod se abre en staging sin perder nada.

## Salida del sábado 19
**Ningún bug bloquea.** Las 10 fichas en `lista-para-main` están probadas con la batería completa en `staging`: D-20261203-ropa, D-20261208-premios-italiano, D-20261210-dies-mesos-ca, D-20261211-because-so, D-20261211-present-perfect, D-20261212-ayudas-frances, D-20261212-multiply-2x1, D-20261213-hora-ca, D-20261213-tricky-words y D-20261214-homophones (esta, también a mano).

**Qué entra depende de las preguntas 16 y 17.** Ensayo en una copia local (cherry-pick sobre `main`, sin subir nada) y batería de muestra en cada caso:

| respuesta de Gabriel | entra | se queda fuera | batería |
|---|---|---|---|
| sí a la 16 y a la 17 | las 10 fichas, «Quién juega» y los 4 arreglos | nada | ✅ 0 hallazgos |
| sí solo a la 17 | 9 fichas y los arreglos de B-20261213-01 y B-20261214-02 | «Homophones» (04bbd96) y los arreglos cae1698 y 1b700ef: chocan en `js/ui.js` porque están hechos encima de «Quién juega» (f590612) | ⚠️ B-20261215-01 y -02, que ya están en prod |
| ninguna | «Dies, mesos i estacions» y el arreglo de B-20261214-02 (de lo demás no se ha probado cada ficha suelta) | el resto; a7b7c46 (B-20261213-01), cae1698 y 1b700ef también chocan en `js/ui.js` | ⚠️ B-20261213-01, B-20261215-01 y -02, que ya están en prod |

Orden probado (primera fila): el de desarrollo en el tablero, con f590612 justo antes de ae82d57, y al final cae1698, 1b700ef y 04bbd96. Los únicos choques son los dos de `css/styles.css` de la pregunta 17, resueltos dejando los dos trozos.

## Bugs abiertos
| bug | sev | entorno | estado | desde | para |
|---|---|---|---|---|---|
| [B-20261215-01](bugs/B-20261215-01-final-sin-huesos-numeros.md) · al perder la final de un nivel de palabras, la tarjeta dice «10 new numbers» | media | prod | verificado en staging | 2026-12-15 | desarrollo |
| [B-20261215-02](bugs/B-20261215-02-salir-recupera-huesos.md) · salir tras fallar y volver: la palabra cuenta como perfecta | baja | prod | verificado en staging | 2026-12-15 | desarrollo |
| [B-20261214-02](bugs/B-20261214-02-tecla-espai-cortada.md) · la tecla de espacio sobresale por abajo en los teclados con acentos | baja | prod | verificado en staging | 2026-12-14 | desarrollo |
| [B-20261213-01](bugs/B-20261213-01-clip-gorro-placetop.md) · error de JS al salir de un ejercicio con el clip del gorro arrancando | baja | prod | verificado en staging | 2026-12-13 | desarrollo |

## Verificados esta semana
- B-20261215-01 y B-20261215-02 (2026-12-18, staging)
- B-20261214-01 (2026-12-15, staging; cerrado: nunca estuvo en prod)
- B-20261214-02 (2026-12-15, staging)
- B-20261213-01 (2026-12-14, staging)

## Sin probar
- Un envío real de «Quién juega»: los formularios de Netlify siguen sin activar (pregunta 15 del tablero).
- La web publicada de staging, abierta de verdad (solo el commit del deploy en Netlify).

## Cobertura
**Automatizado** (`run_qa.py`): sintaxis de todos los JS, sintaxis vetada en Safari antiguo, scripts y assets citados, números 1–20 en en/es/ca, plan de lecciones de números; todas las lecciones y finales de los 28 niveles de staging (21 de prod) generadas y validadas; partidas completas con «Saltar ejercicio» (muestra o `--full`); alta de jugador; código y protección del perfil de Feli; respuestas mal, huesos y «Try again»; tarjetas de nivel de los 5 idiomas; armario (gorros y ropa) e imágenes rotas; errores de consola y recursos que no cargan; desbordes en 1280×800 y 1024×768; regresión prod → staging; compra de una prenda de punta a punta; premios de etapa y final de todos los niveles; Italiano cerrado hasta Francés 4; salir a media lección y volver; copia de seguridad; pistas al fallar; regalos de temporada.

**Pruebas de regresión de bugs** (`BUG_TESTS`): B-20261213-01 (clip con gorro), B-20261214-01 (pista de la hora de antes en «Quina hora és?»), B-20261214-02 (tecla de espacio dentro de la pantalla), **B-20261215-01** (la final perdida de un nivel de palabras no habla de números), **B-20261215-02** (fallar, salir y volver: huesos llenos y palabra no perfecta). Cada una comprobada: falla con el bug y pasa con el arreglo.

**Falta por automatizar**: lo propio de «Homophones» (botones al 2.º fallo, vuelta al final, parejas no seguidas), de «Tricky words» («Look again», ayuda al 2.º fallo, sinónimos, ⇧) y de «Quién juega» (paquetes, nombres borrados, cola y envío simulado), hoy probado a mano; la vista previa del armario (hoy probada a mano: no cambia nada guardado) y el orden de las filas del armario; el desborde de las pantallas de juego con teclado (hoy solo lo mira la prueba de B-20261214-02 en un nivel; el barrido de todas las lecciones se hizo a mano el 2026-12-14).

Duración: muestra ≈ 8 min (staging + prod); `--full` ≈ 15 min.
