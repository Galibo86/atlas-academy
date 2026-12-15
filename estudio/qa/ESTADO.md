# QA · estado (ronda 2026-12-15 10:13 · informe `2026-12-15-1013`)

| entorno | commit | deploy Netlify | batería | bugs abiertos (bloq/alta/media/baja) |
|---|---|---|---|---|
| prod | `b99cfb3` | ✅ ready (commit = `main`) | ⚠️ 2 bugs ya conocidos (B-20261213-01 y B-20261214-02, verificados en staging) | 0/0/1/3 |
| staging | `ae82d57` | ✅ ready según Netlify (último deploy de la rama = «Tricky words»); contenido de la web sin abrir: WebFetch sin permiso en la ronda desatendida | ✅ 0 hallazgos; con otra semilla y la prueba nueva, solo B-20261215-01 | 0/0/1/1 |

Regresión prod → staging: ✅ ningún nivel, gorro ni prenda de prod desaparece en staging; el progreso guardado con prod se abre en staging sin perder nada.

## Salida del sábado 19
- D-20261203-ropa, D-20261208-premios-italiano, D-20261210-dies-mesos-ca, D-20261211-because-so, D-20261211-present-perfect, D-20261212-ayudas-frances, D-20261212-multiply-2x1: ✅ sin cambios desde la ronda anterior y sin fallos en la batería (muestra). **Nada bloqueado.**
- Aún en `en-staging` (falta el `lista-para-main` del especialista), sin nada de QA que las bloquee: D-20261213-hora-ca (B-20261214-01 cerrado), D-20261213-tricky-words y D-20261212-quien-juega (probadas a mano).
- Batería completa (`--full`) el viernes 18 a las 21:13.

## Bugs abiertos
| bug | sev | entorno | estado | desde | para |
|---|---|---|---|---|---|
| [B-20261215-01](bugs/B-20261215-01-final-sin-huesos-numeros.md) · al perder la final de un nivel de palabras, la tarjeta dice «10 new numbers» (en, es, ca) | media | ambos | abierto | 2026-12-15 | desarrollo |
| [B-20261215-02](bugs/B-20261215-02-salir-recupera-huesos.md) · salir tras fallar devuelve los huesos y la palabra cuenta como perfecta: ¿a propósito? | baja | ambos | abierto | 2026-12-15 | designer |
| [B-20261214-02](bugs/B-20261214-02-tecla-espai-cortada.md) · la tecla de espacio sobresale por abajo en los teclados con acentos | baja | prod | verificado en staging, sale el sábado | 2026-12-14 | desarrollo |
| [B-20261213-01](bugs/B-20261213-01-clip-gorro-placetop.md) · error de JS al salir de un ejercicio con el clip del gorro arrancando | baja | prod | verificado en staging, sale el sábado | 2026-12-13 | desarrollo |

## Verificados esta semana
- B-20261214-01 (2026-12-15, staging; cerrado: nunca estuvo en prod)
- B-20261214-02 (2026-12-15, staging)
- B-20261213-01 (2026-12-14, staging)

## Sin probar
- Un envío real de «Quién juega»: los formularios de Netlify siguen sin activar (pregunta 15 del tablero).

## Cobertura
**Automatizado** (`run_qa.py`): sintaxis de todos los JS, sintaxis vetada en Safari antiguo, scripts y assets citados, números 1–20 en en/es/ca, plan de lecciones de números; todas las lecciones y finales de los 27 niveles de staging (21 de prod) generadas y validadas; partidas completas con «Saltar ejercicio» (muestra o `--full`); alta de jugador; código y protección del perfil de Feli; respuestas mal, huesos y «Try again»; tarjetas de nivel de los 5 idiomas; armario (gorros y ropa) e imágenes rotas; errores de consola y recursos que no cargan; desbordes en 1280×800 y 1024×768; regresión prod → staging; compra de una prenda de punta a punta; premios de etapa y final de todos los niveles; Italiano cerrado hasta Francés 4; salir a media lección y volver; copia de seguridad; pistas al fallar; regalos de temporada.

**Pruebas de regresión de bugs** (`BUG_TESTS`): B-20261213-01 (clip con gorro), B-20261214-01 (pista de la hora de antes en «Quina hora és?»), B-20261214-02 (tecla de espacio dentro de la pantalla), **B-20261215-01** (la final perdida de un nivel de palabras no habla de números). Cada una comprobada: falla con el bug y pasa con el arreglo sugerido.

**Arreglado en la batería**: la prueba de la copia de seguridad fallaba a veces (miraba antes de que se leyera el archivo); ahora espera a la tarjeta: 8 de 8.

**Falta por automatizar**: lo propio de «Tricky words» («Look again», ayuda al 2.º fallo, sinónimos, ⇧) y de «Quién juega» (paquetes, nombres borrados, cola y envío simulado), hoy probado a mano; la vista previa del armario (hoy probada a mano: no cambia nada guardado) y el orden de las filas del armario; el desborde de las pantallas de juego con teclado (hoy solo lo mira la prueba de B-20261214-02 en un nivel; el barrido de todas las lecciones se hizo a mano el 2026-12-14).

Duración: muestra ≈ 8 min (staging + prod); `--full` más.
