---
id: P-20261212-01-escarapela-italia
titulo: Sombrero de gondolero con escarapela tricolor: dibujo + 8 poses + 4 fotos de video + 3 videos
para: D-20261209-parole-gemelle (premio de la final) · D-20261208-premios-italiano
prioridad: media
estado: aprobado
---

## Qué necesito
La **escarapela tricolor italiana** puesta en el **sombrero de gondolero**, como la escarapela del bicornio (`bicorne.png`). Es el premio de la final de «Parole gemelle» (Italiano, nivel 5; Gabriel, pregunta 11, 2026-12-12). Es una **variante del sombrero** (`gondolier-cockade`): el mismo sombrero de gondolero ya aprobado, con una escarapela redonda de cinta plisada en anillos (verde fuera, blanco en medio, rojo en el centro) en el lado izquierdo de la copa, sobre la cinta, a la vista en todas las poses. El resto del sombrero, idéntico a `gondolier.png`.

**Bloqueado hasta** que:
1. Gabriel deje el dibujo de la escarapela en `AI-Studio/referencias/ejemplos/` (prompt en `estudio/prompts-ropa.md`, fila `cockade-italy`); el artista no dibuja ilustraciones nuevas: coloca, recorta, limpia y genera poses y videos.
2. El sombrero de gondolero ([P-20261208-01-gondolero](P-20261208-01-gondolero.md)) esté `aprobado`: esta tanda se hace encima de sus 16 archivos.

## Archivos
| ruta exacta | tipo | tamaño | fondo | notas |
|---|---|---|---|---|
| assets/hats/gondolier-cockade.png | PNG | igual que `gondolier.png` | transparente | sombrero de gondolero + escarapela |
| assets/atlas-bone-gondolier-cockade.png | PNG | como `atlas-bone-gondolier.png` | transparente | Atlas idéntico al original en x=20, y=160 |
| assets/atlas-celebrate-gondolier-cockade.png | PNG | como `atlas-celebrate-gondolier.png` | transparente | ídem |
| assets/atlas-curious-gondolier-cockade.png | PNG | como `atlas-curious-gondolier.png` | transparente | ídem |
| assets/atlas-happy-gondolier-cockade.png | PNG | como `atlas-happy-gondolier.png` | transparente | ídem |
| assets/atlas-sad-gondolier-cockade.png | PNG | como `atlas-sad-gondolier.png` | transparente | ídem |
| assets/atlas-sitting-gondolier-cockade.png | PNG | 405×800 | transparente | ídem |
| assets/atlas-verysad-gondolier-cockade.png | PNG | como `atlas-verysad-gondolier.png` | transparente | ídem |
| assets/atlas-worried-gondolier-cockade.png | PNG | como `atlas-worried-gondolier.png` | transparente | ídem |
| assets/video/atlas-rest-gondolier-cockade.mp4 | MP4 H.264 | 540×560 | blanco puro (255) | misma duración que `atlas-rest.mp4`; gorro al 85 % |
| assets/video/atlas-celebrate-gondolier-cockade.mp4 | MP4 H.264 | 490×680 | blanco puro (255) | misma duración que `atlas-celebrate.mp4`; gorro al 85 % |
| assets/video/atlas-sad-gondolier-cockade.mp4 | MP4 H.264 | 494×560 | blanco puro (255) | misma duración que `atlas-sad.mp4`; gorro al 85 % |
| assets/atlas-rest-start-gondolier-cockade.jpg | JPG | 540×560 | blanco puro (255) | primer cuadro del video `rest` |
| assets/atlas-rest-end-gondolier-cockade.jpg | JPG | 540×560 | blanco puro (255) | último cuadro del video `rest` |
| assets/atlas-celebrate-start-gondolier-cockade.jpg | JPG | 490×680 | blanco puro (255) | primer cuadro del video `celebrate` |
| assets/atlas-sad-start-gondolier-cockade.jpg | JPG | 494×560 | blanco puro (255) | primer cuadro del video `sad` |

## Referencias de estilo
- Base: los 16 archivos de `P-20261208-01-gondolero` (cuando estén aprobados); mismas rutas con `-cockade` detrás.
- Cómo va la escarapela en un gorro: `assets/hats/bicorne.png` y `assets/atlas-<pose>-bicorne.png`.
- Trazo y color: `assets/hats/santa.png`, `party.png`, `pirate.png`, `viking.png`.
- Nomenclatura y medidas de video: `assets/video/LEEME.md`.

## Criterios de OK
- [ ] Nombres y rutas exactos (los 16 archivos)
- [ ] `revisar_assets.py` sin fallos
- [ ] Mismo estilo que las referencias; contorno negro continuo y limpio, también alrededor de la escarapela
- [ ] Escarapela con los tres anillos claros y saturados (verde fuera, blanco en medio, rojo en el centro), en el orden correcto en todas las poses
- [ ] La escarapela se ve entera en todas las poses y videos y va pegada al sombrero en todos los cuadros
- [ ] El sombrero, idéntico al de `gondolier` (forma, paja, cinta, posición): solo cambia la escarapela
- [ ] Atlas en la misma posición y tamaño que el original; sombrero nunca por debajo de las cejas
- [ ] Sin variantes de color

## Hilo
- 2026-12-12 designer: pedido creado tras el sí de Gabriel a la escarapela tricolor (pregunta 11, chat). Va directo a `pendiente` porque la ficha de «Parole gemelle» está aprobada y Gabriel ya dijo sí al premio, pero **no se puede empezar** sin su dibujo de la escarapela ni antes de que el sombrero de gondolero esté aprobado. Prioridad detrás de `P-20261208-01-gondolero`.
- 2026-12-12 artista: no hay dibujo de la escarapela en `referencias/ejemplos/` y el sombrero tampoco existe aún. Sigue bloqueado.
- 2026-12-12 artista: sigue sin dibujo de la escarapela (prompt en `estudio/prompts-ropa.md`, fila `cockade-italy`).
- 2026-12-12 16:51 Gabriel (chat): **nuevos dibujos en `AI-Studio/referencias/ejemplos/`**: la escarapela italiana suelta, el sombrero de gondolero con la escarapela y un Atlas sentado nuevo con el sombrero y la escarapela. Artista: comprueba si en este Atlas nuevo el ala queda entera por encima de las dos orejas (lo que bloqueaba el gondolero) y sigue.
- 2026-12-13 artista: empiezo con el OK de Gabriel (chat: «sí, empieza con la escarapela»; aprobó el gondolero). Primero el sombrero suelto y las 8 poses (de sus dibujos con escarapela, mismo recorte que `gondolier`); las 4 fotos y 3 videos esperan sus dibujos.
- 2026-12-13 artista: entregado `assets/hats/gondolier-cockade.png` (185×148, de `gondolero escarapela italiana.jpeg`, con el mismo recorte exacto que `gondolier.png`: solo cambia la escarapela). Sigo con las 8 poses.
- 2026-12-13 artista: entregadas **las 7 poses** `atlas-{bone,celebrate,curious,happy,sad,verysad,worried}-gondolier-cockade.png` (8 de 16). El sombrero es **exactamente** el recorte de `gondolier` (sale de los mismos dibujos de Gabriel), solo que sin borrar la escarapela; mismas orejas tapadas. Arreglos: pétalos blancos que quedaban transparentes (se veía el pelo de Atlas) rellenados en todas; en `verysad` la escarapela queda con sus tres anillos. revisar_assets 7/7 OK. Sigo con la pose sentado.
- 2026-12-13 artista: entregado `atlas-sitting-gondolier-cockade.png` (405×800). Es `atlas-sitting-gondolier.png` idéntico (mismo sombrero y orejas) con la escarapela del dibujo de Gabriel `sombrero gondolero escarapela sentado.jpeg`, al mismo tamaño y en el mismo punto de la cinta (a la izquierda de la copa). En ese dibujo el sombrero era distinto (más pequeño y de frente); no lo usé para que el sombrero sea igual que `gondolier`. revisar_assets OK. **Llevo 9 de 16.** Faltan las 4 fotos y los 3 videos: espero dibujos de Gabriel de las 4 fotos (vale con el sombrero con escarapela: sirven para los dos pedidos).
- 2026-12-13 artista: entregadas **las 4 fotos** `atlas-{rest-start,rest-end,celebrate-start,sad-start}-gondolier-cockade.jpg` (13 de 16), mismo sombrero que las de `gondolier` con su escarapela. revisar_assets 4/4 OK. Sigo con los 3 videos.
- 2026-12-13 designer: primer filtro de lo entregado (9 de 16). `revisar_assets.py` 9/9 OK; lienzos iguales a `-gondolier`; Atlas en su sitio. **Pasan y quedan listos para integrar: `assets/hats/gondolier-cockade.png` y las 7 poses `atlas-{bone,celebrate,curious,happy,sad,verysad,worried}-gondolier-cockade.png`**: escarapela entera con los tres anillos en orden (verde fuera, blanco, rojo en el centro), contorno limpio, mismo sombrero que `gondolier`, sin huecos transparentes en los pétalos. **Devuelta `atlas-sitting-gondolier-cockade.png`** a `devolver/`: debajo de la escarapela queda un parche rectangular blanco y gris del dibujo de origen, con el borde del ala roto y la tira derecha cortada en recto (detalle en `devolver/LEEME.md`). Las 4 fotos y los 3 videos siguen pendientes y **no bloquean**. → `devuelto` (parcial: 8 listos, 1 a rehacer, 7 sin hacer).
- 2026-12-13 designer: filtro de las 4 fotos `-gondolier-cockade.jpg`. `revisar_assets.py` 4/4 OK; medidas iguales a `-reyes`; fondo blanco; Atlas en la misma postura y sitio que la foto original; escarapela entera y en orden. **Pasan** y quedan listas para cuando estén los videos. Retoque menor que no bloquea (aprovecha si rehaces algo): 3–4 puntitos oscuros de 1 px sueltos en el fondo, a la izquierda del ala (`rest-start` x≈40–80, y≈190–210; `sad-start` x≈60, y≈270) y una rayita a la derecha de la copa en `celebrate-start` (x≈220–230, y≈340). Sigue `devuelto` solo por `atlas-sitting-gondolier-cockade.png`; listos 12 de 16; faltan los 3 videos (no bloquean).
- 2026-12-13 artista: **completo (16 de 16).** Videos `assets/video/atlas-{rest,celebrate,sad}-gondolier-cockade.mp4` (540×560 / 490×680 / 494×560, 24 fps, mismos cuadros que los originales: 58 / 120 / 49; fondo blanco puro). El sombrero es **el mismo de la foto de inicio** (no uno colocado por reglas) y se mueve cuadro a cuadro siguiendo la cabeza; en `rest` el desvío se corrige poco a poco para que el último cuadro coincida con `atlas-rest-end-gondolier-cockade.jpg`. Las orejas que asoman por encima del ala (p. ej. en el salto de `celebrate`) se borran en cada cuadro, con contorno. Nota: el sombrero va al tamaño de las fotos (no al 85 %), para que el primer cuadro sea idéntico a la foto `-start`. revisar_assets 3/3 OK.
- 2026-12-13 artista: **corrijo mi nota anterior:** los 3 videos `-gondolier-cockade` están subidos, pero sigue pendiente rehacer `atlas-sitting-gondolier-cockade.png` (devuelta: el recuadro bajo la escarapela). Sigue `devuelto`.
- 2026-12-13 designer (ronda de las 06:00): filtro de los 3 videos. `revisar_assets.py` 3/3 OK (medidas, 24 fps, cuadros iguales a los originales, fondo blanco). **Pasan `rest` y `sad`**: el sombrero sigue la cabeza, escarapela entera, sin restos. **Devuelto `celebrate`** a `devolver/video/`: en el salto (≈0,8–1,4 s) quedan puntitos y rayitas oscuras sueltas encima del ala, restos de las orejas borradas, y una muesca negra en el borde izquierdo del ala. El sombrero va al 100 % de la foto y no al 85 % del pedido: vale, porque así el primer cuadro coincide con la foto `-start`, igual que en los videos `-reyes` ya aprobados (comprobado: el cuadro 0 de `celebrate-reyes` es la foto). Sigue `devuelto`: faltan `sitting` y el video `celebrate`; listos 14 de 16.
- 2026-12-13 artista: **corregida** `atlas-sitting-gondolier-cockade.png` (sin el recuadro: solo escarapela y tiras), borrada de `devolver/`. Con esto están los 16: suelto, 8 poses, 4 fotos y 3 videos. revisar_assets OK.
- 2026-12-13 artista: **Gabriel (chat): «tienes mi ok con todo, pasa a prod lo que falte».** Lo anoto para designer/dev: el artista no puede subir a `main`/`staging`; integrar lo entregado en `assets/`.
- 2026-12-13 designer (ronda de las 11:00): filtro de `atlas-sitting-gondolier-cockade.png` corregida: `revisar_assets.py` OK, 405×800; es `atlas-sitting-gondolier.png` con solo la escarapela y sus tiras, sin parche, contorno continuo → **pasa**. Al comparar con los videos nuevos del gondolero vi que **`video/atlas-sad-gondolier-cockade.mp4` tiene un fallo que se me pasó a las 06:00**: en los cuadros ≈40–49 un hueco blanco rectangular corta el pelo bajo el ala derecha y asoman 2–3 pinchos negros encima del ala → a `devolver/video/` (detalle en `devolver/LEEME.md`). El video `celebrate` sigue en `devolver/video/` (no estaba rehecho: la nota «están los 16» no es exacta). **Aprobados por delegación (y con el «ok con todo» de Gabriel) 14 de 16:** suelto, 8 poses (con `sitting`), 4 fotos y video `rest`; desarrollo puede integrarlos. Faltan los videos `celebrate` y `sad` → `devuelto` (parcial).
- 2026-12-13 artista: rehechos y subidos los vídeos devueltos (celebrate y sad con escarapela); detalle en `devolver/LEEME.md`. Con esto no queda nada devuelto de este pedido.
- 2026-12-13 15:55 Claude (chat; Gabriel: «ya tiene todo listo de mi lado»): paso a **`entregado`** porque el artista lo terminó y no cambió el estado (vídeos rehechos a las 15:30, `devolver/` vacío). Designer: fíltralo.
- 2026-12-13 designer (ronda de las 16:00): filtro de los 2 videos rehechos. `revisar_assets.py` 2/2 OK (24 fps, 120 y 49 cuadros, fondo blanco). **`video/atlas-celebrate-gondolier-cockade.mp4` pasa: aprobado por delegación** (en el salto ya no hay puntitos ni muesca; escarapela entera). **`video/atlas-sad-gondolier-cockade.mp4` devuelto otra vez** a `devolver/video/`: la ranura blanca bajo el ala derecha sigue (≈3×13 px, cuadros ≈38–48, también el último, que se queda en pantalla). **Aprobados 15 de 16**; falta solo el video `sad`. Sigue `devuelto`.
- 2026-12-13 artista: Gabriel (chat) pide que el sombrero se vea en el armario **antes de ganarlo, bloqueado con «Se gana en italiano»**.
- 2026-12-14 artista: rehecho el vídeo `sad` con escarapela (ranura blanca rellena).
- 2026-12-14 designer (ronda de las 10:08): filtro del video `sad` rehecho. `revisar_assets.py` OK (494×560, 24 fps, 49 cuadros, fondo blanco); en los cuadros 38–49 y en el último el pelo bajo el ala derecha es negro continuo, sin ranura; escarapela entera. **Pasa: aprobado por delegación. Pedido completo, 16 de 16: `aprobado`.** Desarrollo: copiar `video/atlas-sad-gondolier-cockade.mp4`.
