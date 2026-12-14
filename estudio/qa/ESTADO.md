# QA · estado (ronda 2026-12-14 21:13 · informe `2026-12-14-2114`)

| entorno | commit | deploy Netlify | batería | bugs abiertos (bloq/alta/media/baja) |
|---|---|---|---|---|
| prod | `b99cfb3` | ✅ ready (commit = `main`) | ⚠️ 1 hallazgo (B-20261213-01, ya verificado en staging) | 0/0/0/2 |
| staging | `e64b998` | ❔ sin comprobar esta ronda (WebFetch sin permiso en la ronda desatendida) | ✅ 0 hallazgos | 0/1/0/1 |

Regresión prod → staging: ✅ ningún nivel, gorro ni prenda de prod desaparece en staging; el progreso guardado con prod se abre en staging sin perder nada.

## Salida del sábado 19
- D-20261203-ropa, D-20261208-premios-italiano: ✅ batería y prueba a mano de lo nuevo (armario con las órdenes de Gabriel, vista previa, gondolero 16/16) sin fallos.
- D-20261210-dies-mesos-ca, D-20261211-because-so, D-20261211-present-perfect, D-20261212-ayudas-frances, D-20261212-multiply-2x1: ✅ sin fallos en la batería (muestra).
- D-20261213-hora-ca no está en `lista-para-main` (`cambios`): ⛔ bloqueada además por B-20261214-01.
- Batería completa (`--full`) el viernes 18 a las 21:13.

## Bugs abiertos
| bug | sev | entorno | estado | desde | para |
|---|---|---|---|---|---|
| [B-20261214-01](bugs/B-20261214-01-hora-ca-pista-una.md) · «Quina hora és?»: *de una* / *de onze* (1:30, 1:45, 11:45) dan la pista del apóstrofo en vez de la de los quarts | alta | staging | abierto · bloquea D-20261213-hora-ca | 2026-12-14 | desarrollo |
| [B-20261214-02](bugs/B-20261214-02-tecla-espai-cortada.md) · la tecla de espacio sobresale 14–18 px por abajo en los teclados con fila de acentos | baja | ambos | abierto | 2026-12-14 | desarrollo |
| [B-20261213-01](bugs/B-20261213-01-clip-gorro-placetop.md) · error de JS al salir de un ejercicio con el clip del gorro arrancando | baja | prod | verificado en staging, sale el sábado | 2026-12-13 | desarrollo |

## Verificados esta semana
- B-20261213-01 (2026-12-14, staging)

## Cobertura
**Automatizado** (`run_qa.py`): sintaxis de todos los JS, sintaxis vetada en Safari antiguo, scripts y assets citados, números 1–20 en en/es/ca, plan de lecciones de números; todas las lecciones y finales de los 26 niveles de staging (21 de prod) generadas y validadas; partidas completas con «Saltar ejercicio» (muestra o `--full`); alta de jugador; código y protección del perfil de Feli; respuestas mal, huesos y «Try again»; tarjetas de nivel de los 5 idiomas; armario (gorros y ropa) e imágenes rotas; errores de consola y recursos que no cargan; desbordes en 1280×800 y 1024×768; regresión prod → staging; compra de una prenda de punta a punta; premios de etapa y final de todos los niveles; Italiano cerrado hasta Francés 4; salir a media lección y volver; copia de seguridad; pistas al fallar; regalos de temporada.

**Pruebas de regresión de bugs** (`BUG_TESTS`): B-20261213-01 (clip con gorro), **B-20261214-01** (pista de la hora de antes en «Quina hora és?»), **B-20261214-02** (tecla de espacio dentro de la pantalla). Cada una comprobada: falla con el bug y pasa con el arreglo sugerido.

**Falta por automatizar**: la vista previa del armario (hoy probada a mano: no cambia nada guardado) y el orden de las filas del armario; el desborde de las pantallas de juego con teclado (hoy solo lo mira la prueba de B-20261214-02 en un nivel; el barrido de todas las lecciones se hizo a mano esta ronda).

Duración: muestra ≈ 8 min (staging + prod); `--full` más.
