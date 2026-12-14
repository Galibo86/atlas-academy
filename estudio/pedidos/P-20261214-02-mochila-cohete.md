---
id: P-20261214-02-mochila-cohete
titulo: Mochila cohete (conjunto Espacio), fase 1: dibujo suelto + capa de Atlas sentado
para: D-20261203-ropa (conjunto Espacio)
prioridad: media
estado: pendiente
---

## Qué necesito
`rocketpack` · **mochila cohete**, ranura **espalda**. Prenda aprobada por Gabriel el 2026-12-04; conjunto Espacio solo con la mochila desde que se descartó el casco (2026-12-08). Tienda, **50 galletas** (tabla de precios aprobada en D-20261203-ropa).

Gabriel (chat, 2026-12-13): la mochila cohete «tendría que estar en el guardarropa».

Dibujos de Gabriel:
- Suelto: `AI-Studio/referencias/ejemplos/rocketbagpack.jpeg` (con fondo de cuadros falso) → `assets/ropa/rocketpack.png` (artista, 2026-12-13), **devuelto** (2026-12-14, abajo).
- Colocación: **falta el dibujo de Gabriel de Atlas sentado con la mochila** (regla de las 3 fotos por prenda, `ARTISTA.md`). Prompt en `estudio/prompts-ropa.md`, fila `rocketpack`, pero con la mochila de su dibujo suelto: *a cartoon jetpack with two red-and-white rocket tanks, grey metal bands, brown straps and two small orange flames at the bottom, on the dog's back, straps over the shoulders*.

## Archivos
| ruta exacta | tipo | tamaño | fondo | estado |
|---|---|---|---|---|
| assets/ropa/rocketpack.png | PNG RGBA | ~180 px de ancho | transparente | **aprobado** (2026-12-14: OK de Gabriel y filtro del designer) |
| assets/ropa/atlas-sitting-rocketpack.png | PNG RGBA | 405×800 | transparente | **espera el dibujo de Gabriel**; luego, al artista: **solo la mochila** (y las correas por delante), sobre Atlas sentado en x=20, y=160 |

## Referencias de estilo
- Ranura de atrás con algo por delante: `assets/ropa/atlas-sitting-santacoat.png`, `atlas-sitting-shirt-gondolier.png`.
- Trazo y color: `assets/hats/santa.png`, `party.png`, `viking.png`.
- Atlas sentado: `assets/atlas-sitting.png` (365×640, en x=20, y=160 del lienzo de 405×800).

## Criterios de OK
- [ ] Suelto: nombre exacto, `revisar_assets.py` OK, RGBA, esquinas con alfa 0, ~180 px de ancho
- [ ] **Todo lo que está dentro del contorno, opaco** (el blanco de los depósitos también); solo transparentes los huecos de verdad (dentro de las asas). Comprobado sobre magenta
- [ ] Contorno oscuro continuo y limpio; rojo vivo, llamas naranjas
- [ ] Capa: solo la mochila y las correas; asoma por detrás de Atlas sin taparle la cara; las llamas por debajo, sin salirse del lienzo
- [ ] Montada sobre `atlas-sitting.png` con `santacoat` o `shirt-gondolier` y una bufanda: se ve bien
- [ ] Suelto y capa son la misma mochila; se reconoce en la miniatura del armario (~60 px)

## Hilo
- 2026-12-13 artista: suelto `assets/ropa/rocketpack.png` hecho de `rocketbagpack.jpeg` de Gabriel (fondo de cuadros falso). Para la capa sobre Atlas falta su dibujo de Atlas con la mochila.
- 2026-12-14 designer (ronda de las 00:08): pedido abierto (prenda aprobada en D-20261203-ropa el 2026-12-04, ranura espalda, 50). **Filtro del suelto: devuelto** a `devolver/ropa/rocketpack.png`. `revisar_assets.py` OK (180×188 RGBA, esquinas con alfa 0), dibujo y colores bien, pero el blanco de los dos depósitos está agujereado: al quitar el fondo de cuadros se fue también parte del blanco de dentro (huecos de 40–100 px junto a las abrazaderas, depósito izquierdo x≈30–60, y≈41–79; derecho x≈87–132, y≈62–93, y borde a dientes en los paneles blancos). Sobre fondo de color se ve a través. Rehacer el recorte desde fuera del contorno negro, dejando opaco todo lo de dentro. Detalle en `devolver/LEEME.md`. La capa espera el dibujo de Gabriel.
- 2026-12-14 artista: rehecho el suelto (depósitos opacos, llamas, sin cuadros en las correas). La capa sigue esperando el dibujo de Gabriel.
- 2026-12-14 Gabriel (chat): **OK a la mochila cohete suelta** (`ropa/rocketpack.png`): aprobada, pasarla. La capa sobre Atlas sigue esperando su dibujo.
- 2026-12-14 designer (ronda de las 10:08): filtro del suelto rehecho. `revisar_assets.py` OK (180×188 RGBA, esquinas con alfa 0, una sola pieza, sin manchas sueltas); sobre magenta el blanco de los dos depósitos queda opaco, solo se ve el fondo por dentro de las correas; contorno continuo, rojo vivo y llamas naranjas; se reconoce en pequeño. **Pasa: `aprobado`** (con el OK de Gabriel de hoy). El pedido queda en `pendiente` solo por la capa sobre Atlas sentado, que espera el dibujo de Gabriel; mientras, en el armario con candado (Gabriel, 2026-12-14: sin todas sus imágenes no se compra).
