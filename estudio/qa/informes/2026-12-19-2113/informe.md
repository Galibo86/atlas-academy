# Informe de QA · 2026-12-19-2113

| entorno | commit | estáticas+contenido | partidas jugadas | niveles |
|---|---|---|---|---|
| staging | `edc9c0d` | 13204 ejercicios generados | 457 | 33 |
| prod | `85929db` | 9324 ejercicios generados | 340 | 22 |

Modo: **completo** · semilla 11239 · 868 s

## Alta (3)

- **[prod · B]** B-20261215-01 sigue fallando  `firma 3742399999`
  <details><summary>detalle</summary>

  ```
  La final de un nivel de palabras habla de números: en/aan: «Out of bones! Don’t worry — try again with 10 new numbers. Try again»; es/cqz: «¡Sin huesos! Tranquilo: vuelve a intentarlo con 10 números nuevos. Otra vez»; ca/ca-apostrof: «Sense ossos! Tranquil: torna-hi amb 10 nombres nous. Torna-hi»
  ```
  </details>
- **[prod · B]** B-20261215-02 sigue fallando  `firma d8e05201e5`
  <details><summary>detalle</summary>

  ```
  ca/ca-apostrof: tras fallar, salir y volver, la palabra sí cuenta como perfecta; en/numbers: tras fallar, salir y volver, la palabra sí cuenta como perfecta
  ```
  </details>
- **[prod · B]** B-20261219-01 sigue fallando  `firma 83656cc1eb`
  <details><summary>detalle</summary>

  ```
  El contador de galletas cambia de sitio al sumar: 1280×800: de [956, 48] a [80, 583]; 1024×768: de [765, 38] a [64, 466]
  ```
  </details>

Capturas de las pantallas principales (no se suben al repo): `/tmp/atlas-qa-capturas-vzh7pzia`

## Añadido a mano
- Batería `--full` también sobre `release` (b93540a), antes de añadir las dos pruebas nuevas: 0 hallazgos; un progreso de prod se abre con `release` sin perder nada.
- Pruebas nuevas, pasadas aparte: B-20261219-02 falla en prod y `release`, pasa en `staging`; B-20261219-03 falla en las tres.
