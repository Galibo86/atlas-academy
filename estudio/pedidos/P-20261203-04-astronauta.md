---
id: P-20261203-04-astronauta
titulo: Casco de astronauta: 8 poses + 4 fotos de video + 3 videos
para: mantenimiento (decisión de Gabriel, 2026-12-03)
prioridad: media
estado: descartado
---

## Qué necesito
El casco de astronauta (`astro`) es el último gorro de la serie por etapas (`js/hats.js`). Ya existe el dibujo `assets/hats/astro.png`. **Es un caso especial**: no va encima de la cabeza, sino que la **envuelve entera** (en el código: y=45 %, ancho 98 %); por eso aquí no aplica la regla de «nunca por debajo de las cejas». La cara de Atlas tiene que verse bien a través del cristal.

## Archivos
| ruta exacta | tipo | tamaño | fondo | notas |
|---|---|---|---|---|
| assets/atlas-bone-astro.png | PNG | original +40 de ancho y +160 de alto (sitting: 405×800) | transparente | Atlas idéntico al original en x=20, y=160 |
| assets/atlas-celebrate-astro.png | PNG | original +40 de ancho y +160 de alto (sitting: 405×800) | transparente | Atlas idéntico al original en x=20, y=160 |
| assets/atlas-curious-astro.png | PNG | original +40 de ancho y +160 de alto (sitting: 405×800) | transparente | Atlas idéntico al original en x=20, y=160 |
| assets/atlas-happy-astro.png | PNG | original +40 de ancho y +160 de alto (sitting: 405×800) | transparente | Atlas idéntico al original en x=20, y=160 |
| assets/atlas-sad-astro.png | PNG | original +40 de ancho y +160 de alto (sitting: 405×800) | transparente | Atlas idéntico al original en x=20, y=160 |
| assets/atlas-sitting-astro.png | PNG | original +40 de ancho y +160 de alto (sitting: 405×800) | transparente | Atlas idéntico al original en x=20, y=160 |
| assets/atlas-verysad-astro.png | PNG | original +40 de ancho y +160 de alto (sitting: 405×800) | transparente | Atlas idéntico al original en x=20, y=160 |
| assets/atlas-worried-astro.png | PNG | original +40 de ancho y +160 de alto (sitting: 405×800) | transparente | Atlas idéntico al original en x=20, y=160 |
| assets/video/atlas-rest-astro.mp4 | MP4 H.264 | 540×560 | blanco puro (255) | misma duración que `atlas-rest.mp4`; gorro al 85 % |
| assets/video/atlas-celebrate-astro.mp4 | MP4 H.264 | 490×680 | blanco puro (255) | misma duración que `atlas-celebrate.mp4`; gorro al 85 % |
| assets/video/atlas-sad-astro.mp4 | MP4 H.264 | 494×560 | blanco puro (255) | misma duración que `atlas-sad.mp4`; gorro al 85 % |
| assets/atlas-rest-start-astro.jpg | JPG | 540×560 | blanco puro (255) | foto fija del video `rest` (como `atlas-rest-start-santa.jpg`); Atlas en x=0, y=160 |
| assets/atlas-rest-end-astro.jpg | JPG | 540×560 | blanco puro (255) | foto fija del video `rest` (como `atlas-rest-end-santa.jpg`); Atlas en x=0, y=160 |
| assets/atlas-celebrate-start-astro.jpg | JPG | 490×680 | blanco puro (255) | foto fija del video `celebrate` (como `atlas-celebrate-start-santa.jpg`); Atlas en x=0, y=160 |
| assets/atlas-sad-start-astro.jpg | JPG | 494×560 | blanco puro (255) | foto fija del video `sad` (como `atlas-sad-start-santa.jpg`); Atlas en x=0, y=160 |

## Referencias de estilo
- Poses con gorro: `assets/atlas-<pose>-santa.png` y `assets/atlas-<pose>-viking.png`.
- Videos con gorro: `assets/video/atlas-<pose>-santa.mp4`; fotos fijas de video: `assets/atlas-<rest-start|rest-end|celebrate-start|sad-start>-santa.jpg` (rama `main`).
- Nomenclatura y medidas de video: `assets/video/LEEME.md`.
- Dibujo del gorro (ya existe, no se rehace): `assets/hats/astro.png`.

## Criterios de OK
Lo que el designer va a comprobar al revisar:
- [ ] Nombres y rutas exactos (los 15 archivos de la tabla)
- [ ] `revisar_assets.py` sin fallos
- [ ] Mismo estilo de dibujo que las referencias; contorno negro continuo y limpio (sin puntos ni dientes de sierra)
- [ ] Colores vivos y saturados, como party / pirate / santa / viking
- [ ] Atlas en la misma posición y tamaño que el original en todas las poses y videos
- [ ] El casco envuelve toda la cabeza (orejas incluidas) y el aro inferior queda a la altura del cuello
- [ ] La cara de Atlas (ojos, hocico, expresión de cada pose) se ve clara a través del cristal
- [ ] En los videos el casco sigue la cabeza sin temblar ni recortar las orejas

## Hilo
- 2026-12-03 designer: pedido creado tras la respuesta de Gabriel en el chat («gorros aplazados: retomarlos»).
- 2026-12-03 designer: sigue en borrador. Orden de Gabriel (2026-12-03): 1.º Corona de Reyes → 2.º algo de ropa → 3.º casco de astronauta → 4.º más ropa → 5.º gorra. La corona no la nombró. Pasa a `pendiente` cuando esté entregada la Corona de Reyes y la primera tanda de ropa.
- 2026-12-05 designer: pasa a `pendiente`. El dibujo `assets/hats/astro.png` ya existe, así que no espera a nadie. Cola en kanban (Gabriel, 2026-12-05): se trabaja cuando haya hueco, sin pasar por delante de la Corona de Reyes (`P-20261203-01`) ni del set de Navidad fase 1 (`P-20261204-01`): si llega un dibujo de esos, se para esto y se hace aquello primero. Orden dentro de lo que no espera dibujo: 1.º astronauta, 2.º gorra, 3.º corona `crown`.
- 2026-12-06 artista: **descartado por decisión de Gabriel** («quitemos gorro y casco de astronauta»). El artista no consiguió colocarlos en las poses de forma parecida a los ejemplos de Gabriel. No se entregó ningún archivo: si el código ya ofrece este gorro (`js/hats.js`), desarrollo tiene que quitarlo o esconderlo.
