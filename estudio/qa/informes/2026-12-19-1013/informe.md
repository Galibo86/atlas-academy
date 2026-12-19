# Informe de QA · 2026-12-19-1013

| entorno | commit | estáticas+contenido | partidas jugadas | niveles |
|---|---|---|---|---|
| staging | `aa0828e` | 12140 ejercicios generados | 424 | 30 |
| prod | `85929db` | 9324 ejercicios generados | 340 | 22 |

Modo: **completo** · semilla 71638 · 843 s

## Alta (2)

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

Capturas de las pantallas principales (no se suben al repo): `/tmp/atlas-qa-capturas-0qer1ojy`
