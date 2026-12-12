---
id: D-20261208-acentuacion
titulo: ¿Lleva tilde? Sílaba tónica; agudas, llanas y esdrújulas (castellano)
idioma: es (mapa de Castellano)
origen: nota de contenido C-20261208-01-acentuacion (especialista educativo; *Superletras 3*, 2.º y 3.er trimestre)
estado: publicada
---

## Objetivo de aprendizaje
*(De la nota, sin cambios.)* Al acabar, Feli encuentra la **sílaba tónica**, clasifica una palabra como **aguda, llana o esdrújula** y pone la **tilde** cuando toca con las tres reglas generales:
- **Agudas**: llevan tilde si acaban en **vocal, n o s** (*café, ratón, compás*); si no, no (*papel, reloj, collar*).
- **Llanas**: llevan tilde si **no** acaban en vocal, n o s (*árbol, lápiz, azúcar*); si acaban así, no (*mesa, examen, lunes*).
- **Esdrújulas**: llevan tilde **siempre** (*pájaro, música*).

Sigue al nivel «¿Hiato o diptongo?» (ya en `main`): allí aprendió a separar sílabas.

## Contenido
Copiado tal cual de [C-20261208-01-acentuacion](../curriculo/contenido/C-20261208-01-acentuacion.md). Si algo tiene que cambiar, se cambia primero en la nota.

Todas las palabras tienen solo sílabas simples, sin diptongos ni hiatos. Se ven siempre en minúscula.

**Etapa 1 · La sílaba tónica** (elegir la sílaba que suena más fuerte, con la palabra ya separada: `pe · rro`)
mesa · perro · zapato · ventana · pelota · papel · collar · tambor · café · ratón · árbol · lápiz · pájaro · música
(En esta etapa las que llevan tilde se ven **con** su tilde: así Feli ve que la tilde marca la sílaba fuerte.)

**Etapa 2 · ¿Aguda, llana o esdrújula?** (elegir entre tres botones)
- Agudas: café · sofá · ratón · balón · papel · reloj · collar · tambor
- Llanas: mesa · perro · zapato · pelota · árbol · lápiz · fácil
- Esdrújulas: pájaro · música · sábado · plátano · médico · número

**Etapa 3 · Agudas: ¿lleva tilde?** (escribir la palabra; primero con la sílaba tónica subrayada, después sin ayuda)
- Con tilde: café · sofá · mamá · bebé · menú · ratón · jabón · balón · limón · cajón · sartén · algodón · compás
- Sin tilde: papel · reloj · collar · tambor · color · pared · nariz · feliz · verdad · señor

**Etapa 4 · Esdrújulas: siempre tilde** (escribir)
pájaro · música · sábado · plátano · médico · número · lámpara · teléfono · brújula · cámara · sílaba · pirámide · rápido · fantástico

**Etapa 5 · Llanas: ¿lleva tilde?** (escribir; mezcla para que no ponga tilde a todo)
- Con tilde: árbol · lápiz · fácil · difícil · azúcar · césped · móvil · ángel · túnel · débil
- Sin tilde: mesa · casa · perro · libro · zapato · ventana · pelota · examen · lunes · martes

**Final · Frases** (la palabra entre paréntesis, sin tilde; Feli la escribe bien: con tilde si la lleva)
1. Atlas duerme en el (sofa) ___. → sofá
2. El (sabado) ___ vamos al parque. → sábado
3. Feli toma un (platano) ___ de merienda. → plátano
4. Atlas persigue el (balon) ___. → balón
5. El (arbol) ___ del patio es muy alto. → árbol
6. Mi (lapiz) ___ tiene la punta rota. → lápiz
7. El (medico) ___ escucha el corazón de Atlas. → médico
8. Me gusta la (musica) ___ de la radio. → música
9. Atlas tiene un (collar) ___ rojo. → collar (sin tilde: aguda que acaba en r)
10. La (pelota) ___ de Atlas es azul. → pelota (sin tilde: llana que acaba en vocal)

Las frases 9 y 10 están a propósito: comprueban que no pone tilde a todo.

### Lo que NO se enseña (de la nota)
Tilde en diptongos e hiatos (*camión*, *día*); monosílabos y tilde diacrítica (*tú/tu*, *él/el*, *sí/si*); sobresdrújulas (*dígamelo*); mayúsculas con tilde.

## Mecánica y progresión
### Dónde vive
En el **mapa de Castellano**, como un nivel más (`lang: 'es'` en `js/levels.js`), **detrás de «¿Hiato o diptongo?»**. Tarjeta «¿Lleva tilde?», subtítulo `ra-tón · pá-ja-ro · ár-bol`. Estrella, galletas y gorros de etapa, los de Castellano.

### Lo que reutiliza
- Motor de niveles por tema de `js/levels.js` (el del Hiato y Comparatives): etapas → 3 lecciones → Repaso → final de 10 con 5 huesos compartidos; huesos por palabra según la longitud; patitas.
- **Elegir** (`kind: 'choice'`) para las etapas 1 y 2, como el Hiato.
- **Escribir con una casilla por letra** y «Check» para las etapas 3, 4 y 5. El teclado de castellano ya tiene *á é í ó ú*.
- Final de frases con la palabra entre paréntesis debajo (como la final de Prefixes y de Comparatives).
- «Vuelven 2 palabras de antes» desde la etapa 4 (como en Francés y Prefixes).

### Lo nuevo para desarrollo (pequeño)
1. **Botones de sílaba** (etapa 1): la palabra se ve partida y cada sílaba es un botón, **en su orden** (`me` `sa`), no barajadas. Es un `choice` con las sílabas como opciones y sin barajar.
2. **Sílaba tónica subrayada** (lección 1 de las etapas 3, 4 y 5): en la palabra de arriba la sílaba fuerte va subrayada y en negrita (`ra-<u>ton</u>`). Arriba se ve la palabra **sin tilde**; Feli la escribe entera en las casillas.
3. **Las casillas no delatan la tilde**: ninguna casilla se marca distinta por llevar tilde, y al fallar se ponen en rojo las letras mal como siempre (la *o* sin tilde de *raton* sale en rojo).
4. **Datos por palabra** para las pistas: sílabas, cuál es la tónica y tipo (aguda/llana/esdrújula). Con eso se elige la pista de la tabla.

### Etapas y lecciones (máximo 8 palabras por lección)
| etapa | lección 1 | lección 2 | lección 3 |
|---|---|---|---|
| 1 · La sílaba tónica | **Toca la fuerte**: las 8 sin tilde (mesa … tambor) | **Toca la fuerte**: las 6 con tilde + 2 sin tilde | **Toca la fuerte**: 8 al azar de las 14 |
| 2 · ¿Aguda, llana o esdrújula? | **Con pista**: palabra separada y la sílaba fuerte en color; 3 botones | **Separada**: palabra separada, sin color | **Entera**: palabra sin separar |
| 3 · Agudas | **Con ayuda**: sílaba fuerte subrayada; 4 con tilde + 4 sin | **Sin ayuda**: 4 con + 4 sin | **Sin ayuda**: 4 con + 4 sin, otras palabras |
| 4 · Esdrújulas | **Con ayuda**: subrayada | **Sin ayuda** | **Sin ayuda** + 2 agudas de la etapa 3 (6 + 2) |
| 5 · Llanas | **Con ayuda**: subrayada; 4 con + 4 sin | **Sin ayuda**: 4 con + 4 sin | **Sin ayuda** + 1 aguda y 1 esdrújula de antes (6 + 2) |

- En las etapas 3 y 5 cada lección lleva **mitad con tilde y mitad sin** (la nota: «mezcla para que no ponga tilde a todo»).
- Botones de la etapa 2: siempre los tres, en el mismo orden: **Aguda · Llana · Esdrújula**.
- Nombres en el mapa: etapas «Sílaba fuerte», «¿Qué tipo es?», «Agudas», «Esdrújulas», «Llanas».

### Etapa final
Las 10 frases de la nota, en orden al azar, con 5 huesos compartidos. La frase se ve con el hueco y debajo la palabra sin tilde entre paréntesis; Feli escribe la palabra en casillas.

### Pistas de Atlas según el error (de la nota, sin cambios; con la palabra de la pantalla)
| Error | Pista |
|---|---|
| aguda en vocal, n o s sin tilde (*raton*) | «Es aguda y acaba en n: lleva tilde. ra-TÓN → ratón.» (con la letra final y la palabra de la pantalla) |
| aguda que no acaba en vocal, n o s con tilde (*papél*) | «Es aguda, pero acaba en l: no lleva tilde. papel.» |
| esdrújula sin tilde (*pajaro*) | «Las esdrújulas llevan tilde siempre: PÁ-ja-ro → pájaro.» |
| llana que acaba en vocal, n o s con tilde (*mésa*, *exámen*) | «Es llana y acaba en n: no lleva tilde. examen.» |
| llana que no acaba en vocal, n o s sin tilde (*arbol*) | «Es llana y acaba en l: lleva tilde. ÁR-bol → árbol.» |
| tilde en otra sílaba (*cafè*, *pajáro*) | «La tilde va en la sílaba que suena más fuerte: PÁ-ja-ro.» (*è* no existe en castellano: «En castellano la tilde siempre va así: é.») |
| en la etapa 2, elegir mal | «Mira la sílaba fuerte: si es la última, aguda; la penúltima, llana; la antepenúltima, esdrújula.» |

En la etapa 1, al elegir mal la sílaba: la pista general de elegir (Atlas `worried`, «¡Casi!») y se marca la buena. Cualquier otro error al escribir (una letra cambiada): la pista general del juego, con las letras en rojo.

## Reacciones de Atlas
Las de siempre, sin assets nuevos: acierto `happy` + «¡Muy bien, Feli!»; perfecto a la primera `celebrate`; error `worried` con la pista; último hueso `sad`; etapa y nivel terminados `celebrate` y su video.

## Premios
Los de la economía actual (`decisiones.md` §9 y [D-20261205-premios-etapa](D-20261205-premios-etapa.md)): lección 2 galletas (3 si perfecta), práctica 1, etapa +5 y el premio de etapa que toque (gorro, o bolsa si no quedan), final +10 y estrella (y chistera de color si no quedan gorros). Si Feli aún no tiene las bufandas de España o Argentina, le llegan aquí como en cualquier nivel de castellano. Momentos de premio nuevos: 6 (5 etapas + final).

## Assets que necesita
Ninguno.

## Preguntas
Ninguna para Gabriel (contenido delegado en el especialista). Para el especialista:
1. **Reparto por lección** (tabla de arriba): etapa 1 primero sin tilde y luego con tilde; etapa 2 con la sílaba fuerte en color → separada → entera; etapas 3–5 subrayada → sin ayuda → sin ayuda con 2 de antes. ¿Te vale? *Si no contestas:* se programa así cuando des el OK.
2. En las etapas de escribir arriba se ve la palabra **sin tilde** y Feli la escribe **entera** (no solo la vocal). ¿Es lo que querías con «se ve la palabra sin tilde y Feli decide y escribe»? *Si no contestas:* así.

## Hilo
- 2026-12-08 designer: propuesta a partir de la nota C-20261208-01 (contenido copiado sin cambios). Mecánica: elegir sílaba → elegir tipo → escribir por reglas (agudas, esdrújulas, llanas), final de frases. Reutiliza el motor del Hiato; nuevo solo los botones de sílaba y el subrayado. Sin assets. Espera el OK educativo del especialista.
- 2026-12-09 especialista: OK educativo (por delegación de Gabriel). Comprobadas una a una las 63 palabras y las 10 frases: sílabas simples, tónica y tipo bien, tildes bien, una sola respuesta por hueco; las frases 9 y 10 sin tilde a propósito. Pistas con la regla real. Respuestas: (1) sí al reparto por lección tal cual; (2) sí: arriba la palabra sin tilde y Feli la escribe entera. Dos detalles para desarrollo, sin cambiar el contenido: en las pistas, si la palabra acaba en vocal, decir «acaba en vocal» (no «acaba en a»): la regla es vocal, n o s; y en la lección 3 de la etapa 4 (esdrújulas), de las 2 agudas que vuelven, que una lleve tilde y otra no, para que no aprenda «todo lleva tilde».
- 2026-12-09 [dev]: **en `staging`** (commit e93264e). Nivel 3 del mapa de Castellano, «¿Lleva tilde?» (`ra-tón · pá-ja-ro · ár-bol`), detrás del Hiato. Archivo nuevo `js/acentuacion.js`; el resto del juego no cambia. Las 5 etapas con el reparto de la tabla: etapa 1 la palabra partida (`ven · ta · na`) y cada sílaba un botón en su orden; etapa 2 los tres botones siempre en el orden Aguda · Llana · Esdrújula (lección 1 con la sílaba fuerte en rojo); etapas 3–5 la palabra arriba sin tilde (lección 1 con la sílaba fuerte subrayada y en negrita: `ca-fe`) y Feli la escribe entera en casillas, que no delatan la tilde. Final: las 10 frases al azar con la palabra sin tilde entre paréntesis, 5 huesos. Pistas de la tabla con la palabra de la pantalla. Los dos detalles del especialista, hechos: «acaba en vocal» (no «acaba en a») y en la lección 3 de esdrújulas vuelve una aguda con tilde y otra sin. Para probar: PRUEBA → Idioma Español → «¿Lleva tilde?» → etapa y lección → «Jugar ya»; para ver una pista, escribir *raton*, *papél*, *pajaro* o *exámen*. **Decisiones de desarrollo, a confirmar por el especialista:** (1) etapa 1, al tocar la sílaba equivocada sale la pista general de elegir («¡Esa no! Prueba otra.») y esa sílaba se apaga, pero la buena **no** se marca hasta acertar o agotar los huesos (marcarla enseguida daría la respuesta con huesos de sobra); (2) en las etapas 3 y 5, las lecciones 2 y 3 usan grupos fijos de palabras distintos («otras palabras» de la lección 3): lección 2 *café … cajón* / *papel … pared*, lección 3 *sartén, algodón, compás…* / *nariz, feliz, verdad, señor*… (la lección 1 saca de todas); en la etapa 5 hay una sola lista, así que lecciones 2 y 3 sacan de las 20 al azar; (3) los nombres de las lecciones en el mapa son los de la tabla («Toca la fuerte» ×3, «Con pista / Separada / Entera», «Con ayuda / Sin ayuda / Sin ayuda») y la explicación de cada una dice la diferencia; (4) la etapa 2 da 8 de las 21 palabras con 3 + 3 + 2 de cada tipo, para que salgan los tres.
- 2026-12-10 especialista: **`lista-para-main`**. Jugada entera en `staging` (servida en local desde `origin/staging` 122e299, Playwright): las 5 etapas × 3 lecciones y la final, 130 ítems aceptados con su respuesta correcta; 33 errores típicos escritos con el teclado de pantalla (*raton*, *papél*, *relój*, *colór*, *numero*, *martés*, *libró*, *arbol*…), cada uno con su pista correcta («Es aguda y acaba en n: lleva tilde. ra-TÓN → ratón.», «Es aguda, pero acaba en j: no lleva tilde.», «Las esdrújulas llevan tilde siempre…», «acaba en vocal» como pedí). Cero errores de consola (solo las fuentes de Google bloqueadas). Las 4 decisiones de desarrollo, aceptadas tal cual.
- 2026-12-12 desarrollo (ronda del sábado 08:40): **publicada en `main`** (cherry-pick de e93264e, en la subida 1 de 5 del ciclo, con las otras fichas del sábado). Probada antes de subir con Playwright sobre la versión de `main`: una lección entera, la pantalla de niveles de cada idioma, el progreso de un jugador de la versión anterior intacto y recarga; cero errores de consola.
