# Prompts para pedir la ropa de Atlas (una prenda cada vez)

Para Gabriel y para el artista. Las especificaciones exactas (rutas y tamaños) están en cada pedido de `estudio/pedidos/`; aquí está **cómo pedirlas a un generador de imágenes** (Gemini u otro).

## Quién hace qué (lo que pidió el artista el 2026-12-04)
- **Gabriel** genera en Gemini/ChatGPT **solo el dibujo nuevo** de cada prenda o gorro (prompt A) y lo guarda en `AI-Studio/referencias/ejemplos/`.
- **El artista** lo recorta, limpia el contorno, mide y lo coloca en Atlas en todas las poses, y saca las capas y los videos. Para la ropa tiene que aprender a medir cuello y cuerpo (hoy solo mide la cabeza): lo hará al llegar los primeros dibujos.
- El prompt B (Atlas con la prenda) **no hace falta** con este flujo; queda solo como plan B si el artista no consigue colocar una prenda.

**Regla de las 3 fotos** (Gabriel, 2026-12-13): por cada prenda, Gabriel deja (1) Atlas con la prenda → capa; (2) la prenda sola **completa** → dibujo suelto del armario; (3) la prenda **recortada, sin la parte de atrás** → solo para recortar la capa a mano, nunca para el armario. Detalle en `ARTISTA.md`.

## Qué hay que hacer por cada prenda

| # | Imagen | Para qué | Fase |
|---|---|---|---|
| 1 | **Prenda suelta**: solo la prenda, de frente, sin Atlas | Icono del armario | 1 |
| 2 | **Atlas sentado con la prenda puesta**, editando `atlas-sitting.png` | De aquí sale la capa para el armario, las tarjetas y la portada | 1 |
| 3 | Lo mismo en las **otras 11 poses** | Que la lleve en todo el juego | 2 |
| — | Videos con ropa | Más adelante (decisión del 4 de diciembre) | — |

Fase 1 son **2 imágenes por prenda**. La primera tanda (Navidad) son 4 imágenes, más la galleta.

## Reglas para todas las prendas

- **Estilo**: el de los gorros aprobados (`assets/hats/santa.png`, `party.png`, `viking.png`), es decir, dibujo animado plano, contorno negro grueso, continuo y limpio, colores vivos y saturados, un brillo blanco sencillo, sin degradados realistas ni texturas.
- **Fondo**: el generador no da transparencia, así que se pide un **fondo de color plano** para que el bot lo recorte:
  - por defecto **magenta puro #FF00FF**;
  - si la prenda lleva rosa, morado o magenta (bufanda rosa o lila), **verde croma #00FF00**;
  - nunca blanco: el abrigo de Papá Noel, las gafas y los copos llevan blanco, y se recortarían.
- **Sin sombras en el suelo, sin texto, sin marcas.**
- **Prenda suelta**: centrada, de frente o en ligero 3/4, ocupando ~80 % del lienzo, cuadrada (1:1). El bot la recorta y la deja a ~180 px de ancho.
- **Atlas con la prenda**: se adjunta `assets/atlas-sitting.png` y se pide **editarla**, no dibujar un Atlas nuevo: misma pose, mismo tamaño, misma posición, mismo trazo; solo se añade la prenda. El bot saca la capa restando el Atlas original, así que **cualquier cambio en Atlas estropea la capa**.
- Una prenda por imagen; nada de gorro (el gorro va en otra capa).

## Plantillas (en inglés, funcionan mejor)

### A. Prenda suelta
```
Flat cartoon illustration of [PRENDA], shown on its own (no character, no dog), front view, centered, filling about 80% of a square canvas.
Style: bold thick continuous black outline, flat vivid saturated colours, one simple white highlight, no gradients, no realistic texture, children's game icon style, matching a cartoon Santa hat icon with the same thick black outline.
Background: solid flat [#FF00FF magenta | #00FF00 green], completely uniform, no shadow, no floor, no text, no watermark.
```

### B. Atlas con la prenda (adjuntar `assets/atlas-sitting.png`)
```
Edit the attached image. Keep the dog exactly as it is: same pose, same size, same position, same proportions, same black outline, same colours, same face and expression. Do not redraw, move, crop or restyle the dog.
Only add [PRENDA PUESTA] on the dog, following the dog's body shape. It must not cover the face or the ears.
Same cartoon style as the dog: bold thick continuous black outline, flat vivid saturated colours.
Background: replace the background with solid flat [#FF00FF magenta | #00FF00 green], completely uniform, no shadow, no floor, no text.
Same canvas size as the attached image.
```

## Texto de cada prenda (sustituye [PRENDA] y [PRENDA PUESTA])

| id | Fondo | [PRENDA] (prompt A) | [PRENDA PUESTA] (prompt B) |
|---|---|---|---|
| `scarf-xmas` | magenta | a knitted Christmas scarf in red and green with small white snowflakes, loosely looped, both ends hanging down with short fringes | a knitted red and green Christmas scarf with small white snowflakes, wrapped once around the dog's neck, both ends hanging down the chest with short fringes |
| `santacoat` | magenta | a red Santa Claus coat with fluffy white fur trim on the collar, cuffs and bottom edge, black belt with a gold buckle, same red as a classic Santa hat | a red Santa Claus coat with fluffy white fur trim on the collar, cuffs and bottom edge and a black belt with a gold buckle, covering the dog's chest, back and upper front legs; paws, head and ears stay uncovered |
| `scarf-stripes` | magenta | a knitted scarf with wide red and white horizontal stripes, short fringes | a knitted scarf with wide red and white stripes wrapped around the dog's neck, ends hanging down the chest |
| `scarf-<país>` | magenta (verde croma si la bandera lleva magenta o rosa) | a knitted football-style scarf in the colours of the [COUNTRY] flag, with the flag pattern, short fringes | a knitted [COUNTRY] flag scarf wrapped around the dog's neck, ends hanging down the chest |
| `scarf-rock` | verde croma | a knitted black scarf with small hot-pink lightning bolts and silver stars, short black fringes | a knitted black scarf with pink lightning bolts and silver stars wrapped around the dog's neck, ends hanging down the chest |
| `scarf-library` | magenta | a cosy knitted mustard-yellow scarf with a thin dark green border and a small repeating pattern of open books, short fringes | a mustard-yellow knitted scarf with a small open-book pattern wrapped around the dog's neck, ends hanging down the chest |
| `sunglasses` | magenta | cartoon black sunglasses with round dark lenses and a white shine on each lens | cartoon black sunglasses with dark lenses sitting on the dog's eyes and snout, eyes hidden behind the lenses |
| `readglasses` | magenta | cartoon round reading glasses with thin brown frames and clear lenses | round reading glasses with thin brown frames and clear lenses on the dog's snout, eyes visible through the lenses |
| `starglasses` | verde croma | cartoon rock star glasses with two big star-shaped pink frames | rock star glasses with big star-shaped pink frames on the dog's eyes |
| `duckring` | magenta | a yellow inflatable rubber ring shaped like a rubber duck, with an orange beak, seen from the front | a yellow rubber-duck inflatable ring around the dog's waist, duck head with orange beak at the front |
| `parasol` | magenta | an open beach parasol with red and white stripes and a wooden pole, slightly tilted | — (la sombrilla va detrás de Atlas como escena: pedir aparte solo la sombrilla, más grande que Atlas) |
| `guitar` | magenta | a small cartoon toy electric guitar, bright red body, white pickguard, black neck | a small red toy electric guitar held by the dog's front paw, resting against the body |
| `book` | magenta | an open hardback book with a blue cover and white pages | an open blue book held between the dog's front paws, in front of the chest |
| `earmuffs` | magenta | fluffy white earmuffs with a light blue headband | fluffy white earmuffs with a light blue headband over the dog's ears; the ears stay visible around them |
| `rocketpack` | magenta | a cartoon rocket backpack, silver with red fins and two small orange flames at the bottom | a silver rocket backpack with red fins on the dog's back, straps over the shoulders, two small orange flames at the bottom |

| `reyes` (gorro) | magenta | a tall ornate Three Kings' crown (Spanish Reyes Magos style), gold with red velvet lining showing inside, coloured jewels (red, green, blue) and points topped with small balls, clearly different from a simple king's crown | — (el artista la coloca) |

| `gondolier` (gorro del Italiano) | magenta | a Venetian gondolier's straw boater hat (paglietta): low flat-topped golden-yellow straw crown, wide straight flat brim, a wide red ribbon band around the crown with two short ribbon tails hanging at the back, clearly different from a top hat or a beach sun hat | — (el artista lo coloca) |
| `scarf-italy` | magenta | a knitted football-style scarf in the colours of the Italian flag: wide blocks of green, white and red across its width, no crest, short fringes | a knitted Italian flag scarf (green, white and red blocks) wrapped around the dog's neck, ends hanging down the chest |
| `shirt-gondolier` | magenta | a gondolier's T-shirt with bold horizontal white and dark navy-blue stripes, round neck, short sleeves, shown flat from the front | a white and dark navy striped gondolier T-shirt covering the dog's chest and back, round neck below the head; paws, head and ears uncovered |
| `flag-italy` | magenta | a small hand-held Italian flag on a thin wooden stick, green, white and red vertical stripes in that order from the stick, gently waving | a small Italian flag on a stick held up by one of the dog's front paws, beside the body, not covering the face |
| `cockade-italy` (escarapela) | magenta | a round Italian tricolour cockade rosette, pleated ribbon in concentric rings: green outer ring, white middle ring, red centre, seen from the front, like the French cockade on a bicorne hat | — (el artista la pone en el sombrero de gondolero) |

Premios del Italiano (ficha D-20261208-premios-italiano, Gabriel 2026-12-09; escarapela: pregunta 11, 2026-12-12). Todos con el prompt A; el artista los coloca.

Bufandas de países (decisión del 2026-12-05; sustituyen a las de 8 colores): Argentina y España (castellano), Francia (francés), Cataluña (catalán). Gabriel ya ha pasado las imágenes al artista.

## Comprobaciones antes de entregar
1. La prenda suelta y la puesta son la misma (colores y dibujo).
2. En la edición, Atlas no ha cambiado: superponer con `atlas-sitting.png` y comprobar que solo cambia la prenda.
3. Después de recortar el fondo, pasar `python3 estudio/revisar_assets.py` (fondo transparente, tamaños).
