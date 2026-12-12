# Devolver — no pasan el OK artístico

Imágenes que **no** se usan en la app. El agente de imágenes debe revisar esta carpeta y regenerarlas.

## 2026-12-02
- `hats/bicorne-<color>.png` y `atlas-sitting-bicorne-<color>.png`
- `hats/tophat-<color>.png` y `atlas-sitting-tophat-<color>.png`

Motivo: colores apagados y oscuros (pink parece granate, red parece marrón). Deben ser tan vivos y saturados
como party / pirate / santa / viking. Las versiones base (`bicorne.png` con la escarapela francesa y `tophat.png` negra) sí valen.

**Corregidas por el agente (2026-12-02):** colores vivos (saturación alta) y formato 405×800; ya están en `assets/`.

## 2026-12-02 (2ª revisión)
- Bicornio de colores: **aprobado**, se queda en `assets/`.
- `hats/tophat-<color>.png` y `atlas-sitting-tophat-<color>.png`: **devueltas otra vez**.
  Motivo: el contorno negro sale roto, a puntos y con dientes de sierra (se ve sobre todo en el ala y el borde de arriba).
  Debe ser una línea negra continua y limpia, como en `tophat.png` y en el bicornio. Los colores ya están bien.
  **Corregidas por el artista (2026-12-04):** el contorno se conserva con transición gradual y pintado a 4x; línea negra continua. Ya están en `assets/` (`revisar_assets.py`: 16/16 OK).
  **Primer filtro del designer (2026-12-04):** 16/16 OK técnico; contorno continuo en ala y borde de arriba (visto ampliado), colores iguales de vivos que el bicornio aprobado, chistera en el mismo sitio que `atlas-sitting-tophat.png`. Espera el OK de Gabriel.

## 2026-12-12 (designer, primer filtro del gondolero)
- `atlas-sitting-gondolier.png` (pedido `P-20261208-01-gondolero`): **devuelta** → ✅ **corregida 2026-12-12 (artista)**: sombrero recortado en un lienzo más ancho (recupera la punta del ala con su contorno) y reducido un 6 % alrededor de la cinta; el ala queda a 11 px del borde izquierdo.
  Motivo: el ala izquierda del sombrero se sale del lienzo. Toca el borde izquierdo (x=0) entre y=382 y y=399: la punta del ala queda cortada en recto y pierde ahí el contorno oscuro (unos 18 px). El resto está bien: Atlas en x=20, y=160, sombrero encima de las cejas, inclinado con la cabeza.
  Cómo corregirlo: reduce el sombrero un 4-5 % (o súbelo/gíralo un poco con la cabeza) para que toda el ala, con su contorno, quede al menos a 4 px del borde. Sin cambiar a Atlas ni el dibujo de Gabriel.
- `hats/gondolier.png` (suelto) pasa el filtro y se queda en `assets/`.

## 2026-12-13 (designer, primer filtro del gondolero y de la escarapela)
- `atlas-{bone,celebrate,curious,happy,sad,verysad,worried}-gondolier.png` (pedido `P-20261208-01-gondolero`): **devueltas** (7).
  Motivo: donde estaba la escarapela borrada queda una **mancha en estrella**: rayos de paja clara y naranja difuminados, en abanico, que cortan la cinta roja por la mitad y rompen su borde de abajo y su contorno oscuro (en `bone` el borde inferior de la cinta queda además dentado). Se ve sin ampliar, justo en el centro de la frente. `revisar_assets.py` OK y Atlas en su sitio: el fallo es solo ese parche.
  Cómo corregirlo: no reconstruir la zona a mano. Partir de la pose `-gondolier-cockade` ya buena y sustituir solo la zona de la escarapela por la **cinta roja continua** (mismo rojo, mismos brillos y borde oscuro de arriba y abajo) y la paja de la copa que hubiera detrás, como en `hats/gondolier.png`. Si no sale limpio, pedir a Gabriel el dibujo de la pose sin escarapela.
  Lo que sí pasa y se queda en `assets/`: `hats/gondolier.png` y `atlas-sitting-gondolier.png`.
- `atlas-{rest-start,rest-end,celebrate-start,sad-start}-gondolier.jpg` (mismo pedido, entregadas a las 00:56): **devueltas** (4), por lo mismo y más marcado: donde estaba la escarapela queda la mancha en estrella y, debajo, **trozos rectangulares desplazados** de cinta y de ala (en `rest-start` y `sad-start` el borde del ala queda escalonado justo encima de la frente). Mismo arreglo: partir de la foto `-gondolier-cockade` (que pasa) y poner cinta roja continua donde va la escarapela.
- `atlas-sitting-gondolier-cockade.png` (pedido `P-20261212-01-escarapela-italia`): **devuelta**.
  Motivo: debajo de la escarapela queda pegado un **parche rectangular** del dibujo de origen: un recuadro blanco y gris, de borde derecho recto vertical, encima del pelo negro de la frente, junto a la oreja izquierda (más o menos x=125–150, y=310–335 del lienzo). En ese recuadro el borde del ala se ve roto y desplazado (línea oscura a trozos) y la tira derecha de la escarapela queda cortada en recto.
  Cómo corregirlo: pegar solo la escarapela y sus dos tiras, recortadas con su contorno, sobre `atlas-sitting-gondolier.png`; el ala, la oreja y el pelo de debajo, intactos.
  Lo que sí pasa y se queda en `assets/`: `hats/gondolier-cockade.png` y las otras 7 poses `-gondolier-cockade`.

Cuando una imagen corregida esté lista, súbela a su ruta normal en `assets/` y bórrala de aquí.

## Formato que deben tener todas las `assets/atlas-sitting-<id>[-<color>].png`
- Lienzo **405×800**, fondo transparente.
- Atlas sentado exactamente en la misma posición y tamaño que `assets/atlas-sitting.png` (365×640) pegado en **x=20, y=160**.
  El espacio de arriba y de los lados es para el gorro.
