# QA · estado (ronda 2026-12-14 10:27 · informe `2026-12-14-1027`)

| entorno | commit | deploy Netlify | batería | bugs abiertos (bloq/alta/media/baja) |
|---|---|---|---|---|
| prod | `b99cfb3` | ✅ ready (commit = `main`) | ⚠️ 1 hallazgo (B-20261213-01, ya verificado en staging) | 0/0/0/1 |
| staging | último de `staging` | ✅ | ✅ 0 hallazgos | 0/0/0/0 |

Regresión prod → staging: ✅ ningún nivel, gorro ni prenda de prod desaparece en staging; el progreso guardado con prod se abre en staging sin perder nada.

## Salida del sábado 19
- D-20261210-dies-mesos-ca, D-20261211-because-so, D-20261211-present-perfect, D-20261212-multiply-2x1: ✅ sin fallos en la batería (muestra). La batería completa (`--full`) va el viernes 18 por la noche.

## Bugs abiertos
| bug | sev | entorno | estado | desde | para |
|---|---|---|---|---|---|
| [B-20261213-01](bugs/B-20261213-01-clip-gorro-placetop.md) · error de JS al salir de un ejercicio con el clip del gorro arrancando | baja | prod | verificado en staging, sale el sábado | 2026-12-13 | desarrollo |

## Verificados esta semana
- B-20261213-01 (2026-12-14, staging)

## Cobertura
**Automatizado** (`run_qa.py`): sintaxis de los 18 JS, sintaxis vetada en Safari antiguo, scripts y assets citados, números 1–20 en en/es/ca, plan de lecciones de números; todas las lecciones y finales de los 25 niveles generadas y validadas (4 veces, por el azar); partidas completas con «Saltar ejercicio» (muestra o `--full`); alta de jugador; código y protección del perfil de Feli; respuestas mal, huesos y «Try again»; tarjetas de nivel de los 5 idiomas; armario (gorros y ropa) e imágenes rotas; errores de consola y recursos que no cargan; desbordes en 1280×800 y 1024×768; regresión prod → staging. Se comprobó que detecta fallos metiendo 4 a propósito (respuesta con espacio, falta en «dieciséis», nivel que no avanza, fallo que no cuenta): los 4 salieron.

**Añadido el 2026-12-13 (noche)**, cada prueba comprobada metiendo el fallo a propósito:
- **Compra de una prenda de punta a punta**: con 1 galleta de menos no deja cambiar; «no» en la confirmación no gasta nada; «sí» resta el precio exacto y la prenda queda en el armario; «Wear it» se la pone a Atlas; no se puede volver a comprar; sigue ahí al recargar.
- **Premios al terminar etapa y nivel** (números en/ca/es y el primer nivel de cada idioma): fin de etapa = galletas de lección + etapa y gorro o bolsa; final = +10 y la estrella; en Francés solo bicornios; en Italiano solo premios del Italiano.
- **Italiano cerrado** hasta la estrella de «Le temps et ma journée» (Francés 4), sin modo prueba; y que se abre al tenerla.
- **Salir a media lección y volver** (✕ → mapa, y cerrar y abrir la app): sigue en el mismo ejercicio de la misma lección, en los 6 tipos de mapa, y se puede terminar.

**Añadido el 2026-12-14**, cada prueba comprobada metiendo el fallo a propósito (las 6 trampas salieron):
- **Premios de todos los niveles**: los 25 niveles y los números; muestra = una etapa al azar + la final de cada uno; `--full` = todas las etapas. Además comprueba que tras la última lección se pasa a la etapa siguiente.
- **Copia de seguridad** (panel PRUEBA): guardar la copia de dos jugadores (Feli con código), borrar la tableta, cargarla y que vuelva todo; un archivo que no es copia no toca nada.
- **Pistas al fallar**: todas las pistas de todos los ejercicios existen, no están vacías y las funciones de pistas no revientan con fallos típicos; y en la 1.ª lección de cada etapa de cada nivel se falla cada ejercicio como Feli: quita un hueso y Atlas dice la pista que toca.
- **Regalos de temporada** con el reloj en su fecha: Papá Noel en diciembre (puesto), Corona de Reyes desde el 6 de enero, gorro de cumpleaños azul solo para Feli desde el 3 de diciembre, nada en julio, y cada regalo una sola vez.

**Falta por automatizar**: nada de la lista inicial. Lo siguiente que entra en la batería, según vayan saliendo: las pruebas de regresión de cada bug nuevo y las promesas de cada ficha nueva.

Duración: muestra ≈ 9 min (staging + prod); `--full` más.
