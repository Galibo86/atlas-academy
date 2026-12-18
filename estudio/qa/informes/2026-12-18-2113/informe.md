# Informe de QA · 2026-12-18-2113

| entorno | commit | estáticas+contenido | partidas jugadas | niveles |
|---|---|---|---|---|
| staging | `04bbd96` | 11524 ejercicios generados | 406 | 28 |
| prod | `b99cfb3` | 8920 ejercicios generados | 327 | 21 |

Modo: **completo** · semilla 24836 · 870 s

## Alta (4)

- **[prod · B]** B-20261213-01 sigue fallando  `firma 7a826ece5f`
  <details><summary>detalle</summary>

  ```
  Al salir del ejercicio, el clip con gorro sigue y lanza: TypeError: Cannot read properties of null (reading 'style')
  ```
  </details>
- **[prod · B]** B-20261214-02 sigue fallando  `firma f17591f336`
  <details><summary>detalle</summary>

  ```
  La tecla «espai» se sale de la pantalla: 1280×800: 18 px por debajo, 1024×768: 14 px por debajo
  ```
  </details>
- **[prod · B]** B-20261215-01 sigue fallando  `firma 3742399999`
  <details><summary>detalle</summary>

  ```
  La final de un nivel de palabras habla de números: en/aan: «Out of bones! Don’t worry — try again with 10 new numbers. Try again»; es/cqz: «¡Sin huesos! Tranquilo: vuelve a intentarlo con 10 números nuevos. Otra vez»; ca/ca-apostrof: «Sense ossos! Tranquil: torna-hi amb 10 nombres nous. Torna-hi»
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

Capturas de las pantallas principales (no se suben al repo): `/tmp/atlas-qa-capturas-p6cgp9lk`
