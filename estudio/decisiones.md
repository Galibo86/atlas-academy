# Decisiones de Gabriel: Atlas Academy

> **Fuente de verdad del producto.** El game designer lo lee al empezar cada ronda, antes de diseñar o pedir nada.
> Aquí solo va lo que **Gabriel ha decidido**. Las ideas sin decidir van en `backlog.md`; las dudas, en `tablero.md`.
> Cuando Gabriel decida algo nuevo, el designer lo añade aquí con fecha (sección «Registro», al final) y lo coloca en su apartado.
> Si el código y este archivo no coinciden, manda el código de `main` para saber **qué hay**, y este archivo para saber **qué quiere Gabriel**; la diferencia se pregunta en el tablero.

Última revisión: 2026-12-10 (premio de «L’apòstrof», el primer nivel de Catalán por temas: «De siempre»).

---

## 1. Dónde está cada cosa

| Qué | Dónde |
|---|---|
| Versión de Feli (producción) | rama `main` → https://playful-licorice-fec622.netlify.app |
| Versión de prueba | rama `staging` → https://staging--playful-licorice-fec622.netlify.app (botón **PRUEBA**: elegir cualquier nivel, dar gorros; `?nino` para verla como el niño) |
| Assets del artista y este estudio | rama `assets` |
| Niveles de números (1–20, en/ca/es) | `js/content.js` (contenido, textos, parámetros) y `js/learning.js` (lecciones, pistas, dominio, guardado) |
| Niveles por tema (comparativos, hiato) | `js/levels.js` |
| Francés | `js/french.js` |
| Gorros y premios | `js/hats.js` |
| Pantallas e interacción | `js/ui.js`, `css/styles.css` |
| Imágenes de Atlas | `assets/atlas-<pose>[-<gorro>].png/.jpg`, gorros sueltos en `assets/hats/`, videos en `assets/video/` |
| Formatos y nomenclatura de assets | `assets/video/LEEME.md`, `devolver/LEEME.md` |
| Assets rechazados | `devolver/` (con motivo en `devolver/LEEME.md`) |
| Fotos de deberes de Feli | `estudio/deberes/AAAA-MM-DD/` |

## 2. Para quién y para qué

- Feli, 8 años, **Year 3 en EIS Barcelona** (confirmado por Gabriel el 2026-12-05); 3.º de primaria en el sistema español. En la app se le llama **«Feli»** («Well done, Feli!»).
- Objetivo central: **escribir bien**. Reconocer y elegir son pasos de apoyo hacia escribir.
- El contenido crece **al ritmo del cole**: cada viernes Feli trae deberes y de ahí sale el contenido nuevo.
- Libros de Feli (fuente del contenido): *Superletras* (castellano), *Superlletres* (catalán), *Cambridge Primary Mathematics Workbook Stage 3*, *Cambridge Global English Workbook 4*, *CLIC CLAC 1* (francés).
- Idiomas: inglés británico (en-GB), catalán (ca-ES), castellano (es-ES), francés (fr-FR); e italiano (it-IT), opcional y con candado hasta terminar el nivel 4 de Francés (2026-12-08).
- **Maths** va en inglés y **en el mapa de Inglés**, como un nivel más (2026-12-05). Para «llevar» (sumas y restas) se dice **exchange**: decidido por el designer por delegación de Gabriel (2026-12-05), por ser lo habitual hoy en Year 3 en los coles británicos.

## 3. Cómo se trabaja

- **Primero maqueta/diseño, luego código.** Nada se programa sin aprobación explícita.
- **Contenido educativo delegado (2026-12-05)**: «Tú haz los contenidos proactivos, yo no participo en nada, tú confirmas autónomo todo; yo, si veo algo, te lo diré sobre lo que está en prod.» El **especialista educativo** (`.claude/agents/especialista-educativo.md`) decide qué se aprende y en qué orden (`estudio/curriculo/`), da el **OK educativo** a las fichas de contenido en lugar de Gabriel y decide qué nivel de contenido pasa a `main`. Arte, gorros, ropa, galletas y economía de premios **siguen siendo de Gabriel**.
- **Preguntas a Gabriel (2026-12-05)**: cualquier pregunta que tenga que responder se le pasa **copiada entera** en el resumen, con el enlace a donde contestar (el tablero), nunca solo «mira el tablero».
- Todo cambio se prueba primero en `staging`. Pasa a `main` (Feli) cuando Gabriel lo ha visto, salvo los niveles de contenido que el especialista marca `lista-para-main`: esos los publica desarrollo sin esperar a Gabriel (2026-12-05).
- Cada elemento del backlog dice qué assets necesita, para pedirlos al artista.
- Imágenes y videos los hace el agente artista (AI-Studio, Claude Code en el ordenador de Gabriel). El designer hace el primer filtro; **el OK artístico final es siempre de Gabriel**. Lo rechazado va a `devolver/`.
- Las variantes de color de los gorros se sueltan **poco a poco**, no todas a la vez.
- **La cola es un kanban** (2026-12-05): hay prioridades, pero lo que entra se trabaja cuando haya hueco, sin esperar a que se acabe lo anterior. Cuando Gabriel delega el orden, lo fija el designer en el tablero.

## 4. Plataforma

- Web app en tableta, **en horizontal**, a pantalla completa (se instala como acceso directo desde Chrome).
- **Sin audio** por ahora.
- El progreso se guarda en la tableta (localStorage). No hay cuentas ni email.
- **Netlify plan Free (300 créditos/mes, ciclo del 4 al 3)**: cada subida a `main` cuesta 15 créditos. Producción solo los sábados por la mañana, en una subida; tope y registro en `estudio/produccion.md` (Gabriel, 2026-12-10).

## 5. Jugadores y perfiles

- Perfiles locales en la tableta compartida: la app pregunta el nombre y lo recuerda; cada jugador tiene su progreso y sus gorros.
- El perfil de **Feli** conserva su progreso de siempre, **no se puede borrar** salvo en modo admin, y tiene un **código de 4 cifras** que Gabriel (admin) puede ver y cambiar.
- Más adelante la app puede pasar a amigos de Feli, cada uno con su perfil.

## 6. Mecánicas de juego (comunes a todos los niveles)

- Un idioma cada vez. Orden original de los números: inglés → catalán → castellano.
- Mapa de niveles → etapas → lecciones. Progresión en pasos claros, de fácil a difícil.
- Se rellena la palabra y se pulsa **«Check»**.
- **Huesos** = vidas de cada palabra. Las palabras largas dan más margen (hasta 5 errores) y valen más.
- **Patitas** = progreso dentro de la etapa.
- **Una estrella por nivel**, visible solo en el mapa.
- **Etapa final**: 10 ejercicios al azar con **5 huesos compartidos** para todo el reto.
- Si se acaban los huesos: Atlas los recupera y se repite la misma pregunta.
- Los nuevos niveles **reutilizan estas mecánicas** antes de inventar otras.

## 7. Niveles que existen

| Nivel | Idioma | Estado | Notas |
|---|---|---|---|
| Números 1–20 | en, ca, es | en `main` | 4 etapas (1–5, 6–10, 11–15, 16–20). Progresión: cifra → pista con cifras → pista con palabras. Ampliar hasta 100 más adelante, por pasos claros |
| Comparatives & superlatives | en | en `main` | Elegido el 2026-11 como siguiente nivel. Palabras y frases sencillas («The forest is bigger than the ant»). 4 etapas por regla (tall→taller, nice→nicer, big→bigger, happy→happier); final con las dos formas en una frase |
| ¿Hiato o diptongo? | es | en `main` | Lo están dando en clase. 3 etapas; final: clasificar 10 palabras en dos cestas |
| Bonjour ! Salutations | fr | en `main` (aprobado 2026-11-28) | Da el bicornio con escarapela al terminarlo |
| Nombres 0–50 et couleurs | fr | en `main` | |
| Ma famille et mon école | fr | en `main` | familia, animales, escuela, ropa |
| Le temps et ma journée | fr | en `main` | días, meses, estaciones y tiempo, rutina |
| Add & subtract in columns (Maths en columna) | en (Maths, mapa de Inglés) | en `main` (2026-12-06) | Ficha D-20261205-columnas. Sumas y restas de 3 cifras en columna con *exchange* + problemas con frase de solución; pistas que describen lo que pasa (sin «‘X’ means add») |
| A letter to the zoo | en | en `main` (2026-12-06) | Ficha D-20261205-carta. Carta de Christmas Jumper Day y el pingüino Pebble: partes de la carta, leer y elegir, contestar, completar la respuesta; solo minúsculas |
| Numbers to 1000 | en | en `main` (2026-12-06) | Ficha D-20261205-numbers-1000 (nota C-20261205-01). Números en palabras hasta 1000; teclas de guion, espacio y borrar |
| Times tables: 3, 4 and 8 | en (Maths, mapa de Inglés) | en `main` (2026-12-06) | Ficha D-20261205-times-tables (nota C-20261205-02). Tablas del 3, 4 y 8, divisiones y problemas; teclado de cifras |
| Prefixes | en | en `main` (2026-12-08) | Ficha D-20261205-prefixes (nota C-20261205-03). un-, dis-, mis-, re-; publicada por desarrollo con el `lista-para-main` del especialista |
| Catalán (temas) | ca | 4 en `main` | «Nombres fins a 100» (D-20261208-nombres-100-ca) y «L’apòstrof» (D-20261210-apostrof-ca), desde el 2026-12-12; «Dies, mesos i estacions» (D-20261210-dies-mesos-ca), desde el 2026-12-19; «Quina hora és?» (D-20261213-hora-ca), desde el 2026-12-20 |
| Exchange across zero; a or an? | en | en `main` (2026-12-12) | Fichas D-20261210-zero-exchange (Maths) y D-20261210-a-an |
| ¿Lleva tilde?; Letras que suenan igual | es | en `main` (2026-12-12) | Fichas D-20261208-acentuacion y D-20261209-c-qu-z-g-gu; el segundo se llamaba «c, qu, z · g, gu, gü» hasta el 2026-12-20 |
| ha o a · -aba o -ía | es | en `main` (2026-12-20) | Ficha D-20261214-ha-a-aba |
| Joining words; Present perfect; Tricky words; Homophones; My hobbies | en | en `main` (2026-12-20) | Fichas D-20261211-because-so, D-20261211-present-perfect (su final da el rockero), D-20261213-tricky-words, D-20261214-homophones y D-20261219-hobbies-ing |
| Multiply: split it; Length and perimeter | en (Maths, mapa de Inglés) | en `main` (2026-12-20) | Fichas D-20261212-multiply-2x1 y D-20261215-length-perimeter (la última tarjeta del mapa) |
| J’aime, je n’aime pas | fr | en `main` (2026-12-12) | Ficha D-20261209-fr-j-aime; nivel 5 de Francés |
| Italiano | it | niveles 1 y 2 en `main` (2026-12-09) | Ficha D-20261208-italiano (nota C-20261208-03), publicada por desarrollo con el `lista-para-main` del especialista; reparto de premios del Italiano en `main` dando bolsas hasta que lleguen los dibujos. Gabriel (2026-12-08): se programa ya y sale **con candado**; se abre al terminar el nivel 4 de Francés. Niveles 1 «Ciao!» y 2 «Numeri 0–20 e colori». Gabriel (2026-12-09) pide además un nivel para «entender que palabras terminadas de una manera en español se escriben de una manera específica en italiano, así: association» (nota C-20261209-01 «Parole gemelle», ficha D-20261209-parole-gemelle, en `main` desde el 2026-12-12) |

## 8. Atlas, la mascota

- Atlas es el border collie de verdad de Feli, en versión dibujo. Es quien reacciona en el juego (contento, curioso, preocupado, triste, celebra, descansa, con hueso).
- Las imágenes se basan en las del Proyecto (`atlas-portada`, `atlas-curious`, `atlas-resting`, `atlas-welose`) y las genera el artista.
- **El gorro que el jugador elige acompaña a Atlas en todas partes** (poses, videos y fotos de video, ejercicios incluidos) hasta que lo cambie, siempre que exista la imagen con ese gorro; si no existe, Atlas sale sin gorro. Implementado en `main` el 2026-12-03, también en Francés. **Excepción decidida el 2026-12-03 (aún sin programar): en Francés Atlas lleva solo bicornios**, no el gorro elegido; si el jugador aún no ha ganado ninguno, va **sin gorro**.

## 9. Gorros y premios

- **Un gorro por etapa completada**, en este orden: fiesta, chef, pirata, vikingo, chistera. Cuando ya no quedan, las finales dan una chistera de color y las etapas una bolsa de galletas (2026-12-06, ver «Premios por etapa»).
- **Gorra, corona y casco de astronauta**: aparcados el 2026-12-02; el 2026-12-03 Gabriel decide **retomarlos**, con este orden de trabajo: Corona de Reyes → algo de ropa → casco de astronauta → más ropa → gorra (la corona sin colocar todavía). **El 2026-12-05 Gabriel aclara que hay una sola corona, la de Reyes: `crown` se descarta.** Siguen bloqueados en el armario hasta que estén sus imágenes y Gabriel las apruebe. Quien los tenía los recupera cuando vuelvan. **El 2026-12-06 Gabriel descarta también la gorra y el casco de astronauta** («quitemos gorro y casco de astronauta»; el artista no consiguió colocarlos como en sus ejemplos): pedidos P-20261203-02 y P-20261203-04 en `descartado`.
- **De temporada** (se dan en la fecha y se quedan para siempre): Papá Noel en diciembre (y hasta el 5 de enero); **corona de Reyes** desde el 6 de enero (prevista en el código; el 2026-12-03 Gabriel aprueba pedir el dibujo con prioridad alta).
- **Cumpleaños**: gorro de fiesta azul para Feli, el 3 de diciembre.
- **Francés**: el bicornio **solo se gana en Francés**. Bicornio con escarapela al terminar el nivel 1. Bicornios de color uno por etapa: nivel 2 → rojo, azul, amarillo, verde, naranja; nivel 3 → lila, rosa, celeste (en `staging`; el 2026-12-03 Gabriel aprueba pasarlos a `main`). De momento Francés solo da bicornios, y en Francés Atlas solo lleva bicornios (2026-12-03).
- Quiere **banderas de idioma** como premio en el armario, y premios propios para Catalán y Francés (sin diseñar aún: ver backlog).
- El armario es accesible desde la portada y desde los mapas. Al ganar un gorro sale una tarjeta «Pónselo a Atlas» (nunca encima de un ejercicio).
- **Chuches** (2026-12-03, conversación con Gabriel): dar tantos gorros los diluye, así que habrá una moneda de premios, «chuches», que se acumula y **se cambia por ropa en el armario**. Una prenda vale más o menos lo que **4 gorros de etapa**. Chuches **por lección, en cantidades pequeñas, más un extra al cerrar una etapa**. Mezcla de chuches, ropa y gorros **en todos los idiomas**. Hay que calibrar la economía para un niño de 8 años, y Feli tiene que ver **cuántas chuches tiene y cuántas le faltan** para cada prenda. **Cifras aprobadas el 2026-12-04** (ficha `D-20261203-ropa`): lección terminada **2 chuches (3 si todas perfectas)**; práctica o repaso de un nivel ya terminado **1**; etapa completada **+5**; etapa final superada (estrella) **+10**; conjunto completo 0 (solo tarjeta y ★). Precios: bufandas, gafas, orejeras y libro **40**; abrigo de Papá Noel, flotador, sombrilla, guitarra y mochila de cohete **50**. **Bolsa de bienvenida de 40 chuches**, una sola vez, para cada jugador con al menos una etapa terminada; los nuevos empiezan en 0. Los gorros por etapa no cambian.
- **Francés y chuches** (2026-12-03): gorros primero durante 2-3 etapas; luego alternar chuches y gorros, para estirar las entregas. **Concretado el 2026-12-04**: Francés da chuches igual que los demás idiomas; la escarapela sigue al terminar el nivel 1; se cuentan las etapas de Francés completadas a partir del nivel 2: las **etapas 1, 2 y 3 dan bicornio** (rojo, azul, amarillo) y desde la 4.ª **una sí y una no** (en las pares, **+10 chuches** en vez de bicornio); el orden de colores no cambia; quien ya tiene bicornios los conserva. En Francés la ropa no se ve.
- **Premios por etapa (2026-12-05, «pasa»)**: dirección aprobada para que cada etapa y cada final den algo: gorra y casco de astronauta vuelven como gorros de etapa; bufandas de países como premio por etapa de su idioma. Detalle y cifras en la ficha `D-20261205-premios-etapa`, **aprobada el 2026-12-06** (en `staging`): bufandas de países como premio del idioma (no se compran; la de Francia se ve en Francés con el bicornio; Cataluña con un Repaso completo en catalán), las demás bufandas en cualquier idioma, chisteras de color en las finales sin gorro, bolsa de galletas en las etapas sin gorro. Con gorra y casco descartados ese mismo día, los gorros de etapa siguen siendo 5.
- **Premios por etapa en `main`** (2026-12-08, «pregunta 9, ok» y «pásalo a main»): sí a las cuatro decisiones de desarrollo: la bufanda de Cataluña la da también terminar una Practica de Números en catalán; la bolsa de galletas es una línea en la pantalla de fin de etapa; las chisteras de color no salen en el armario hasta ganarlas; Playa queda en 3 piezas y Espacio solo con la mochila cohete.
- **Armario, 2026-12-14** (chat): todo lo bloqueado **en color con candado**, sin grisar, y se muestra todo lo que tiene imagen; fuera la fila «Gafas» y las gafas amarillas pasan a Playa; **conjuntos completos arriba**, los de una prenda o ninguna al final; prendas **sin todas sus imágenes, con candado y sin poder comprarse** hasta que llegue su capa; prendas y gorros de premio **se pueden probar** sobre Atlas sin haberlos ganado (con candado para ponérselos). Detalle en `D-20261203-ropa`, «Armario: conjuntos, candados y vista previa».
- **El armario en color** (2026-12-08, opción A, «pasa a prod»): la ropa que Feli no tiene y los premios por ganar se ven **en color** (con candado los premios), no en silueta gris; «Próximamente» sigue en silueta.
- **OK al arte** (2026-12-08): Corona de Reyes, abrigo de Papá Noel, las 6 bufandas (la de Argentina sin sol vale, y la catalana también) y la galleta.
- **Familia de premios del Italiano** (2026-12-08, `para-ficha`): bufanda de Italia (premio del idioma, no se vende), sombrero de gondolero (gorro del italiano, como el bicornio en Francés), camiseta de gondolero a rayas blancas y azul marino (con el sombrero, conjunto «Gondolero») y bandera italiana. Reparto y detalles: ficha `D-20261208-premios-italiano`, **aprobada el 2026-12-09** («Si el designer lo recomienda así, sí»): sombrero de gondolero en la 1.ª etapa del nivel 1, bufanda de Italia en la final del nivel 1, banderita de Italia en la pata en la 3.ª etapa del nivel 2, camiseta de gondolero en la final del nivel 2 (conjunto Gondolero) y bolsas en los demás momentos; en Italiano Atlas solo lleva el sombrero de gondolero, como en Francés con los bicornios; **no** al antifaz de Venecia ni al gelato. **Escarapela tricolor** en el sombrero de gondolero, como la del bicornio, como premio de la final de «Parole gemelle» (Gabriel, pregunta 11, 2026-12-12; pedido P-20261212-01). Un premio del Italiano que llega tarde se da en el siguiente momento de premio del Italiano (OK de Gabriel, 2026-12-12). **La banderita de Italia es un objeto aparte: Atlas no la lleva**, solo hay dibujo suelto (Gabriel al artista, 2026-12-12; cambia la «banderita en la pata» de la ficha). **El sombrero de gondolero sale también en la sección de gorros del armario**, como los demás (Gabriel, chat, 2026-12-13).
- **Catalán, «L’apòstrof»** (2026-12-10, pregunta 13: «De siempre»): el primer nivel de Catalán por temas va con la economía de siempre, sin premio propio.
- **Ropa nueva** (2026-12-12 17:41, Gabriel: sí a la propuesta de desarrollo): gafas blancas, amarillas, de leer y de estrella en la tienda (40); ropa de rockero en la tienda (50), cierra el conjunto Estrella del rock; **uniforme napoleónico = premio de la final del nivel 4 de Francés, no se vende**, con el conjunto nuevo «Soldado de Napoleón» (bicornio + uniforme + bufanda de Francia). Detalle en `D-20261203-ropa`, «Ropa nueva».
- **Rockero: dónde se gana** (2026-12-13 20:40, Gabriel, chat): lo deciden designer y desarrollo, sin OK del especialista (es un premio, no contenido). Decidido por los dos: **final de «Present perfect»** (11.º nivel de Inglés), además de lo que toque; si ya tiene esa estrella, el siguiente momento de premio de Inglés. Detalle en `D-20261203-ropa`, «Rockero: dónde se gana».
- **Escarapelas de países** como premio (2026-12-03); a Gabriel le gustan las **familias de premios por idioma** (sin diseñar: backlog B5/B6).
- **Ropa de Atlas** (ficha `D-20261203-ropa`, **aprobada el 2026-12-04**; siguiente paso: desarrollo en `staging`): la ropa se suelta **por fases: primero solo en el armario, después con fotos** (2026-12-03). El 2026-12-04 Gabriel decide: **ranuras** (gorro + gafas + bufanda + cuerpo a la vez); **videos sin ropa por ahora** (videos con ropa más adelante, backlog B14); aprobados los **6 sets** (Navidad, Playa, Estrella del rock, Biblioteca, Invierno, Espacio) y las **4 prendas nuevas** (guitarra, libro, orejeras, mochila de cohete); **el set de Navidad va primero**, para estas fiestas (antes que las gafas); el «patito de playa» es un **flotador de patito en la cintura**. La ropa se diseña junto con todos los premios existentes y **«no mata la economía del juego»**. **Bufanda navideña aprobada** por Gabriel el 2026-12-05 («queda linda»; las puntas por los hombros le valen).

## 10. Assets: reglas fijas

- Estilo: el de los gorros aprobados (fiesta, pirata, Papá Noel, vikingo): **colores vivos y saturados**, **contorno negro continuo y limpio**.
- Colores de gorro: red, orange, yellow, green, lightblue, blue, purple, pink.
- Nomenclatura: `atlas-<pose>[-<gorro>[-<color>]].png`, `assets/hats/<gorro>[-<color>].png`, `assets/video/atlas-<pose>[-<gorro>].mp4`.
- Atlas sentado con gorro: lienzo 405×800 transparente, Atlas en x=20, y=160. Resto de poses: mismo tamaño que las demás variantes de esa pose.
- Videos: MP4 H.264, 24 fps, fondo blanco puro, 160 px más altos si llevan gorro; en video el gorro va al 85 % del tamaño de las fotos.
- El gorro nunca por debajo de las cejas; se inclina con la cabeza.

---

## Registro de decisiones
Una línea por decisión nueva: `- AAAA-MM-DD: decisión (dónde se aplica)`.

- 2026-11-25: aprobadas las maquetas de la fase 1; se empieza a programar.
- 2026-11-28: Francés aprobado y en `main`.
- 2026-12-02: rama `assets` para el artista; carpeta `devolver/` para lo rechazado; gorra, corona y casco aparcados.
- 2026-12-03: gorro de cumpleaños azul para Feli; el gorro elegido acompaña a Atlas en todas las poses y videos, también en Francés; agente game designer y estudio creados.
- 2026-12-03: en Francés Atlas lleva solo bicornios, no el gorro elegido (§8, §9; pendiente de programar).
- 2026-12-03: se pide al artista la Corona de Reyes con prioridad alta (§9; pedido P-20261203-01).
- 2026-12-03: se retoman gorra, corona y casco de astronauta (§9; pedidos P-20261203-02/03/04).
- 2026-12-03: en Francés, sin bicornio ganado Atlas va sin gorro (§8).
- 2026-12-03: los bicornios de color de los niveles 2 y 3 de Francés pasan a `main` (§9).
- 2026-12-03: orden de assets: Reyes → algo de ropa → astronauta → más ropa → gorra (§9).
- 2026-12-03: Gabriel quiere ropa y accesorios para Atlas: bufanda navideña, bufanda de rayas, bufandas de un color, gafas de sol, de leer y con estrellas, abrigo de Papá Noel, patito de playa, sombrilla; el designer propone sets temáticos (ficha D-20261203-ropa, en propuesta).
- 2026-12-03 (conversación con Gabriel, apuntado el 2026-12-04): moneda de premios «chuches» que se cambia por ropa en el armario; prenda ≈ 4 gorros de etapa; chuches por lección (pocas) + extra al cerrar etapa; mezcla de chuches, ropa y gorros en todos los idiomas; Feli ve cuántas tiene y cuántas le faltan; ropa por fases (primero armario, después fotos); en Francés gorros las primeras 2-3 etapas y luego alternar chuches y gorros; escarapelas de países como premio y familias de premios por idioma; primero maquetas, luego desarrollo (§9).
- 2026-12-04: ropa por ranuras; videos sin ropa por ahora (B14); aprobados los 6 sets y las 4 prendas nuevas; el set de Navidad va primero; patito = flotador en la cintura (§9, ficha D-20261203-ropa).
- 2026-12-04: «no mata la economía del juego»: cómo se gana la ropa se evalúa junto con todos los premios (§9).
- 2026-12-04: ropa por fases: fase 1 = dibujo suelto + Atlas sentado con la prenda (ya se compra y se ve en el armario); fase 2 = las otras 11 poses (§9).
- 2026-12-04: en Francés los únicos gorros son bicornios, pero también se ganan chuches (§9).
- 2026-12-04: ficha `D-20261203-ropa` aprobada tal cual (opción A, «sí»): lección 2 chuches (3 si perfecta), práctica 1, etapa +5, estrella +10; prendas a 40 y 50; bolsa de bienvenida de 40; Francés con bicornio en las 3 primeras etapas y luego uno sí, uno no (+10 chuches en las otras); en Francés la ropa no se ve. «Que corran»: pedidos y desarrollo en marcha (§9; pedidos P-20261204-01/02 en `pendiente`).
- 2026-12-04: la moneda de premios se llama **galletas** (en-GB biscuits, ca galetes, fr biscuits), antes «chuches»; dibujo: galleta redonda con huella de chocolate (boceto A2) (§9).
- 2026-12-05: aprobadas las fichas D-20261205-columnas (Maths en columna, **en el mapa de Inglés**, Bonus de número en palabras por lección) y D-20261205-carta (carta de los pingüinos, solo palabras en minúscula). El orden entre las dos y la palabra para «llevar» (exchange / carry / borrow) los decide el designer.
- 2026-12-05: **la cola funciona como un kanban**: hay prioridades, pero lo que entra se puede trabajar cuando haya hueco, sin esperar a que se acabe lo anterior. Sobre la corona (`crown`), Gabriel: «ya la armé, la voy a dejar».
- 2026-12-05: teclado de pantalla **QWERTY español** (Ñ junto a la L en castellano; acentos en su fila).
- 2026-12-05: palabra para «llevar» en Maths: **exchange**, en sumas y restas; **decidido por el designer por delegación de Gabriel** (§2, ficha D-20261205-columnas).
- 2026-12-05: orden de desarrollo: **primero D-20261205-columnas (Maths), después D-20261205-carta**; decidido por el designer por delegación de Gabriel (tablero).
- 2026-12-05: en vez de bufandas de 8 colores, **bufandas de países**; Gabriel ya ha pasado las imágenes al artista.
- 2026-12-05: bufandas de países por idioma: Argentina y España en castellano; Francia solo en francés; Cataluña solo en catalán. La bufanda de Navidad, este mes cuando lo indique el designer. Estrella del rock y Biblioteca tienen bufanda propia (la dibuja Gabriel).
- 2026-12-05: **hay una sola corona: la de Reyes** (Gabriel: «la corona es la de Reyes, hay una sola, está bien»). El gorro `crown` se descarta (pedido P-20261203-03 `descartado`; desarrollo lo quita del código) (§9).
- 2026-12-05: OK de Gabriel a la **bufanda navideña** («queda linda»; las puntas por los hombros le valen). Aprobada (§9; pedido P-20261204-01, el abrigo sigue en curso).
- 2026-12-05: Feli está en **Year 3 en EIS Barcelona** (§2).
- 2026-12-05: **contenido educativo delegado en el especialista educativo**: notas de contenido, OK educativo de fichas y paso a `main` de niveles de contenido (`lista-para-main`); Gabriel revisa en producción. Arte y premios siguen en Gabriel (§3).
- 2026-12-05: toda pregunta para Gabriel va copiada entera en el resumen y con el enlace a donde contestar (§3).
- 2026-12-05: **tapar el hueco de premios por etapa** (Gabriel, chat 19:41: «pasa»): dirección aprobada: gorra y casco de astronauta vuelven como gorros de etapa; bufandas de países como premio por etapa de su idioma (Argentina y España en castellano, Francia en francés, Cataluña en catalán); y lo que haga falta para que cada etapa y cada final tengan algo, sin romper la economía. Cifras y orden: propuesta del designer en la ficha `D-20261205-premios-etapa`, pendiente de Gabriel (§9).
- 2026-12-06: aprobada la ficha D-20261205-premios-etapa: vuelven gorra y casco de astronauta como gorros de etapa (en marcha con el artista); bufandas de países como premio de su idioma (España y Argentina en castellano, Francia en francés —y se ve en Francés con el bicornio—, Cataluña con un Repaso completo en catalán); las demás bufandas, en cualquier idioma; etapas sin gorro dan más galletas (bolsa +10, +20 en finales sin nada); chistera de colores en las finales sin gorro (OK a B8).
- 2026-12-06: sí a la fase 2 de Navidad (bufanda y abrigo en las 11 poses restantes).
- 2026-12-06: carta, Numbers to 1000 y Times tables pasan a `main` (Gabriel: «sí, todo a prod») (§7).
- 2026-12-06: **gorra y casco de astronauta descartados** (Gabriel: «quitemos gorro y casco de astronauta»): quedan 5 gorros de etapa (§9).
- 2026-12-08: OK al arte de la Corona de Reyes, el abrigo de Papá Noel, las 6 bufandas (Argentina sin sol vale; «lo mismo con la catalana») y la galleta; pedidos `aprobado` (§9).
- 2026-12-08: pregunta 9 OK (sí a las cuatro decisiones de desarrollo de los premios por etapa) y «pásalo a main»: D-20261205-premios-etapa publicada (§9).
- 2026-12-08: el armario muestra en color la ropa que no tiene y los premios por ganar (opción A, «pasa a prod»); sustituye la silueta gris de D-20261203-ropa (§9).
- 2026-12-08: «dale mi okay al especialista»: Prefixes pasa a `main` con el `lista-para-main` del especialista (§7).
- 2026-12-08: Italiano: «si es que Felipe llegue a nivel X de francés, ponelo igual y lo dejamos con candado»: se programa ya y se abre al terminar el nivel 4 de Francés (§7; nota C-20261208-03, ficha D-20261208-italiano).
- 2026-12-08: familia de premios del Italiano a ficha: bufanda de Italia, sombrero de gondolero, camiseta de gondolero y bandera italiana (§9; ficha D-20261208-premios-italiano, pregunta 10).
- 2026-12-09: pregunta 10, premios del Italiano: «Si el designer lo recomienda así, sí» → sí a A (reparto), C (banderita en la pata) y D (en Italiano solo el sombrero de gondolero); no a B (antifaz y gelato). Ficha D-20261208-premios-italiano aprobada (§9).
- 2026-12-09: Gabriel pide un nivel de italiano sobre terminaciones castellano → italiano («así: association»): nota C-20261209-01 del especialista, ficha D-20261209-parole-gemelle (§7).
- 2026-12-10: producción (`main`) solo los viernes (cambiado el mismo día a sábados por la mañana), todo junto en un push, más lo que Gabriel pida en el chat; tope de 5 subidas hasta 2027-01-03; registro en `estudio/produccion.md` (Netlify Free, 75 % gastado el 2026-12-09).
- 2026-12-10: la salida semanal a producción pasa del viernes al **sábado por la mañana** (08:40), para que entren los deberes que Gabriel pega el viernes.
- 2026-12-10: pregunta 13, premio propio de Catalán para «L’apòstrof»: «De siempre» → economía de siempre, sin premio nuevo (§9; ficha D-20261210-apostrof-ca).
- 2026-12-12: la final de «Parole gemelle» (Italiano) da la **escarapela tricolor**, en el sombrero de gondolero como la del bicornio (Gabriel, pregunta 11).
- 2026-12-12: OK de Gabriel a 2 decisiones de desarrollo del Italiano: el premio que llega tarde se da en el siguiente momento de premio (también en «Parole gemelle»), y Atlas no cambia de postura al decir «Italian is open!».
- 2026-12-12: el especialista educativo corre dos veces al día, 12:17 y 19:17 (la planificación semanal, solo el jueves a las 12:17) (Gabriel, chat).
- 2026-12-12: Gabriel **delega al equipo** (designer + especialista + desarrollo) decidir y desarrollar o no B24 (saber quién juega y en qué etapa está) y B25 (ayudas en Francés: letras o pistas pagadas con galletas, incluido el precio). Si los tres están de acuerdo, se programa sin su OK; lo de siempre en producción.
- 2026-12-12: ropa nueva. Gabriel (chat, 2026-12-12 17:41): **sí a la propuesta de desarrollo**: gafas blancas, amarillas, de leer y de estrella en la tienda (40 galletas); ropa de rockero en la tienda (50), cierra el conjunto Estrella del rock; **uniforme napoleónico = premio de la final del nivel 4 de Francés, no se vende**, con el conjunto nuevo «Soldado de Napoleón» (bicornio + uniforme + bufanda de Francia).
- 2026-12-12: Gabriel (chat, 2026-12-12 23:41): **la ropa de rockero (chupa + camiseta + vaqueros) pasa a ser premio solo del inglés; no se vende** (cambia lo aprobado a las 17:41). El resto del conjunto Estrella del rock (gafas de estrella, bufanda de rock, bajo) sigue en la tienda. **Delegado al equipo** en qué nivel o etapa de inglés se gana.
- 2026-12-12: la banderita de Italia es un objeto aparte y Atlas no la lleva (sin capa sobre Atlas) (Gabriel al artista, pedido P-20261208-02).
- 2026-12-13: tope de Netlify del ciclo bajado a **4 subidas**: la 3.ª es la salida del sábado 19; la 4.ª queda de reserva solo para arreglar un fallo y solo si Gabriel lo pide. Sin salidas el 26 de diciembre ni el 2 de enero; la siguiente, el sábado 9 de enero (Gabriel, chat).
- 2026-12-13: regla de las 3 fotos por prenda: Atlas con la prenda → capa; prenda sola completa → dibujo del armario y de las tarjetas; prenda recortada sin la parte de atrás → solo para recortar la capa, nunca en el armario (`ARTISTA.md`).
- 2026-12-13: el sombrero de gondolero tiene que aparecer también en la sección de gorros del armario, como los demás (Gabriel, chat, aviso del artista en P-20261208-01).
- 2026-12-13: **OK de arte delegado al designer**: lo que pasa su primer filtro queda `aprobado` sin esperar a Gabriel. Gabriel sigue decidiendo qué premios, ropa y galletas existen, cómo se ganan y cuánto cuestan (Gabriel, chat: «dale mi ok siempre al de arte»).
- 2026-12-13: «tienes mi ok con todo, pasa a prod lo que falte» (Gabriel, chat, anotado por el artista a las 10:09): OK de arte a todo lo entregado que pasa el filtro y sí a integrar lo aprobado aunque su pedido siga a medias (Navidad f2, gondolero, escarapela).
- 2026-12-13: el bajo (`guitar`) no lleva capa sobre Atlas sentado: se usa el dibujo de Gabriel de Atlas tocando el bajo (`assets/prizes/atlas-guitar.png`) como premio, y **al darle la guitarra a Atlas se muestra esa posición** en vez de Atlas sentado con capas (Gabriel, chat, respuesta a la pregunta del artista en P-20261212-06).
- 2026-12-13 20:40: fichas de **ropa** (`D-20261203-ropa`) y **premios del Italiano** (`D-20261208-premios-italiano`) a `lista-para-main`: el sábado 19 sale **lo que esté en `staging`** en ese momento; lo no programado espera al 9 de enero. **Rockero, dónde se gana:** lo deciden designer y desarrollo (es un premio, no contenido; no hace falta OK del especialista); hasta que se programe, sale con candado (Gabriel, chat).
- 2026-12-13 (chat, anotado por el artista a las 23:41 en `pedidos/INVENTARIO-referencias.md`): «la guitarra eléctrica, el flotador de patito, las orejeras, la mochila cohete y el sombrero de gondolero con y sin escarapela tendrían que estar en el guardarropa». Gabriel decide: (1) el sombrero de gondolero, con y sin escarapela, **se ve en el armario antes de ganarlo, bloqueado con «Se gana en italiano»**; (2) **guitarra (bajo) y flotador de patito, a integrar ya en `staging`**, con su OK de arte (hecho por desarrollo a las 23:40). Orejeras y mochila cohete: pedidos `P-20261214-01` y `P-20261214-02` (precio y ranura ya aprobados el 2026-12-04 en `D-20261203-ropa`: 40 y 50, orejas y espalda).
- 2026-12-14 (chat, anotado por el artista en `pedidos/INVENTARIO-referencias.md`): armario con todo lo bloqueado en color y candado y todo lo que tiene imagen; quitar la fila «Gafas» y `sunglasses-yellow` a Playa; conjuntos completos arriba y los de una prenda o ninguna al final; prendas sin todas sus imágenes con candado, sin poder comprarse hasta tener la capa; vista previa sobre Atlas de las prendas y gorros de premio no ganados. OK de Gabriel a la mochila cohete suelta.
- 2026-12-14: **bufanda de rayas** (suelta y sobre Atlas): OK de Gabriel (chat, anotado por el artista en P-20261205-01).
- 2026-12-14 12:01: pregunta 4 (foto de la hoja de catalán): «ya está, remuévela» (Gabriel, chat). Cerrada sin foto: el catalán sigue con el temario de Superlletres 3 (B22).
- 2026-12-19: preguntas 16 y 17: sí. La subida 4 del ciclo se usa HOY para un bloque con todo lo listo, preparado en la rama `release`, y solo sale cuando Gabriel dé la orden en el chat (Gabriel, chat 10:58).
- 2026-12-19 14:26: preguntas 18, 19 y 20 (Gabriel, chat: «Mételo ,si puede salir.1», anotado por el visualizador): «El reto de Atlas» puede llevar dos idiomas (5 ejercicios y 5, sin alternar palabra a palabra) y da 1 galleta, una vez al día; «Letras que suenan igual» y Atlas en pequeño en el mapa entran en el bloque. La orden de subir a `main` sigue pendiente.
- 2026-12-20 00:08: «sí, manda TODO a producción» (Gabriel, chat, anotado en `produccion.md`): el bloque de `release` (eeb684f) sale a `main` en la subida 4 de 4; antes, el 2026-12-19, «añadirlo»: el arreglo de las palabras muy largas (B-20261219-02) entra también. Nada más a `main` hasta el 4 de enero.
- 2026-12-20 07:56: pregunta 21: sí (Gabriel, chat). El arreglo del mapa (la tarjeta de la lección no tapa a Atlas pequeño ni su huella, 0255626) sale a `main` en la subida del sábado 9 de enero.
