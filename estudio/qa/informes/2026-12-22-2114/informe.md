# Informe de QA · 2026-12-22-2114

| entorno | commit | estáticas+contenido | partidas jugadas | niveles |
|---|---|---|---|---|
| staging | `5aaa261` | 16304 ejercicios generados | 253 | 41 |
| prod | `eeb684f` | 12564 ejercicios generados | 195 | 31 |

Modo: **muestra** · semilla 70444 · 920 s

## Alta (1)

- **[prod · B]** B-20261219-03 sigue fallando  `firma 4037c3019a`
  <details><summary>detalle</summary>

  ```
  ca/nombres100 «cinquanta-dos» «Check» llega a 938 px y el globo empieza en 926; ca/nombres100 «cinquanta-quatre» «Check» llega a 949 px y el globo empieza en 926
  ```
  </details>

Capturas de las pantallas principales (no se suben al repo): `/tmp/atlas-qa-capturas-khbn8fu8`

## Triaje
- B-20261219-03 en prod: ya conocido (`baja`, verificado en staging, sale el 9 de enero). No es nuevo: sin bug nuevo.

## Despliegues
- Prod: Netlify, deploy `6b270e1702b02e5ab72a2cbb` `ready`, `commit_ref` eeb684f = último de `origin/main`. ✅
- Staging (5aaa261, subido a las 14:24): sin comprobar. WebFetch sin permiso en la ronda desatendida (igual que esta mañana); Netlify no da el deploy de la rama sin su id.

## Pruebas a mano: «Coger, cojo: -ger, -gir» (D-20261221-ger-gir, staging 5aaa261, lo único nuevo desde la ronda de las 10:13)
- **Errores típicos en la batería** (`pruebas/errores-tipicos.json`, `es/gergir`, 30 casos): filas 1–4, 4 bis (*eligir, corrigir*), 4 ter (*coge, tejo, recojo* donde va el infinitivo), 4 quater (*cogiste, cogías, eligió, escogimos, tejimos, rugieron*: sin hueso), decisiones 3 y 4 de desarrollo (*cojiste* → «… Cogiste.», *elegió* → «Elegir cambia la e por i»), y la general (*coger* por *cojo*). Tecleados en el juego: **30 de 30** con su hueso y su pista, y la buena se acepta después.
- **Capturas** (1280×800 y 1024×768, sin las fuentes reales): etapa 1 con chuleta arriba a la derecha (solo fila *g*), etapa 2 «Otra vez» sin chuleta, etapa 3 «Elige» (`esco＿emos`, botones g · j, chuleta debajo con filas g y j) y «Escribe» con «Escribe el verbo como se dice ahora.», etapa 4 «Elige» con las tres filas, final («La crema sirve para ___ la piel del sol. (protejo)», sin la línea «como se dice ahora»). Botón malo en «Elige» (*g* en *te＿e*): pista de la excepción y un hueso menos. Nada cortado ni encima de otra cosa, ningún desborde, cero errores de consola.
- **Orden** en 500 tandas: *coges / cojo* y *elige / elijo* nunca seguidas en la etapa 3 «Escribe»; *ruge* nunca detrás de *cruje* en la etapa 4 «Escribe»; *coges / cojo* nunca seguidas en la final; 8, 8 y 10 ejercicios. ✅
- **Sin bugs.**
