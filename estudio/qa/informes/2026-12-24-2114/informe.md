# Informe de QA · 2026-12-24-2114

| entorno | commit | estáticas+contenido | partidas jugadas | niveles |
|---|---|---|---|---|
| staging | `7553770` | 17936 ejercicios generados | 277 | 45 |
| prod | `eeb684f` | 12564 ejercicios generados | 195 | 31 |

Modo: **muestra** · semilla 43244 · 1031 s

## Alta (1)

- **[prod · B]** B-20261219-03 sigue fallando  `firma 4037c3019a`
  <details><summary>detalle</summary>

  ```
  ca/nombres100 «vint-i-quatre» «Check» llega a 938 px y el globo empieza en 926; ca/nombres100 «cinquanta-quatre» «Check» llega a 949 px y el globo empieza en 926
  ```
  </details>

Capturas de las pantallas principales (no se suben al repo): `/tmp/atlas-qa-capturas-ldnvpxip`

## Triaje (QA, a mano)
- B-20261219-03 (prod): ya conocido, verificado en staging; sale el 9 de enero.
- **B-20261224-01 verificado y cerrado** (staging 7553770, con eaa1610): *quinientas* en las casillas del 500 sin hueso, `curious` y vuelve al final, en 1280×800 y 1024×768; su prueba de regresión, en verde (pasada aparte: en esta batería ya corría y no salió).
- **«Muntanya, lluna, col·legi» (7553770, nuevo en staging)**: probada a mano en los dos tamaños (mapa, chuleta, «Tria», *col-legi*, etapa 4 sin hueco, final); 34 errores típicos nuevos en `pruebas/errores-tipicos.json` (`ca/ca-nyll`), pasados aparte en staging: todos bien. Sin bugs del nivel. (Tres casos míos con *ñ* o *n* por *ñ* eran fallos del test: el teclado de catalán no tiene *ñ*; cambiados por otros.)
- **Nuevo, B-20261224-02 (`baja`, ambos)**: salir al mapa antes de 0,75 s tras fallar da `TypeError … innerHTML` en `tRender` (temporizadores de `js/ui.js:1669/1708/1732`); sin efecto visible. Prueba de regresión añadida (`BUG_TESTS['B-20261224-02']`): falla en staging y prod, pasa con el arreglo sugerido. En esta batería todavía no corría.
- Staging publicado: sin comprobar (WebFetch sin permiso en la ronda desatendida; Netlify no da el deploy de la rama sin su id).
