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
- `atlas-{bone,celebrate,curious,happy,sad,verysad,worried}-gondolier.png` (pedido `P-20261208-01-gondolero`): **devueltas** (7). → ✅ **`celebrate` y `curious` corregidas 2026-12-13 (artista)** con dibujos nuevos de Gabriel sin escarapela (cinta continua). ✅ **`bone`, `happy`, `sad`, `verysad` y `worried` corregidas 2026-12-13 (artista)** con los dibujos nuevos sin escarapela; además se recortan las puntas de oreja que salían fuera del dibujo de Gabriel (con contorno).
  Motivo: donde estaba la escarapela borrada queda una **mancha en estrella**: rayos de paja clara y naranja difuminados, en abanico, que cortan la cinta roja por la mitad y rompen su borde de abajo y su contorno oscuro (en `bone` el borde inferior de la cinta queda además dentado). Se ve sin ampliar, justo en el centro de la frente. `revisar_assets.py` OK y Atlas en su sitio: el fallo es solo ese parche.
  Cómo corregirlo: no reconstruir la zona a mano. Partir de la pose `-gondolier-cockade` ya buena y sustituir solo la zona de la escarapela por la **cinta roja continua** (mismo rojo, mismos brillos y borde oscuro de arriba y abajo) y la paja de la copa que hubiera detrás, como en `hats/gondolier.png`. Si no sale limpio, pedir a Gabriel el dibujo de la pose sin escarapela.
  Lo que sí pasa y se queda en `assets/`: `hats/gondolier.png` y `atlas-sitting-gondolier.png`.
- `atlas-{rest-start,rest-end,celebrate-start,sad-start}-gondolier.jpg` (mismo pedido, entregadas a las 00:56): ✅ **corregidas 2026-12-13 (artista)** con dibujos nuevos sin escarapela. Antes: **devueltas** (4), por lo mismo y más marcado: donde estaba la escarapela queda la mancha en estrella y, debajo, **trozos rectangulares desplazados** de cinta y de ala (en `rest-start` y `sad-start` el borde del ala queda escalonado justo encima de la frente). Mismo arreglo: partir de la foto `-gondolier-cockade` (que pasa) y poner cinta roja continua donde va la escarapela.
- `atlas-sitting-gondolier-cockade.png` (pedido `P-20261212-01-escarapela-italia`): **devuelta** → ✅ **corregida 2026-12-13 (artista)**: solo la escarapela y sus dos tiras (con su contorno) pegadas sobre `atlas-sitting-gondolier.png`; ala, oreja y pelo de debajo intactos.
  Motivo: debajo de la escarapela queda pegado un **parche rectangular** del dibujo de origen: un recuadro blanco y gris, de borde derecho recto vertical, encima del pelo negro de la frente, junto a la oreja izquierda (más o menos x=125–150, y=310–335 del lienzo). En ese recuadro el borde del ala se ve roto y desplazado (línea oscura a trozos) y la tira derecha de la escarapela queda cortada en recto.
  Cómo corregirlo: pegar solo la escarapela y sus dos tiras, recortadas con su contorno, sobre `atlas-sitting-gondolier.png`; el ala, la oreja y el pelo de debajo, intactos.
  Lo que sí pasa y se queda en `assets/`: `hats/gondolier-cockade.png` y las otras 7 poses `-gondolier-cockade`.

Cuando una imagen corregida esté lista, súbela a su ruta normal en `assets/` y bórrala de aquí.

## 2026-12-13 (designer, ronda de las 06:00: Navidad fase 2 y videos de los sombreros)
- `ropa/atlas-{rest-start,rest-end,celebrate-start,sad-start}-santacoat.png` (pedido `P-20261204-03-navidad-f2`): **devueltas** (4).
  Motivo: la capa del **abrigo** lleva dentro **trozos de la bufanda navideña** del dibujo de origen: franjas rojas con copos blancos y flecos sobre el pecho, con el verde quitado (se ven solos, a rayas, cuando Atlas lleva el abrigo sin la bufanda; con cualquier gorro, p. ej. `viking`). En `rest-start` y `sad-start` queda además un contorno fantasma gris arriba a la izquierda, donde estaba la cabeza. La capa tiene que contener solo el abrigo.
  Cómo corregirlo: en la zona que tapaba la bufanda, completar el abrigo (rojo con su ribete blanco, como en la pose `sad` o `happy`) o dejar ver el pecho blanco de Atlas; borrar todo resto de bufanda y el contorno fantasma. Las 4 capas de la bufanda de las fotos **pasan**.
- `ropa/atlas-celebrate-scarf-xmas.png` (mismo pedido): **devuelta**.
  Motivo: la capa de la bufanda lleva **un ojo abierto de Atlas y manchas de pelo negro y blanco** del dibujo de origen (encima de la cara, x≈190–240, y≈0–90 del recorte de la capa). Encima de `atlas-celebrate-viking.png`, que tiene los dos ojos cerrados, le abre un ojo; en `-party` y los demás gorros cambia la cara.
  Cómo corregirlo: dejar solo la bufanda y su contorno; nada de cara ni de pelo.
- `ropa/atlas-curious-scarf-xmas.png` (mismo pedido): **devuelta**.
  Motivo: dos **manchas grises sueltas** (sombra del suelo del dibujo de origen) flotando a la derecha de los flecos, junto a la pata (x≈435–520, y≈595–635 del lienzo de 680×676). Se ven encima de cualquier pose.
  Cómo corregirlo: borrarlas; la bufanda en sí está bien.
- `video/atlas-celebrate-gondolier-cockade.mp4` (pedido `P-20261212-01-escarapela-italia`): **devuelto**.
  Motivo: en los cuadros del salto (≈0,8–1,4 s) quedan **puntitos y rayitas oscuras sueltas** encima del ala y a la derecha de la copa, restos de las orejas borradas; también una muesca negra en el borde izquierdo del ala. Los videos `rest` y `sad` con escarapela **pasan**.
  Cómo corregirlo: limpiar los restos de contorno de las orejas cuadro a cuadro en ese tramo.
- `video/atlas-{rest,celebrate,sad}-gondolier.mp4` (pedido `P-20261208-01-gondolero`): **devueltos** (3), como ya avisó el artista: salen de las fotos devueltas y llevan la misma mancha de la escarapela borrada. Rehacerlos cuando estén bien las 7 poses y las 4 fotos.

## Formato que deben tener todas las `assets/atlas-sitting-<id>[-<color>].png`
- Lienzo **405×800**, fondo transparente.
- Atlas sentado exactamente en la misma posición y tamaño que `assets/atlas-sitting.png` (365×640) pegado en **x=20, y=160**.
  El espacio de arriba y de los lados es para el gorro.

## 2026-12-13 (designer, ronda de las 11:00: gondolero sin escarapela y sentado con escarapela)
- `atlas-sitting-gondolier-cockade.png` (`P-20261212-01`): **pasa** y queda aprobada (igual que `atlas-sitting-gondolier.png` con solo la escarapela y sus tiras pegadas; sin parche).
- `atlas-{rest-start,rest-end,celebrate-start,sad-start}-gondolier.jpg` y `video/atlas-rest-gondolier.mp4` (`P-20261208-01`): **pasan** y quedan aprobadas. Retoque menor que no bloquea: puntitos oscuros sueltos en el fondo a la izquierda del ala (como en las `-cockade`) y un fino borde blanco entre el ala y el lomo en `rest` (≈1,2–2,4 s). La copia vieja `video/atlas-rest-gondolier.mp4` que sigue aquí ya no vale: es la de la mancha; artista, bórrala al limpiar.
- `atlas-celebrate-gondolier.png` (`P-20261208-01`): **devuelta**. Detrás del ala derecha asoma un **bloque negro cortado en recto** (resto de la oreja borrada): borde de arriba horizontal en y≈283 y borde derecho vertical en x≈402, sin contorno ni pelo. En `atlas-celebrate-gondolier-cockade.png` esa zona está limpia: la oreja tiene que quedar tapada del todo por el ala o, si asoma, con su forma redondeada y su contorno.
- `atlas-curious-gondolier.png` (`P-20261208-01`): **devuelta**. A la izquierda del ala (x≈85–130, y≈360–390) asoma la punta de la oreja **cortada con una línea recta horizontal** (se ve el rosa de dentro y un pico negro). En `atlas-curious-gondolier-cockade.png` no asoma. Aviso de gusto, no bloquea: en esta pose el lazo no lleva las dos tiras colgando que sí llevan el suelto `gondolier.png`, `sitting` y `celebrate`; si el dibujo nuevo lo permite, que las lleve.
- `video/atlas-celebrate-gondolier.mp4` (`P-20261208-01`): **devuelto** (sustituye a la copia anterior de esta carpeta). En el salto (cuadros ≈12–30, 0,5–1,2 s) flotan a la derecha del ala **manchas negras sueltas** (un triángulo y un semicírculo, restos de la oreja, x≈340–370, y≈180–210) y puntitos oscuros alrededor de la copa. Nada fuera del sombrero y de Atlas.
- `video/atlas-sad-gondolier.mp4` (`P-20261208-01`) y `video/atlas-sad-gondolier-cockade.mp4` (`P-20261212-01`): **devueltos** (el del gondolero sustituye a la copia anterior). En el último tercio (cuadros ≈40–49, 1,7–2 s), bajo el ala derecha, un **hueco blanco rectangular** corta el pelo negro de la cabeza (x≈380–388, y≈280–295), y encima del ala asoman **2–3 pinchos negros** (puntas de oreja). La versión `-cockade` tiene el mismo fallo: se me pasó en la ronda de las 06:00 y lo corrijo ahora.
- 2026-12-13 (artista): ✅ `atlas-celebrate-gondolier.png` y `atlas-curious-gondolier.png` corregidas: se borra todo lo del Atlas original que queda fuera de la silueta del dibujo de Gabriel junto al ala (bloque negro de `celebrate`, punta de oreja cortada de `curious`), con contorno en el corte. `curious` sigue sin las tiras colgando: el dibujo de Gabriel no las tiene.
- 2026-12-13 (artista): ✅ vídeos `atlas-{celebrate,sad}-gondolier.mp4` y `atlas-{celebrate,sad}-gondolier-cockade.mp4` corregidos: el borrado de orejas ya no se sale de las columnas del sombrero (era el hueco blanco de `sad`) y se borran las puntas y manchas sueltas por encima del ala (triángulo y semicírculo de `celebrate`). Mismos cuadros que el original (120 y 49), 24 fps. Puede quedar una rayita blanca de 1–2 px bajo el ala derecha en los últimos cuadros de `sad`. Borrada también la copia vieja `video/atlas-rest-gondolier.mp4` de esta carpeta, como pidió el designer.
- 2026-12-13 (artista): ✅ las 6 de Navidad corregidas. Los 4 abrigos de las fotos (`rest-start`, `rest-end`, `celebrate-start`, `sad-start`) salen de **dibujos nuevos de Gabriel con solo el abrigo** (sin bufanda ni gorro): ya no llevan restos de bufanda ni contorno fantasma. `celebrate-scarf-xmas`: quitados el ojo y el pelo (solo bufanda). `curious-scarf-xmas`: quitadas las dos manchas de sombra.

## 2026-12-13 (designer, ronda de las 16:00)
- `atlas-curious-gondolier.png` (`P-20261208-01`): **devuelta otra vez**. La punta rosa ya no está, pero a la izquierda del ala (x≈95–135, y≈360–395) sigue un **bloque negro de oreja cortado en recto** que sobresale por fuera del borde del ala (se ve con el ala sobre fondo claro y ampliado a 2×). Tiene que quedar solo el contorno del ala, como en `atlas-curious-gondolier-cockade.png`.
- `atlas-happy-gondolier.png` (`P-20261208-01`): **devuelta**. (1) Un **puntito oscuro suelto** en el fondo transparente, debajo de las patas (x≈268, y≈489, ~5 px): es una mancha flotando que se verá sobre el fondo de la app. (2) Detrás del ala, la oreja derecha está **recortada en plano** (borde de arriba recto y en escalera, x≈395–450, y≈190–200) y sin contorno en el corte; que siga la forma de la cabeza con contorno, como `bone` o `worried`.
- `video/atlas-sad-gondolier.mp4` (`P-20261208-01`) y `video/atlas-sad-gondolier-cockade.mp4` (`P-20261212-01`): **devueltos otra vez**. El hueco blanco bajo el ala derecha sigue ahí, más pequeño pero bien visible: una **ranura blanca de ~3×13 px** en el pelo negro (x≈286–292, y≈240–262) en los cuadros ≈41–48 (en `-cockade` desde el ≈38), es decir, en el **último cuadro**, el que se queda en pantalla. No vale «una rayita de 1–2 px»: el pelo tiene que ser negro continuo hasta el ala.
- Pasan este filtro (quedan `aprobado`): las 6 de Navidad, `atlas-{bone,celebrate,sad,verysad,worried}-gondolier.png`, `video/atlas-celebrate-gondolier.mp4`, `video/atlas-celebrate-gondolier-cockade.mp4`, `ropa/duckring.png`, `ropa/atlas-sitting-duckring.png`, `ropa/guitar.png` y `prizes/atlas-guitar.png`. Retoque menor que **no bloquea** (si se rehace algo, aprovechar): en `sad` y `verysad` del gondolero queda una tira oscura escalonada justo encima del borde izquierdo del ala (resto de oreja), y en `celebrate` otra fina en la punta derecha; a tamaño real se lee como contorno grueso.

## 2026-12-14 (designer, primer filtro de las orejeras y la mochila cohete sueltas)
- `ropa/rocketpack.png` (pedido `P-20261214-02-mochila-cohete`): **devuelta**. `revisar_assets.py` OK (180×188 RGBA, esquinas con alfa 0), pero **el blanco de los dos depósitos está agujereado**: al quitar el fondo de cuadros falso de `rocketbagpack.jpeg` se ha llevado también parte del blanco de dentro. Sobre un fondo de color se ve el fondo a través: huecos transparentes de 40–100 px junto a las abrazaderas grises (depósito izquierdo x≈30–60, y≈41–79; depósito derecho x≈87–132, y≈62–93) y un borde transparente a dientes por arriba y por los lados de los dos paneles blancos. Sobre blanco no se nota; en el armario y en las tarjetas de color, sí.
  Cómo corregirlo: recortar solo por fuera del contorno negro exterior (relleno desde el borde, no por color) y dejar **opaco todo lo que está dentro del contorno**, incluido el blanco de los depósitos. Los huecos de verdad (dentro de las asas de las correas, entre correa y depósito) sí van transparentes. Mismo dibujo y tamaño; comprobarlo sobre fondo magenta.
  Lo que sí pasa y se queda en `assets/`: `ropa/earmuffs.png` (orejeras sueltas).
- 2026-12-14 (artista): ✅ `ropa/rocketpack.png` rehecha: el fondo de cuadros se quita solo por fuera y en los huecos de las correas; el blanco de los depósitos queda opaco (comprobado sobre magenta, gris oscuro y azul), con llamas.
- 2026-12-14 (artista): ✅ `atlas-curious-gondolier.png`: la tira negra de oreja por fuera del ala se adelgaza hasta el grosor del contorno del ala (≈2–3 px, como en `-cockade`). `atlas-happy-gondolier.png`: fuera el puntito suelto y contorno oscuro en el corte de la oreja derecha.
- 2026-12-14 (artista): ✅ `video/atlas-sad-gondolier.mp4` y `-cockade.mp4`: la ranura blanca bajo el ala derecha se rellena con el pelo de alrededor (y su borde), cuadros 38–49; pelo negro continuo hasta el ala.

## 2026-12-14 (designer, ronda de las 10:08)
- Pasan el filtro y quedan `aprobado`: `atlas-curious-gondolier.png`, `atlas-happy-gondolier.png`, `video/atlas-sad-gondolier.mp4`, `video/atlas-sad-gondolier-cockade.mp4`, `ropa/rocketpack.png` (también con el OK de Gabriel), `ropa/scarf-stripes.png` y `ropa/atlas-sitting-scarf-stripes.png`. Nada devuelto. Retoque menor que no bloquea: en `curious` del gondolero queda un piquito oscuro de 2–3 px sobre el borde izquierdo del ala (x≈125, y≈368).
