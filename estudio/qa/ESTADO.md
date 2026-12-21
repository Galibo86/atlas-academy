# QA · estado (ronda 2026-12-21 10:13 · informe `2026-12-21-1013`)

| entorno | commit | deploy Netlify | batería (muestra) | bugs abiertos (bloq/alta/media/baja) |
|---|---|---|---|---|
| prod | `eeb684f` | ✅ ready (commit = `main`) | ✅ 195 partidas, 31 niveles; solo B-20261219-03, ya conocido | 0/0/0/1 |
| staging | `61bc732` | ✅ ready (commit = `staging`, según Netlify); la web no se pudo abrir: WebFetch sin permiso en la ronda desatendida | ✅ 0 hallazgos con la batería al día (los 5 avisos de `frac` eran del test, ya arreglado) | 0/0/0/1 |

Regresión prod → staging: ✅ ningún nivel, gorro ni prenda de prod desaparece; el progreso guardado con prod se abre sin perder nada.

## Salida del sábado 9 de enero
**Ningún bug bloquea.** Las 6 fichas en `lista-para-main`, sin cambios desde la batería completa del 20 por la noche (staging solo ha sumado «Fractions», que no va):
- D-20261219-more-most: ✅ jugada a mano el 19. Va con 16b2abb (B-20261219-03, verificado).
- D-20261219-pol-sud: ✅ jugada a mano el 19 y el 20.
- D-20261218-essa-ca: ✅ jugada a mano el 20.
- D-20261219-como-es: ✅ jugada a mano el 20.
- D-20261219-reto-atlas: ✅ los 4 bugs cerrados y los retoques A y B comprobados. Va con aa49f27, 9838890 y 0af2010. **Ojo:** 61bc732 («Fractions») también toca `js/reto.js` (`KINDS` con `frac` e `isLong`); no debe ir el 9 de enero.
- D-20261219-ayer-ahora-manana: ✅ jugada entera a mano el 20.

En `en-staging`, sin prisa:
- D-20261219-gel-jardi (para el 30 de enero): ✅ jugada entera a mano el 20.
- **D-20261220-fractions** (hasta marzo): ✅ probada hoy a mano en 1280×800 y 1024×768 (detalle en su Hilo). Un bug `baja`: B-20261221-01.

## Bugs abiertos
| bug | sev | entorno | estado | desde | para |
|---|---|---|---|---|---|
| [B-20261221-01](bugs/B-20261221-01-fractions-cero-delante.md) · «Fractions»: con un 0 delante (*03* sobre *8*), la buena se toma por «la misma cantidad» y se borra | baja | staging | abierto | 2026-12-21 | desarrollo |
| [B-20261219-03](bugs/B-20261219-03-globo-tapa-check.md) · con palabras de 13 casillas o más, el globo tapa la punta de «Check» | baja | prod | verificado en staging; sale el 9 de enero | 2026-12-19 | desarrollo |

## Verificados esta semana
- B-20261220-01, -02, -03 y -04 (2026-12-20, staging; cerrados: nunca estuvieron en prod)
- B-20261215-01, B-20261215-02, B-20261219-01 y B-20261219-02 (2026-12-20, prod: cerrados)
- B-20261219-03 (2026-12-20, staging)

## Sin probar
- Un envío real de «Quién juega»: ya está en prod; se comprobará cuando Feli juegue.
- La web publicada, abierta de verdad (solo el commit del deploy en Netlify).

## Cobertura
**Automatizado** (`run_qa.py`): sintaxis de todos los JS, sintaxis vetada en Safari antiguo, scripts y assets citados, números 1–20 en en/es/ca, plan de lecciones de números; todas las lecciones y finales de los 38 niveles de staging (31 de prod) generadas y validadas, **también los ejercicios de dos huecos de «Fractions» (`frac`: arriba/abajo, huecos puestos, y las cuentas *n/d of T*)**; partidas completas con «Saltar ejercicio» (muestra o `--full`); alta de jugador; código y protección del perfil de Feli; respuestas mal, huesos y «Try again»; tarjetas de nivel de los 5 idiomas; armario (gorros y ropa) e imágenes rotas; errores de consola y recursos que no cargan; desbordes en 1280×800 y 1024×768; regresión prod → staging; compra de una prenda de punta a punta; premios de etapa y final de todos los niveles; Italiano cerrado hasta Francés 4; salir a media lección y volver; copia de seguridad; pistas al fallar; regalos de temporada; «El reto de Atlas» (40 días simulados, ahora contando `frac` como ejercicio que puede entrar); errores típicos tecleados con su pista y su hueso (`pruebas/errores-tipicos.json`: «Ayer, ahora y mañana», «Gel i jardí», la final de «¿Cómo es?», los plurales de «El so S» y, **nuevo, 29 de «Fractions»**: palabras, los dos huecos de las etapas 2 y 3, la etapa 4 y la final; los huecos se eligen como lo haría Feli, uno y luego el otro; `id@etapa.lección` para escoger la lección).

**Pruebas de regresión de bugs** (`BUG_TESTS`): B-20261213-01, B-20261214-01, B-20261214-02, B-20261215-01, B-20261215-02, B-20261219-01, B-20261219-02, B-20261219-03, B-20261220-01 a -04 y **B-20261221-01** (03 sobre 8 en «Fractions»; comprobada: falla en 61bc732 y pasa en una copia con el arreglo sugerido).

**Falta por automatizar**: en «Fractions», que la barra mida siempre lo mismo y cada parte ≥ 44 px, la tarjeta de la etapa 1 y «Look, cover, write» (hoy a mano); el resto de errores típicos de «El so S» y «¿Cómo es?»; adónde lleva «Let’s play!» con el reto sin hacer; lo propio de «More, most», «Cap al pol Sud» y «My hobbies»; las fuentes reales (la batería corre sin Baloo 2 ni Nunito); «Length and perimeter» (tocar los lados), «ha o a», «Homophones», «Tricky words» y «Quién juega», hoy a mano; la vista previa y el orden del armario; el desborde de las pantallas de juego con teclado en todas las lecciones.

Duración: muestra ≈ 14 min (staging + prod); `--full` ≈ 21 min.
