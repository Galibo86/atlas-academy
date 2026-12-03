# Videos de Atlas — qué hay y cómo usarlos

## Nomenclatura

```
atlas-<pose>.mp4            Atlas sin gorro (original)
atlas-<pose>-<gorro>.mp4    Atlas con gorro
```

- **`<pose>`**: qué hace Atlas en el video.

  | pose | qué hace | duración |
  |---|---|---|
  | `rest` | acostado, apoya la cabeza y descansa | 2,4 s (58 cuadros) |
  | `celebrate` | festeja: salta y se acerca contento | 5,0 s (120 cuadros) |
  | `sad` | acostado, se tapa la cara con la pata | 2,0 s (49 cuadros) |

- **`<gorro>`**: el mismo id que en `assets/hats/<gorro>.png` y en `assets/atlas-<pose>-<gorro>.png`.

  | id | gorro |
  |---|---|
  | `santa` | Papá Noel |
  | `chef` | cocinero |
  | `viking` | casco vikingo |
  | `pirate` | sombrero pirata |
  | `bicorne` | bicornio (con escarapela) |
  | `tophat` | galera / chistera negra |
  | `party` | gorro de cumpleaños (multicolor) |
  | `party-blue` | gorro de cumpleaños azul |

  Si en el futuro hay colores, siguen la regla de las imágenes: `<gorro>-<color>` (p. ej. `santa-blue`).
  Colores: red, orange, yellow, green, lightblue, blue, purple, pink.

Ejemplo: `atlas-celebrate-pirate.mp4` = Atlas festejando con sombrero pirata.

## Formato

- MP4 H.264 (`yuv420p`, `faststart`): se reproduce en cualquier navegador.
- 24 cuadros por segundo, misma duración que el original. Pensados para reproducir **en bucle**.
- Fondo **blanco puro (255)** en todo el cuadro, también alrededor del perro (MP4 no admite transparencia).
  Al medirlo, decodificar con precisión (`-sws_flags accurate_rnd+full_chroma_int`): el decodificador rápido de ffmpeg/OpenCV muestra 253 aunque el video guarda blanco exacto. Solo queda un halo de 1-2 px pegado a los contornos, propio de la compresión MP4.

## Tamaño y cómo encajarlos (importante)

Los videos con gorro son **160 px más altos** que el original: se agregó una franja blanca arriba para que el gorro entre.
El perro está en **la misma posición y tamaño** que en el original, solo corrido 160 px hacia abajo.

| pose | original | con gorro | Atlas dentro del video con gorro |
|---|---|---|---|
| `rest` | 540×400 | **540×560** | x=0, y=160 |
| `celebrate` | 490×520 | **490×680** | x=0, y=160 |
| `sad` | 494×400 | **494×560** | x=0, y=160 |

Para cambiar de gorro sin que el perro salte en pantalla:
- **Opción A (recomendada):** usar siempre el video con gorro con el mismo tamaño de caja, y también para "sin gorro"
  mostrar el original con 160 px de margen arriba (por ejemplo `padding-top`).
- **Opción B:** dar al video con gorro una posición 160 px (en escala del video) más arriba que el original.

Ejemplo (HTML):

```html
<video src="assets/video/atlas-celebrate-santa.mp4" autoplay loop muted playsinline></video>
```

Para elegir el archivo desde el código:

```js
const videoAtlas = (pose, gorro) =>
  `assets/video/atlas-${pose}${gorro ? "-" + gorro : ""}.mp4`;
// videoAtlas("rest")           -> assets/video/atlas-rest.mp4
// videoAtlas("rest", "viking") -> assets/video/atlas-rest-viking.mp4
```

## Cómo se hacen

Agente AI-Studio (`src/ai_studio/video.py`): sigue la cabeza de Atlas cuadro a cuadro (OpenCV) y pega el gorro
con las mismas reglas que las fotos (tamaño según la cabeza, nunca debajo de las cejas, se inclina con la cabeza).
En video el gorro va al 85 % del tamaño de las fotos (aprobado por Gabriel).
Si alguno no pasa el OK artístico, ponerlo en `devolver/` con el motivo, como con las imágenes.
