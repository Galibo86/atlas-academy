# Informe de QA · 2026-12-24-1014

| entorno | commit | estáticas+contenido | partidas jugadas | niveles |
|---|---|---|---|---|
| staging | `8e9833e` | 17576 ejercicios generados | 271 | 44 |
| prod | `eeb684f` | 12564 ejercicios generados | 195 | 31 |

Modo: **muestra** · semilla 3643 · 844 s

## Alta (1)

- **[prod · B]** B-20261219-03 sigue fallando  `firma 4037c3019a`
  <details><summary>detalle</summary>

  ```
  ca/nombres100 «vint-i-quatre» «Check» llega a 938 px y el globo empieza en 926; ca/nombres100 «cinquanta-quatre» «Check» llega a 949 px y el globo empieza en 926
  ```
  </details>

Capturas de las pantallas principales (no se suben al repo): `/tmp/atlas-qa-capturas-8fhyko2d`

## Triaje (QA, a mano)
- B-20261219-03 (prod): ya conocido, verificado en staging; sale el 9 de enero.
- **Nuevo, B-20261224-01 (`alta`, staging)**, encontrado a mano en «Números hasta 1000»: el femenino en las casillas de la etapa 1 quita hueso. Prueba de regresión añadida (`BUG_TESTS['B-20261224-01']`); en esta batería todavía no corría (se añadió durante la ronda) y, pasada aparte, falla en staging 8e9833e como debe.
- 38 errores típicos nuevos en `pruebas/errores-tipicos.json` (35 de «Números hasta 1000», 3 del femenino de la etapa 4 de «Nombres fins a 1000»): pasados aparte en staging, todos bien.
