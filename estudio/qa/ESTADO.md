# QA · estado (ronda 2026-12-23 21:13 · informe `2026-12-23-2129`)

| entorno | commit | deploy Netlify | batería (muestra) | bugs abiertos (bloq/alta/media/baja) |
|---|---|---|---|---|
| prod | `eeb684f` | ✅ ready (commit = `main`) | ✅ 195 partidas, 31 niveles; solo B-20261219-03, ya conocido | 0/0/0/1 |
| staging | `f266fcb` | ⚠️ sin comprobar: WebFetch sin permiso en la ronda desatendida (otra vez) y Netlify no da el deploy de la rama sin su id | ✅ 0 hallazgos (265 partidas, 43 niveles; 27 errores típicos nuevos de «Números hasta 100», todos bien) | 0/0/0/0 |

Regresión prod → staging: ✅ ningún nivel, gorro ni prenda de prod desaparece; el progreso guardado con prod se abre sin perder nada.

## Salida del sábado 9 de enero
**Ningún bug bloquea.** Las 8 fichas en `lista-para-main`: las 6 del bloque de antes, sin cambios desde la batería completa del 20 por la noche, más «Nombres fins a 1000» y «Números hasta 100» (staging ha sumado «Fractions», «Il y a un chat», el arreglo B-20261221-01, «Zero, cosí, dotze», «Coger, cojo», que no van, y «Nombres fins a 1000» y «Números hasta 100», que sí; 8cf7ec2 toca `index.html`, `js/catalan.js` y `js/ui.js`, y f266fcb `index.html` y `js/numeros100.js` (nuevo): ojo al sacar commits para la salida):
- D-20261219-more-most: ✅ jugada a mano el 19. Va con 16b2abb (B-20261219-03, verificado).
- D-20261219-pol-sud: ✅ jugada a mano el 19 y el 20.
- D-20261218-essa-ca: ✅ jugada a mano el 20.
- D-20261219-como-es: ✅ jugada a mano el 20.
- D-20261219-reto-atlas: ✅ los 4 bugs cerrados y los retoques A y B comprobados. Va con aa49f27, 9838890 y 0af2010. **Ojo:** 61bc732 («Fractions») también toca `js/reto.js`; no debe ir el 9 de enero.
- D-20261219-ayer-ahora-manana: ✅ jugada entera a mano el 20.
- D-20261222-nombres-1000-ca «Nombres fins a 1000» (8cf7ec2; `lista-para-main` desde el 23 a las 14:23, sale el 9 de enero): ✅ probada el 23 por la mañana a mano en los dos tamaños: nivel 3 del mapa de Catalán, «Tria» con falsas solo de la tabla, casillas con el espacio dado y el guionet por poner (dos filas en las largas), huesos 3/4 y 5 en la final, la frase de la etapa 4, femenino sin hueso con `curious` y de vuelta al final; la batería teclea 18 de sus errores típicos y pasan todos. Sin bugs. Para el especialista, sin bloquear: *seisanta* y *vint-cinc* llevan la pista general (igual que en «Nombres fins a 100»).
- **D-20261222-numeros-100-es «Números hasta 100»** (f266fcb; `lista-para-main` desde el 23 a las 19:17, sale el 9 de enero): ✅ probada hoy por la noche a mano en los dos tamaños: nivel 2 del mapa de Castellano, tarjeta «Números hasta 100 · veintidós · treinta y dos»; «Elige» de la etapa 1 con falsas solo de la tabla y 2 botones para el 30; casillas en la etapa 2 (la tilde es una casilla más); chuleta `38 treinta y ocho · 28 veintiocho` arriba a la derecha en la primera lección de las etapas 3 y 4, sin tapar el teclado ni la frase; frase de la etapa 4 con la cifra marcada; tecla de guion; *treintaidós* sin perder hueso, con `curious` y su frase, y de vuelta al final de la lección; final de 10 con 5 huesos. La batería teclea 27 de sus errores típicos (las 11 filas de la tabla, la *v* de la unidad y *treintaiseis* sin tilde con la pista general) y pasan todos. Sin bugs.

En `en-staging`, sin prisa:
- D-20261219-gel-jardi (para el 30 de enero): ✅ jugada entera a mano el 20.
- D-20261220-fractions (hasta marzo): ✅ probada a mano el 21 por la mañana; su único bug (B-20261221-01) cerrado el 21 por la noche.
- D-20261220-fr-il-y-a (el especialista dice 6 de febrero): ✅ probada el 21: la batería la juega y teclea 32 de sus errores típicos, todos con su pista y su hueso; a mano en los dos tamaños **con las fuentes reales**: la frase más larga de la final cabe en una línea. Sin bugs.
- D-20261221-z-tz-ca «Zero, cosí, dotze» (b6582bf; no sale antes de febrero): ✅ probada el 22 a mano, con las fuentes reales y en los dos tamaños: tarjeta, etapas, grupos y mezclas como en la ficha (400 planes por lección, sin palabras seguidas que no deban), botones fijos, chuleta solo con sus filas y sin tapar el teclado, pistas con su hueso. La batería teclea 22 de sus errores típicos y pasan todos. Sin bugs.
- D-20261221-ger-gir «Coger, cojo: -ger, -gir» (5aaa261; el especialista dice 13 de febrero): ✅ probada el 22 a mano en los dos tamaños: chuleta solo con sus filas y sin tapar el teclado, «Escribe el verbo como se dice ahora.» solo bajo las formas, «Elige» g · j con la pista de cada botón, orden en 500 tandas como en la ficha; la batería teclea 30 de sus errores típicos (filas 1–4, 4 bis, 4 ter, 4 quater y las decisiones 3 y 4 de desarrollo) y pasan todos. Sin bugs.

## Bugs abiertos
| bug | sev | entorno | estado | desde | para |
|---|---|---|---|---|---|
| [B-20261219-03](bugs/B-20261219-03-globo-tapa-check.md) · con palabras de 13 casillas o más, el globo tapa la punta de «Check» | baja | prod | verificado en staging; sale el 9 de enero | 2026-12-19 | desarrollo |

## Verificados esta semana
- **B-20261221-01** (2026-12-21 21:13, staging 9b66abe; cerrado: nunca estuvo en prod)
- B-20261220-01, -02, -03 y -04 (2026-12-20, staging; cerrados: nunca estuvieron en prod)
- B-20261215-01, B-20261215-02, B-20261219-01 y B-20261219-02 (2026-12-20, prod: cerrados)
- B-20261219-03 (2026-12-20, staging)

## Sin probar
- Un envío real de «Quién juega»: ya está en prod; se comprobará cuando Feli juegue.
- La web publicada, abierta de verdad (solo el commit del deploy en Netlify).

## Cobertura
**Automatizado** (`run_qa.py`): sintaxis de todos los JS, sintaxis vetada en Safari antiguo, scripts y assets citados, números 1–20 en en/es/ca, plan de lecciones de números; todas las lecciones y finales de los 42 niveles de staging (31 de prod) generadas y validadas, también los ejercicios de dos huecos de «Fractions» (`frac`: arriba/abajo, huecos puestos, y las cuentas *n/d of T*); partidas completas con «Saltar ejercicio» (muestra o `--full`); alta de jugador; código y protección del perfil de Feli; respuestas mal, huesos y «Try again»; tarjetas de nivel de los 5 idiomas; armario (gorros y ropa) e imágenes rotas; errores de consola y recursos que no cargan; desbordes en 1280×800 y 1024×768; regresión prod → staging; compra de una prenda de punta a punta; premios de etapa y final de todos los niveles; Italiano cerrado hasta Francés 4; salir a media lección y volver; copia de seguridad; pistas al fallar; regalos de temporada; «El reto de Atlas» (40 días simulados, ahora contando `frac` como ejercicio que puede entrar); errores típicos tecleados con su pista y su hueso (`pruebas/errores-tipicos.json`: «Ayer, ahora y mañana», «Gel i jardí», la final de «¿Cómo es?», los plurales de «El so S» y, **nuevo, 29 de «Fractions»: palabras, los dos huecos de las etapas 2 y 3, la etapa 4 y la final; los huecos se eligen como lo haría Feli, uno y luego el otro; 32 de «Il y a un chat»: género, plurales, *il y a / il n’y a pas*, *de / d’*, lugar, las respuestas que también valen y volver a escribir lo ya puesto; 22 de «Zero, cosí, dotze»: las 10 filas de pistas, *diset* incluido, en las etapas 1–4 y la final; 30 de «Coger, cojo»: las filas 1–4, 4 bis, 4 ter, 4 quater (otro tiempo bien escrito, sin hueso) y las decisiones 3 y 4 de desarrollo, en las 4 etapas y la final; **nuevo, 18 de «Nombres fins a 1000»**: las filas de la tabla (castellano, *un cent / mil cents*, sin guionet, la casilla del guionet, sin *s*, *s* en el 100, guionet tras la centena, *i*), decenas de «Nombres fins a 100» y *doze, quinse, diset* de «Zero, cosí, dotze»; `id@etapa.lección` para escoger la lección).

**Nuevo, 27 de «Números hasta 100»** (2026-12-23 noche): las 11 filas de pistas (catalán, guion, 22–29 separado, sin *y*, *i* por *y*, falta la tilde, tilde de más en el suelto, la decena con la unidad, *cien* solo, *b* por *v* también en la unidad, *veinte-* en el 22–29) en las etapas 1–4 y la final, y *treintaiseis* sin tilde (error con la pista general, decisión 2 de desarrollo).

**Pruebas de regresión de bugs** (`BUG_TESTS`): B-20261213-01, B-20261214-01, B-20261214-02, B-20261215-01, B-20261215-02, B-20261219-01, B-20261219-02, B-20261219-03, B-20261220-01 a -04 y **B-20261221-01** (03 sobre 8 en «Fractions»; comprobada: falla en 61bc732 y pasa en una copia con el arreglo sugerido).

**Falta por automatizar**: en «Números hasta 100», la forma en una palabra aceptada (*treintaidós*: sin hueso, `curious`, vuelve al final; hoy a mano) y los 2 botones del 30; en «Nombres fins a 1000», el femenino aceptado (sin hueso, `curious`, vuelve al final) y las casillas en dos filas (hoy a mano); en «Fractions», que la barra mida siempre lo mismo y cada parte ≥ 44 px, la tarjeta de la etapa 1 y «Look, cover, write» (hoy a mano); el resto de errores típicos de «El so S» y «¿Cómo es?»; adónde lleva «Let’s play!» con el reto sin hacer; lo propio de «More, most», «Cap al pol Sud» y «My hobbies»; las fuentes reales en la batería (corre sin Baloo 2 ni Nunito; a mano ya se puede: `npm pack @fontsource/baloo-2 @fontsource/nunito` y servirlas con `page.route` en lugar de Google Fonts; sin ellas las líneas libres largas se parten de más); «Length and perimeter» (tocar los lados), «ha o a», «Homophones», «Tricky words» y «Quién juega», hoy a mano; la vista previa y el orden del armario; el desborde de las pantallas de juego con teclado en todas las lecciones.

Duración: muestra ≈ 15 min (staging + prod); `--full` ≈ 21 min.
