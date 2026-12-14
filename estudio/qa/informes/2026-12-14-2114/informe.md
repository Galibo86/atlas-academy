# Informe de QA · 2026-12-14-2114

| entorno | commit | estáticas+contenido | partidas jugadas | niveles |
|---|---|---|---|---|
| staging | `e64b998` | 10900 ejercicios generados | 165 | 26 |
| prod | `b99cfb3` | 8920 ejercicios generados | 135 | 21 |

Modo: **muestra** · semilla 79266 · 487 s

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

Capturas de las pantallas principales (no se suben al repo): `/tmp/atlas-qa-capturas-ikckp43r`

## Triaje y pruebas a mano (QA, ronda de las 21:13)

- Los 2 hallazgos de prod son **B-20261213-01** (`baja`, ya `verificado` en staging; sale el sábado 19). Nada nuevo en la batería: staging **0 hallazgos**.
- **Publicado**: prod = deploy `6b1d1971…` `ready` con `b99cfb3` (último de `main`) ✅. Staging: no se pudo abrir con WebFetch (en una ronda sin nadie, el permiso para la URL no se contesta); queda para la siguiente.
- **Nuevo en staging desde la ronda de las 10:27** (b8fe4e1, 79665ef, e64b998), probado a mano con Playwright en 1280×800 y 1024×768:
  - D-20261203-ropa (armario con las órdenes de Gabriel): orden de filas, sin «Gafas», orejeras y mochila con candado y sin venderse, bufanda de rayas a 40, vista previa de prendas y gorros sin ganar sin tocar nada guardado ✅.
  - D-20261208-premios-italiano (gondolero 16/16): los dos sombreros en Gorros con 🔒 «Win it in Italian» y vista previa con Atlas ✅.
  - D-20261213-hora-ca («Quina hora és?», en `cambios`): **B-20261214-01** (`alta`): *de una* / *de onze* a la 1:30, 1:45 y 11:45 dan la pista del apóstrofo. Sistema de rellotge: acierto sin quitar hueso, «Fet!» (no perfecto) y vuelve una vez al final ✅.
- **B-20261214-02** (`baja`, ambos): la tecla de espacio sobresale 14–18 px por abajo en los teclados con fila de acentos (barrido de todas las lecciones de todos los niveles por tema, prod y staging).
- Pruebas nuevas en `run_qa.py`: `BUG_TESTS['B-20261214-01']` y `['B-20261214-02']`, comprobadas: fallan en staging (y la 02 en prod) y pasan sobre una copia de staging con el arreglo sugerido.
