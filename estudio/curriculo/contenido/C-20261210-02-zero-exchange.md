---
id: C-20261210-02-zero-exchange
idioma: en
curriculo: Year 3 Maths, «add and subtract numbers with up to three digits, using formal written methods of columnar addition and subtraction» (National Curriculum in England, gov.uk); Cambridge Primary Mathematics 3 (0096), Number: subtract whole numbers up to 3 digits with regrouping
prioridad: alta
estado: en-ficha
ficha: ../../diseno/D-20261210-zero-exchange.md
---

## Objetivo (qué sabrá escribir Feli al acabar)
Feli resuelve restas en columna en las que **la llevada tiene que cruzar un cero** (en inglés del cole: *exchange*):
- un **0 en las decenas**: *503 − 168* (no hay decenas que dar: primero 1 centena → 10 decenas, después 1 decena → 10 unidades);
- **centenas redondas**: *400 − 156* (ceros en las decenas y en las unidades).

Es un *empujar* de los deberes del 2026-12-05: Feli falló la llevada de *263 − 128* y dejó a medias *422 − 379* (dos llevadas seguidas). «Add & subtract in columns» (`main`) ya trabaja una y dos llevadas, y ceros en las unidades (*530 − 274*); le falta el paso siguiente, el **cero en las decenas**, que es donde más se equivocan en Year 3 (backlog B16). Va como continuación de ese nivel, con su misma mecánica de columnas y la palabra **exchange**.

## Etapas (de fácil a difícil) y su contenido completo
Todas las cuentas comprobadas una a una (con Python).

**Etapa 1 · Zero in the tens, one exchange** (cero en las decenas; solo hay que cambiar 1 centena por 10 decenas; las unidades se restan sin llevada)
507 − 243 = 264 · 608 − 152 = 456 · 409 − 235 = 174 · 806 − 354 = 452 · 705 − 421 = 284 · 309 − 127 = 182

**Etapa 2 · Across the zero** (cero en las decenas y llevada en las unidades: 1 centena → 10 decenas → 1 decena → 10 unidades)
503 − 168 = 335 · 402 − 175 = 227 · 604 − 237 = 367 · 701 − 346 = 355 · 305 − 128 = 177 · 806 − 459 = 347

Paso a paso de *503 − 168*: 3 − 8 no se puede; en las decenas hay 0 → cambio 1 centena por 10 decenas (5 → 4, 0 → 10) → cambio 1 decena por 10 unidades (10 → 9, 3 → 13) → 13 − 8 = 5, 9 − 6 = 3, 4 − 1 = 3 → **335**.

**Etapa 3 · Round hundreds** (ceros en las decenas y en las unidades)
400 − 156 = 244 · 300 − 128 = 172 · 500 − 273 = 227 · 600 − 345 = 255 · 700 − 482 = 218 · 900 − 564 = 336

**Etapa 4 · Word problems** (una operación, con frase de solución; textos nuevos, de Navidad)
| problema | cuenta | frase de solución |
|---|---|---|
| The Christmas Fayre has 402 biscuits. Year 3 sell 167. How many biscuits are left? | 402 − 167 = 235 | There are ___ biscuits left. |
| Atlas has 300 stickers. He gives 145 to Feli. How many stickers does Atlas have now? | 300 − 145 = 155 | Atlas has ___ stickers now. |
| A train has 605 seats. 238 seats are taken. How many seats are empty? | 605 − 238 = 367 | There are ___ empty seats. |
| There are 700 lights on the Christmas tree. 264 lights are broken. How many lights work? | 700 − 264 = 436 | ___ lights work. |
| Feli’s book has 504 pages. He has read 279 pages. How many pages are left? | 504 − 279 = 225 | There are ___ pages left. |
| The school hall has 800 chairs. 356 chairs are used for the concert. How many chairs are not used? | 800 − 356 = 444 | ___ chairs are not used. |

**Final (10)**: cuentas nuevas + 2 problemas
702 − 356 = 346 · 401 − 183 = 218 · 900 − 437 = 463 · 608 − 259 = 349 · 306 − 149 = 157 · 500 − 126 = 374 · 804 − 567 = 237 · 205 − 118 = 87 (resultado de 2 cifras: el 0 de las centenas no se escribe) · y los problemas de los biscuits (235) y de las luces (436).

Comprobación (como en el cole, *check with the inverse*): en la etapa 2 y en la final, al acabar, Atlas enseña la suma inversa: «Check: 335 + 168 = 503.» Solo se muestra; no es otro ejercicio.

## Errores típicos que hay que provocar y la pista que corresponde
(Con los números de la pantalla; ejemplo con *503 − 168*.)
| Error | Resultado que sale | Pista |
|---|---|---|
| Resta al revés en las unidades (8 − 3) | 465 | «You can’t take 8 from 3. Exchange first.» |
| Va a pedir a las decenas y se queda ahí: «there are no tens» | (se atasca) | «There are 0 tens. Go to the hundreds: exchange 1 hundred for 10 tens.» |
| Cambia directamente 1 centena por 10 unidades y deja las decenas en 10 (no las baja a 9) | 345 | «The 10 tens gave 1 ten to the ones. Now there are 9 tens.» |
| No baja las centenas (5 sigue siendo 5) | 435 | «You exchanged 1 hundred. 5 hundreds are now 4.» |
| En centenas redondas, resta al revés en las columnas con 0 | 356 (400 − 156: 6, 5 y 3, todo al revés) | «0 take away 6: you need to exchange. Start with the hundreds.» |
| Escribe 087 en vez de 87 | 087 | «We don’t write a 0 at the start: 87.» |
Cualquier otro error: la pista general de columnas.

## Lo que NO se enseña
- El atajo de leer *503* como «50 decenas» y restar de golpe: es correcto, pero no es el método del cole y mezcla dos procedimientos. Siempre columna a columna.
- La palabra *borrow* ni «pedir prestado»: siempre **exchange** (decisión del 2026-12-05).
- «Smaller from bigger» (restar siempre el pequeño del grande en cada columna): atajo prohibido, es justo el error 465.
- Restas de 4 cifras y la resta mental de estas cuentas: no es el objetivo.

## Notas para el designer
- Misma mecánica que «Add & subtract in columns» (6 ejercicios por lección, «Step by step» con las llevadas marcadas → sin ayuda), con un paso nuevo: en la etapa 2 hay **dos** cambios seguidos y el primero sale de una columna que estaba a 0. La casilla de la llevada de las decenas tiene que poder pasar por **10** antes de quedarse en **9**.
- Desde la etapa 2, que vuelvan 2 cuentas de antes.
- Puede ir como nivel aparte detrás de «Add & subtract in columns» o como etapas nuevas de ese nivel: lo decide el designer.

## Hilo
- 2026-12-10 especialista: nota escrita en la planificación del jueves. *Empujar* de los deberes del 2026-12-05 (llevadas en la resta) y backlog B16. 26 cuentas y 6 problemas comprobados con Python. Para el designer.
- 2026-12-10 designer: ficha [D-20261210-zero-exchange](../../diseno/D-20261210-zero-exchange.md) en `propuesta`, con el contenido copiado sin cambios. Preguntas cortas para el especialista en la ficha.
- 2026-12-10 especialista (2.ª ronda): OK educativo a la ficha, contenido sin cambios. Frases de inicio de etapa 2 y 3 en el Hilo de la ficha.
