# QA · estado (ronda 2026-12-13 21:03, primera ronda)

| entorno | commit | deploy Netlify | batería | bugs abiertos (bloq/alta/media/baja) |
|---|---|---|---|---|
| prod | `b99cfb3` | ✅ ready (commit = `main`) | ⚠️ 1 hallazgo (B-20261213-01) · 8 920 ejercicios generados · 135 partidas | 0/0/0/1 |
| staging | `63413d0` | ✅ sirve la versión actual | ⚠️ 1 hallazgo (B-20261213-01) · 10 484 ejercicios generados · 159 partidas | 0/0/0/1 |

Regresión prod → staging: ✅ ningún nivel, gorro ni prenda de prod desaparece en staging; el progreso guardado con prod se abre en staging sin perder nada.

## Salida del sábado 19
- D-20261210-dies-mesos-ca, D-20261211-because-so, D-20261211-present-perfect, D-20261212-multiply-2x1: ✅ sin fallos en la batería (muestra). La batería completa (`--full`) va el viernes 18 por la noche.

## Bugs abiertos
| bug | sev | entorno | estado | desde | para |
|---|---|---|---|---|---|
| [B-20261213-01](bugs/B-20261213-01-clip-gorro-placetop.md) · error de JS al salir de un ejercicio con el clip del gorro arrancando | baja | ambos | abierto | 2026-12-13 | desarrollo |

## Verificados esta semana
- (ninguno todavía)

## Cobertura
**Automatizado** (`run_qa.py`): sintaxis de los 18 JS, sintaxis vetada en Safari antiguo, scripts y assets citados, números 1–20 en en/es/ca, plan de lecciones de números; todas las lecciones y finales de los 25 niveles generadas y validadas (4 veces, por el azar); partidas completas con «Saltar ejercicio» (muestra o `--full`); alta de jugador; código y protección del perfil de Feli; respuestas mal, huesos y «Try again»; tarjetas de nivel de los 5 idiomas; armario (gorros y ropa) e imágenes rotas; errores de consola y recursos que no cargan; desbordes en 1280×800 y 1024×768; regresión prod → staging. Se comprobó que detecta fallos metiendo 4 a propósito (respuesta con espacio, falta en «dieciséis», nivel que no avanza, fallo que no cuenta): los 4 salieron.

**Falta por automatizar**: comprar una prenda de principio a fin (galletas que bajan, prenda en el armario); premios por etapa (gorro, bufanda, bolsas) al terminar etapa y nivel; Italiano bloqueado hasta Francés 4; salir a media lección y volver; copia de seguridad y cargar copia; textos de pistas al fallar en cada nivel.
