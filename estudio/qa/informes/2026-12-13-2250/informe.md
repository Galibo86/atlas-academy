# Informe de QA · 2026-12-13-2250

| entorno | commit | estáticas+contenido | partidas jugadas | niveles |
|---|---|---|---|---|
| staging | `63413d0` | 10484 ejercicios generados | 159 | 25 |
| prod | `b99cfb3` | 8920 ejercicios generados | 135 | 21 |

Modo: **muestra** · semilla 11 · 213 s

## Alta (4)

- **[prod · B]** B-20261213-01 sigue fallando  `firma 7a826ece5f`
  <details><summary>detalle</summary>

  ```
  Al salir del ejercicio, el clip con gorro sigue y lanza: TypeError: Cannot read properties of null (reading 'style')
  ```
  </details>
- **[prod · F]** Error de JavaScript: TypeError: Cannot read properties of null (reading 'style')  `firma 7fb1e59d90`
  <details><summary>detalle</summary>

  ```
  (durante: fr/fr-numcol)
  TypeError: Cannot read properties of null (reading 'style')
      at placeTop (/js/ui.js:690:57)
      at vid.onplaying (/js/ui.js:707:11)
  ```
  </details>
- **[staging · B]** B-20261213-01 sigue fallando  `firma 7a826ece5f`
  <details><summary>detalle</summary>

  ```
  Al salir del ejercicio, el clip con gorro sigue y lanza: TypeError: Cannot read properties of null (reading 'style')
  ```
  </details>
- **[staging · F]** Error de JavaScript: TypeError: Cannot read properties of null (reading 'style')  `firma 7fb1e59d90`
  <details><summary>detalle</summary>

  ```
  (durante: it/it-gemelle)
  TypeError: Cannot read properties of null (reading 'style')
      at placeTop (/js/ui.js:723:57)
      at vid.onplaying (/js/ui.js:740:11)
  ```
  </details>

Capturas de las pantallas principales (no se suben al repo): `/tmp/atlas-qa-capturas-h098d_n4`
