# Atlas sin foto con gorro — pendientes

Fotos de Atlas que todavía **no** tienen versión con gorro. Las imágenes base están en `poses/` (copia de `assets/`).

## Qué generar

7 poses × 8 gorros = **56 imágenes**, solo versión base (sin colores).

Gorros: `santa`, `bicorne`, `chef`, `party`, `pirate`, `tophat`, `viking`, `party-blue` (imagen del gorro en `assets/hats/<id>.png`).

| Pose | Original | Tamaño original | Lienzo final | Archivos a crear |
|---|---|---|---|---|
| happy | `poses/atlas-happy.png` | 640×344 | 680×504 | `assets/atlas-happy-<id>.png` |
| curious | `poses/atlas-curious.png` | 640×516 | 680×676 | `assets/atlas-curious-<id>.png` |
| worried | `poses/atlas-worried.png` | 640×357 | 680×517 | `assets/atlas-worried-<id>.png` |
| sad | `poses/atlas-sad.png` | 640×415 | 680×575 | `assets/atlas-sad-<id>.png` |
| verysad | `poses/atlas-verysad.png` | 640×560 | 680×720 | `assets/atlas-verysad-<id>.png` |
| celebrate | `poses/atlas-celebrate.png` | 539×640 | 579×800 | `assets/atlas-celebrate-<id>.png` |
| bone | `poses/atlas-bone.png` | 596×640 | 636×800 | `assets/atlas-bone-<id>.png` |

## Reglas

- Lienzo = original **+20 px a cada lado y +160 px arriba**. Atlas en la misma posición y tamaño, pegado en **x=20, y=160**. Fondo transparente.
- No cambiar el perro (ni color, ni pose, ni trazo): solo añadir el gorro.
- Subir a la rama `assets` (no a esta). Esta rama es solo la lista de trabajo.

## Fuera por ahora

- Gorra (`cap`), corona (`crown`) y casco de astronauta (`astro`): aparcados, no generar.
- Colores: no generar todavía para estas poses.
- Vídeos (`assets/video/`) y sus fotogramas (`atlas-rest-start/end.jpg`, `atlas-celebrate-start.jpg`, `atlas-sad-start.jpg`): sin gorro de momento.

## Lista completa

- **happy**: `atlas-happy-santa.png`, `atlas-happy-bicorne.png`, `atlas-happy-chef.png`, `atlas-happy-party.png`, `atlas-happy-pirate.png`, `atlas-happy-tophat.png`, `atlas-happy-viking.png`, `atlas-happy-party-blue.png`
- **curious**: `atlas-curious-santa.png`, `atlas-curious-bicorne.png`, `atlas-curious-chef.png`, `atlas-curious-party.png`, `atlas-curious-pirate.png`, `atlas-curious-tophat.png`, `atlas-curious-viking.png`, `atlas-curious-party-blue.png`
- **worried**: `atlas-worried-santa.png`, `atlas-worried-bicorne.png`, `atlas-worried-chef.png`, `atlas-worried-party.png`, `atlas-worried-pirate.png`, `atlas-worried-tophat.png`, `atlas-worried-viking.png`, `atlas-worried-party-blue.png`
- **sad**: `atlas-sad-santa.png`, `atlas-sad-bicorne.png`, `atlas-sad-chef.png`, `atlas-sad-party.png`, `atlas-sad-pirate.png`, `atlas-sad-tophat.png`, `atlas-sad-viking.png`, `atlas-sad-party-blue.png`
- **verysad**: `atlas-verysad-santa.png`, `atlas-verysad-bicorne.png`, `atlas-verysad-chef.png`, `atlas-verysad-party.png`, `atlas-verysad-pirate.png`, `atlas-verysad-tophat.png`, `atlas-verysad-viking.png`, `atlas-verysad-party-blue.png`
- **celebrate**: `atlas-celebrate-santa.png`, `atlas-celebrate-bicorne.png`, `atlas-celebrate-chef.png`, `atlas-celebrate-party.png`, `atlas-celebrate-pirate.png`, `atlas-celebrate-tophat.png`, `atlas-celebrate-viking.png`, `atlas-celebrate-party-blue.png`
- **bone**: `atlas-bone-santa.png`, `atlas-bone-bicorne.png`, `atlas-bone-chef.png`, `atlas-bone-party.png`, `atlas-bone-pirate.png`, `atlas-bone-tophat.png`, `atlas-bone-viking.png`, `atlas-bone-party-blue.png`
