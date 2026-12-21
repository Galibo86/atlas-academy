# Informe de QA · 2026-12-21-2113

| entorno | commit | estáticas+contenido | partidas jugadas | niveles |
|---|---|---|---|---|
| staging | `9b66abe` | 15680 ejercicios generados | 241 | 39 |
| prod | `eeb684f` | 12564 ejercicios generados | 195 | 31 |

Modo: **muestra** · semilla 84038 · 805 s

## Alta (1)

- **[prod · B]** B-20261219-03 sigue fallando  `firma 4037c3019a`
  <details><summary>detalle</summary>

  ```
  ca/nombres100 «cinquanta-set» «Check» llega a 938 px y el globo empieza en 926; ca/nombres100 «cinquanta-quatre» «Check» llega a 949 px y el globo empieza en 926
  ```
  </details>

Capturas de las pantallas principales (no se suben al repo): `/tmp/atlas-qa-capturas-o94o9bmj`

## Triaje y pruebas a mano (QA)
- Prod: Netlify `6b270e17…` `ready`, commit `eeb684f` = `origin/main`. Staging: deploy `6b2923f2…` `ready` con 9b66abe = `origin/staging` (la web, sin abrir: WebFetch sin permiso).
- `[alta] B-20261219-03 sigue fallando` en prod: es el bug conocido (baja, verificado en staging, sale el 9 de enero). La prueba lo marca alta por diseño; no es nuevo.
- B-20261221-01 verificado en staging: 0 + 3 / 8 → queda 3/8 y vale. Cerrado.
- «Il y a un chat» (2859e4f): 32 errores típicos nuevos en `pruebas/errores-tipicos.json` (`fr/fr-ilya`), pasados aparte contra staging (0 hallazgos; comprobado que la prueba falla si se espera otra cosa). Capturas a mano en 1280×800 y 1024×768 con Baloo 2 y Nunito reales (fontsource por npm): sin desbordes ni errores de consola. Sin las fuentes, la frase más larga de la final se parte en dos líneas en 1024×768: es del entorno de pruebas, no de la app.
