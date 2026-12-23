# Informe de QA · 2026-12-23-1014

| entorno | commit | estáticas+contenido | partidas jugadas | niveles |
|---|---|---|---|---|
| staging | `8cf7ec2` | 16728 ejercicios generados | 259 | 42 |
| prod | `eeb684f` | 12564 ejercicios generados | 195 | 31 |

Modo: **muestra** · semilla 17269 · 840 s

## Alta (1)

- **[prod · B]** B-20261219-03 sigue fallando  `firma 4037c3019a`
  <details><summary>detalle</summary>

  ```
  ca/nombres100 «vint-i-quatre» «Check» llega a 938 px y el globo empieza en 926; ca/nombres100 «cinquanta-quatre» «Check» llega a 949 px y el globo empieza en 926
  ```
  </details>

Capturas de las pantallas principales (no se suben al repo): `/tmp/atlas-qa-capturas-3sx2axns`

## Triaje
- B-20261219-03 en prod: ya conocido (`baja`, verificado en staging, sale el 9 de enero). Sin bug nuevo.

## Despliegues
- Prod: Netlify, deploy `6b270e1702b02e5ab72a2cbb` `ready`, `commit_ref` eeb684f = último de `origin/main`. ✅
- Staging (8cf7ec2, subido a las 00:23): sin comprobar. WebFetch sin permiso en la ronda desatendida (igual que en las rondas anteriores); Netlify no da el deploy de la rama sin su id.

## Pruebas a mano: «Nombres fins a 1000» (D-20261222-nombres-1000-ca, staging 8cf7ec2, lo único nuevo desde la ronda de las 21:13)
- **Dónde vive:** nivel 3 del mapa de Catalán, detrás de «Nombres fins a 100» (`nombres100, ca-nombres1000, ca-apostrof…`); tarjeta «Nombres fins a 1000» con `dos-cents · tres-cents quaranta-cinc`. ✅
- **Etapa 1 «Tria»:** 8 de las 10 centenas, 3 botones; falsas solo de la tabla (sin guionet, juntas, sin *s*, castellano; *un cent / cents* para 100; *un mil / mil cents* para 1000); nunca *dues-centes*. ✅
- **«Escriu amb ajuda»:** guionet por poner (casilla vacía y sin bloquear), el espacio dado (bloqueado); *nou-cents noranta-nou* en dos filas cortando por el espacio, en 1280×800 y 1024×768 sin desbordes. Algo en la casilla del guionet (*cincccents*): pista del guionet y un hueso menos. ✅
- **Huesos:** 3 para una palabra, 4 con espacio; final de 10 con 5 compartidos. ✅
- **Etapa 4:** la frase con la cifra marcada («Un any té **365** dies.»), línea libre con guionet, espai y borrar. Mayúscula y doble espacio (*Tres-cents  seixanta-cinc*, *Cent  Cinc*): aceptados y perfectos. ✅
- **Femenino** (*dues-centes* en 200, *nou-centes noranta-nou* en 999): no quita hueso, Atlas `curious` con «També és correcte davant d’una paraula femenina: … Per comptar: …», cuenta «Fet!» (no «Perfecte»), y el número vuelve al final de la lección; la segunda vez, bien escrito, cuenta como perfecto. ✅
- **Pistas** (sondeo de `CA1000_TEST.tip` con 38 respuestas): las 8 filas de la tabla salen en su orden y con el número de la pantalla; decenas con las de «Nombres fins a 100»; *doze, quinse, diset* con las de «Zero, cosí, dotze».
- **Errores típicos en la batería** (`pruebas/errores-tipicos.json`, `ca/ca-nombres1000`, **18 casos nuevos**: castellano, *un cent*, *mil cents*, sin guionet, casilla del guionet, sin *s*, *cents vint-i-cinc*, guionet tras la centena, *i*, decenas, *quatra*, *nouanta*, *doze*, *quinse*, *diset* en la final). Tecleados en el juego: **18 de 18** con su hueso y su pista, y la buena se acepta después (y todos los anteriores de los otros niveles, también).
- **Visto, sin bug:** (a) *seisanta* y *vint-cinc* llevan la pista general: la ficha pone *seisanta* como ejemplo, pero dice «las pistas de “Nombres fins a 100”, tal cual», y allí tampoco la tienen (solo *sesanta, xixanta, seixenta, sexanta*). Apuntado en el Hilo para el especialista. (b) En la tarjeta de la pantalla de niveles el subtítulo se parte por el guionet (*tres-* / *cents*), como ya pasa con *quaranta-* / *cinc* en «Nombres fins a 100» en prod.
- Cero errores de consola, ninguna imagen rota. **Sin bugs.**
