# Informe de QA · 2026-12-22-1014

| entorno | commit | estáticas+contenido | partidas jugadas | niveles |
|---|---|---|---|---|
| staging | `b6582bf` | 16008 ejercicios generados | 247 | 40 |
| prod | `eeb684f` | 12564 ejercicios generados | 195 | 31 |

Modo: **muestra** · semilla 30843 · 1035 s

## Alta (1)

- **[prod · B]** B-20261219-03 sigue fallando  `firma 4037c3019a`
  <details><summary>detalle</summary>

  ```
  ca/nombres100 «vint-i-quatre» «Check» llega a 938 px y el globo empieza en 926; ca/nombres100 «cinquanta-quatre» «Check» llega a 949 px y el globo empieza en 926
  ```
  </details>

Capturas de las pantallas principales (no se suben al repo): `/tmp/atlas-qa-capturas-nimzczix`

## Triaje y pruebas a mano (QA, ronda 2026-12-22 10:13)
- **B-20261219-03** (prod): ya conocido, `baja`, verificado en staging (16b2abb); sale el 9 de enero. No es nuevo. La prueba lo marca como `alta` porque así se clasifican todas las pruebas de regresión que fallan.
- **Despliegues**: prod, Netlify `6b270e17…`, `ready` con `eeb684f` = `origin/main`. Staging (`b6582bf`, subido a las 00:40): no se ha podido comprobar. WebFetch no tiene permiso en las rondas sin nadie delante y Netlify no da el deploy de la rama sin su id.
- **D-20261221-z-tz-ca «Zero, cosí, dotze»** (lo único nuevo en staging, b6582bf), probada a mano con Playwright, con las fuentes reales (Baloo 2 y Nunito servidas en local), en 1280×800 y 1024×768:
  - La 9.ª tarjeta del mapa de Catalán, detrás de «Gel i jardí». Tiene 4 etapas («La z», «Entre vocals: s», «tz», «Els números») y sus lecciones con los nombres de la ficha.
  - 400 planes generados por lección: cada lección tiene exactamente las palabras de la ficha (grupos A y B, y las palabras de la etapa 1 que se mezclan). *Cosí* y *cosir* nunca salen seguidas. Ni *onze*/*dotze* ni *quinze*/*setze* salen seguidas en «Tot barrejat» de la etapa 3 ni en la etapa 4. La final tiene 10 frases distintas.
  - Botones fijos *z · s* y *z · tz*. La chuleta enseña solo las filas de la etapa: arriba a la derecha en «Escriu-ho» de la etapa 1 (no tapa el teclado) y debajo de los botones en «Tria». No sale en el resto de lecciones.
  - Una respuesta mal en cada lección de escribir y en la final: cada una da la pista de su fila y quita un hueso. Nada se corta ni se sale de la pantalla, sin errores de consola.
- **Batería ampliada**: 22 errores típicos nuevos de «Zero, cosí, dotze» en `pruebas/errores-tipicos.json`, de las 10 filas de pistas: el castellano, *ç* delante de *e, i*, *c/ç* donde va *z*, *s* donde va *z*, la *t* que sobra, *ss*, *z/c* entre vocales, la *t* que falta, *ts* y *diset*. Están en las etapas 1–4 y en la final, y con esta ronda pasan todos en staging.
