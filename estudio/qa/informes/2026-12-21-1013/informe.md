# Informe de QA · 2026-12-21-1013

| entorno | commit | estáticas+contenido | partidas jugadas | niveles |
|---|---|---|---|---|
| staging | `61bc732` | 15104 ejercicios generados | 234 | 38 |
| prod | `eeb684f` | 12564 ejercicios generados | 195 | 31 |

Modo: **muestra** · semilla 44436 · 859 s

## Alta (1)

- **[prod · B]** B-20261219-03 sigue fallando  `firma 4037c3019a`
  <details><summary>detalle</summary>

  ```
  ca/nombres100 «vint-i-quatre» «Check» llega a 938 px y el globo empieza en 926; ca/nombres100 «cinquanta-quatre» «Check» llega a 949 px y el globo empieza en 926
  ```
  </details>
## Media (5)

- **[staging · C]** en/fractions · etapa 2 lección 1 › paso: tipo de ejercicio desconocido: frac  `firma 9b331bef77`
  <details><summary>detalle</summary>

  ```
  {"kind":"frac","numeric":true,"id":"fc-3-4","top":"3","bot":"4","answer":"3/4","answerText":"3/4","tips":"frac","bones":3,"gaps":["bot"],"hint":"Almost! Try again.","fr":{"k":"frac","n":3,"d":4,"ctx":"blue"},"fbar":{"d":4,"n":3},"chip":"Count the parts","prompt":"<div class=\"tsent\">How many equal 
  ```
  </details>
- **[staging · C]** en/fractions · etapa 2 lección 2: tipo de ejercicio desconocido: frac  `firma 7dc1411885`
  <details><summary>detalle</summary>

  ```
  {"kind":"frac","numeric":true,"id":"fb-5-6","top":"5","bot":"6","answer":"5/6","answerText":"5/6","tips":"frac","bones":3,"gaps":["bot","top"],"hint":"Almost! Try again.","fr":{"k":"frac","n":5,"d":6,"ctx":"blue"},"fbar":{"d":6,"n":5},"prompt":"<div class=\"tsent\">What fraction is blue?</div>","exp
  ```
  </details>
- **[staging · C]** en/fractions · etapa 3 lección 1: tipo de ejercicio desconocido: frac  `firma efc5195491`
  <details><summary>detalle</summary>

  ```
  {"kind":"frac","numeric":true,"id":"fh-1-8","top":"7","bot":"8","answer":"7/8","answerText":"7/8","tips":"frac","bones":3,"gaps":["top"],"hint":"Almost! Try again.","fixed":{"bot":"8"},"fr":{"k":"frac","n":7,"d":8,"ctx":"white"},"fbar":{"d":8,"n":1},"prompt":"<div class=\"tsent\"><span class=\"vf sm
  ```
  </details>
- **[staging · C]** en/fractions · etapa 3 lección 2: tipo de ejercicio desconocido: frac  `firma 759e5058d6`
  <details><summary>detalle</summary>

  ```
  {"kind":"frac","numeric":true,"id":"fh-2-5","top":"3","bot":"5","answer":"3/5","answerText":"3/5","tips":"frac","bones":3,"gaps":["bot","top"],"hint":"Almost! Try again.","fr":{"k":"frac","n":3,"d":5,"ctx":"white"},"fbar":{"d":5,"n":2},"prompt":"<div class=\"tsent\"><span class=\"vf sm\"><span>2</sp
  ```
  </details>
- **[staging · C]** en/fractions · final: tipo de ejercicio desconocido: frac  `firma df7b6ab33c`
  <details><summary>detalle</summary>

  ```
  {"kind":"frac","numeric":true,"id":"fp-ribbon","top":"7","bot":"10","answer":"7/10","answerText":"7/10","tips":"frac","bones":3,"gaps":["bot","top"],"hint":"Almost! Try again.","long":true,"read":true,"readSay":"Read it twice. What does the question ask?","fr":{"k":"frac","n":7,"d":10,"prob":"ribbon
  ```
  </details>

Capturas de las pantallas principales (no se suben al repo): `/tmp/atlas-qa-capturas-nc_d_2u7`

## Triaje (QA, a mano)
- **B-20261219-03 en prod** (`4037c3019a`): ya conocido, `baja`, verificado en `staging`; sale el 9 de enero. La batería marca todas las pruebas de bug como «alta»; la severidad es la del bug.
- **Los 5 «tipo de ejercicio desconocido: frac»** (staging): fallo **del test**, no de la app. La batería no conocía el ejercicio de dos huecos de «Fractions». Arreglado en `run_qa.py`: `frac` en `KINDS` con su validación (arriba/abajo, huecos puestos, cuentas *n/d of T*) y en la lista del reto; errores típicos con dos huecos.
- **Repetida staging con la batería al día** (misma ronda): 0 hallazgos de la app; solo sale la prueba nueva de [B-20261221-01](../../bugs/B-20261221-01-fractions-cero-delante.md), abierto en esta ronda (`baja`), como debe.
- **Exploratoria de «Fractions»** (D-20261220-fractions, nueva en `staging`): detalle en el Hilo de la ficha. Un bug `baja`: B-20261221-01.
