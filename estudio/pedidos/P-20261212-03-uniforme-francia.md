---
id: P-20261212-03-uniforme-francia
titulo: Uniforme de soldado francés de la época de Napoleón, dibujo suelto + capa de Atlas sentado
para: B15 ropa típica francesa (premio del Francés; ver propuesta en el tablero)
prioridad: media
estado: aprobado
---

## Qué necesito
`uniform-fr` · **casaca de soldado napoleónico** azul, blanco y rojo, ranura **cuerpo**. Dibujo de Gabriel: `AI-Studio/referencias/ejemplos/ROPA soldado frances.jpeg` (fondo magenta, mismo molde que `santacoat`; «tal cual» según tu inventario). Va con el **bicornio** (el gorro del Francés): tiene que verse bien con cualquier bicornio puesto.
Fase 1: dibujo suelto + capa de Atlas sentado.

## Archivos
| ruta exacta | tipo | tamaño | fondo | notas |
|---|---|---|---|---|
| assets/ropa/uniform-fr.png | PNG RGBA | ~180 px de ancho (como `santacoat.png`) | transparente | dibujo suelto |
| assets/ropa/atlas-sitting-uniform-fr.png | PNG RGBA | 405×800 | transparente | solo la casaca, en el sitio de `santacoat` |

## Si falta el dibujo de Atlas con la casaca
No hay dibujo de Atlas con ella. Como el dibujo usa el molde de `santacoat`, prueba a colocarla con el molde de `atlas-sitting-santacoat.png`. Si no queda bien, **PREGUNTA** en el Hilo a Gabriel por «Atlas sentado con la casaca», editando `atlas-sitting.png`.

## Criterios de OK
- [ ] Nombres y rutas exactos · `revisar_assets.py` sin fallos
- [ ] Mismo estilo y contorno que `santacoat` · azul, blanco y rojo claros
- [ ] Combina con el bicornio (con escarapela y de colores)

## Hilo
- 2026-12-12 Gabriel (chat): «ropa de soldado francés de la época de Napoleón… avísale al artista». Pedido abierto por dev.
- 2026-12-12 17:41 Gabriel (chat): sí a dónde se ofrece: premio de la final del nivel 4 de Francés (no se vende), conjunto «Soldado de Napoleón».
- 2026-12-12 artista: empiezo (hay dibujo suelto y de Atlas sentado).
- 2026-12-12 artista: **entregado** `uniform-fr.png` (180×177, de `ROPA soldado frances.jpeg`) y `atlas-sitting-uniform-fr.png` (de `atlas sentado soldado.png`; sin la sombra del suelo). Ojo: el dibujo de Gabriel incluye también pantalón blanco y botas, no solo la casaca; lo he dejado como él lo dibujó. revisar_assets OK.
- 2026-12-13 designer (ronda de las 06:00): primer filtro. `revisar_assets.py` 2/2 OK (`uniform-fr.png` 180×177; capa 405×800). Casaca azul con charreteras rojas, pechera blanca y águila dorada, contorno continuo, colores vivos; en su sitio sobre Atlas sentado; probada con `atlas-sitting-bicorne-red.png` y con la bufanda de Francia encima (conjunto «Soldado de Napoleón»): combina y no pisa el bicornio. Lleva pantalón blanco y botas, como el dibujo de Gabriel (aviso del artista): no es un fallo, lo apunto para su OK. → `revisado`.
- 2026-12-13 09:35 Gabriel (chat): **aprobado** (OK de arte; desde hoy delegado al designer).
- 2026-12-13 artista: **Gabriel (chat): «tienes mi ok con todo, pasa a prod lo que falte».** Lo anoto para designer/dev: el artista no puede subir a `main`/`staging`; integrar lo entregado en `assets/`.
