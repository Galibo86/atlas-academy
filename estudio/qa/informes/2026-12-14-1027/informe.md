# Informe de QA · 2026-12-14-1027

| entorno | commit | estáticas+contenido | partidas jugadas | niveles |
|---|---|---|---|---|
| staging | `a20909f` | 10476 ejercicios generados | 159 | 25 |
| prod | `b99cfb3` | 8920 ejercicios generados | 135 | 21 |

Modo: **muestra** · semilla 21 · 530 s

## Alta (2)

- **[prod · B]** B-20261213-01 sigue fallando  `firma 7a826ece5f`
  <details><summary>detalle</summary>

  ```
  Al salir del ejercicio, el clip con gorro sigue y lanza: TypeError: Cannot read properties of null (reading 'style')
  ```
  </details>
- **[prod · F]** Error de JavaScript: TypeError: Cannot read properties of null (reading 'style')  `firma 7fb1e59d90`
  <details><summary>detalle</summary>

  ```
  (durante: premios)
  TypeError: Cannot read properties of null (reading 'style')
      at placeTop (/js/ui.js:690:57)
      at vid.onplaying (/js/ui.js:707:11)
  ```
  </details>

Capturas de las pantallas principales (no se suben al repo): `/tmp/atlas-qa-capturas-uls6bhnw`
