---
id: P-20261212-04-gafas-amarillas
titulo: Gafas de sol de montura amarilla, dibujo suelto + capa de Atlas sentado
para: D-20261203-ropa
prioridad: media
estado: aprobado
---

## Qué necesito
`sunglasses-yellow` · **gafas de sol de montura amarilla**, ranura **ojos**: la segunda de las «dos gafas, una blanca y otra amarilla» de Gabriel (la blanca ya es `sunglasses`). Dibujo de Gabriel: `AI-Studio/referencias/ejemplos/gafas normales amarillas.jpeg` (fondo blanco, «tal cual» según tu inventario).
Para la capa, usa como molde la capa de `sunglasses` (mismas gafas, otro color): misma posición y tamaño.

## Archivos
| ruta exacta | tipo | tamaño | fondo | notas |
|---|---|---|---|---|
| assets/ropa/sunglasses-yellow.png | PNG RGBA | 180 px de ancho (como `sunglasses.png`) | transparente | dibujo suelto |
| assets/ropa/atlas-sitting-sunglasses-yellow.png | PNG RGBA | 405×800 | transparente | solo las gafas, en el sitio de `sunglasses` |

## Criterios de OK
- [ ] Nombres y rutas exactos · `revisar_assets.py` sin fallos
- [ ] Mismo dibujo y posición que `sunglasses`, montura amarilla

## Hilo
- 2026-12-12 Gabriel (chat): «2 gafas, una blanca otra amarilla… avísale al artista». Pedido abierto por dev.
- 2026-12-12 17:41 Gabriel (chat): sí a dónde se ofrece: se vende en la tienda (40 galletas).
- 2026-12-12 artista: empiezo (hay dibujo suelto y de Atlas sentado).
- 2026-12-12 artista: **entregado** `sunglasses-yellow.png` (180×73) y `atlas-sitting-sunglasses-yellow.png` (de `atlas sentado gafas amarillas.png`). revisar_assets OK.
- 2026-12-13 designer (ronda de las 06:00): primer filtro. `revisar_assets.py` 2/2 OK (`sunglasses-yellow.png` 180×73; capa 405×800). Mismo dibujo que `sunglasses` con montura amarilla; en la capa, sobre los ojos y por encima del hocico. Están unos 18 px más estrechas por la izquierda que las blancas (x 113–333 frente a 95–330), igual que las de estrella: salen así del dibujo de Gabriel y quedan bien puestas. → `revisado`, espera el OK de Gabriel.
- 2026-12-13 09:35 Gabriel (chat): **aprobado** (OK de arte; desde hoy delegado al designer).
- 2026-12-13 artista: **Gabriel (chat): «tienes mi ok con todo, pasa a prod lo que falte».** Lo anoto para designer/dev: el artista no puede subir a `main`/`staging`; integrar lo entregado en `assets/`.
