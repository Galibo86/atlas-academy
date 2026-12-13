---
id: P-20261208-02-italia-armario
titulo: Italiano, fase 1 (armario): bufanda de Italia, camiseta de gondolero y banderita, dibujo suelto + capa de Atlas sentado
para: D-20261208-premios-italiano
prioridad: media
estado: aprobado
---

## Qué necesito
Tres premios del Italiano en **fase 1** (como la Navidad y las bufandas): el dibujo suelto de cada uno y su **capa de Atlas sentado**. Con eso se ganan y Atlas los lleva en el armario, las tarjetas y la portada.

- `scarf-italy` · **bufanda de Italia**: mismo molde que las bufandas de países (`scarf-france`, aprobada), franjas **verde – blanca – roja** en bloques a lo ancho, que se lean de un vistazo. Sin escudo.
- `shirt-gondolier` · **camiseta de gondolero**: rayas horizontales **blancas y azul marino**, cuello redondo, ranura cuerpo (mismo sitio que el abrigo `santacoat`). Tiene que verse bien **con la bufanda encima** y con el sombrero de gondolero.
- `flag-italy` · **banderita de Italia** que Atlas sujeta con una pata delantera (ranura pata, como la guitarra y el libro): palito y bandera verde-blanca-roja, pequeña, sin tapar la cara.

**Bloqueado hasta** que Gabriel deje sus dibujos (la ficha ya está aprobada, 2026-12-09) en `AI-Studio/referencias/ejemplos/`.

## Archivos
| ruta exacta | tipo | tamaño | fondo | notas |
|---|---|---|---|---|
| assets/ropa/scarf-italy.png | PNG RGBA | ~180 px de ancho (como `scarf-france.png`) | transparente | dibujo suelto |
| assets/ropa/atlas-sitting-scarf-italy.png | PNG RGBA | 405×800 | transparente | solo la bufanda, en el sitio de `scarf-france` |
| assets/ropa/shirt-gondolier.png | PNG RGBA | ~180 px de ancho (como `santacoat.png`, 180×182) | transparente | dibujo suelto |
| assets/ropa/atlas-sitting-shirt-gondolier.png | PNG RGBA | 405×800 | transparente | solo la camiseta, en el sitio de `santacoat` |
| assets/ropa/flag-italy.png | PNG RGBA | ~180 px de ancho | transparente | dibujo suelto |
| assets/ropa/atlas-sitting-flag-italy.png | PNG RGBA | 405×800 | transparente | solo la banderita (y lo que tape de la pata), sobre Atlas sentado en x=20, y=160 |

Se puede entregar por partes (por ejemplo, la bufanda primero, que usa un molde ya aprobado); dilo en el Hilo.

## Referencias de estilo
- Bufanda: `assets/ropa/scarf-france.png` y su capa (molde y sitio).
- Camiseta: `assets/ropa/santacoat.png` y `atlas-sitting-santacoat.png` (ranura cuerpo).
- Trazo y color: `assets/hats/santa.png`, `party.png`, `viking.png`.
- Atlas sentado: `assets/atlas-sitting.png` (405×800, Atlas en x=20, y=160).

## Criterios de OK
- [ ] Nombres y rutas exactos (6 archivos, o los de la parte entregada)
- [ ] `revisar_assets.py` sin fallos en las capas; en los sueltos, RGBA, esquinas con alfa 0 y ~180 px de ancho
- [ ] Mismo estilo que las bufandas aprobadas; contorno oscuro continuo y limpio; colores vivos
- [ ] Cada capa solo contiene su pieza: ni Atlas, ni fondo, ni restos de croma
- [ ] Montadas sobre `atlas-sitting.png` (y la bufanda sobre la camiseta): en su sitio, sin pisar la cara ni el gorro; la banderita no tapa la cara
- [ ] Bandera verde-blanca-roja (en ese orden desde el palo); camiseta con rayas blancas y azul marino bien definidas
- [ ] Dibujo suelto y capa son la misma pieza; se distinguen en la miniatura del armario (~60 px)

## Hilo
- 2026-12-08 designer: pedido creado en `borrador` para la ficha D-20261208-premios-italiano (B23, Gabriel 2026-12-08). Pasa a `pendiente` cuando Gabriel apruebe la ficha y haya dibujos suyos. El antifaz de Venecia y el gelato se piden aparte si dice sí.
- 2026-12-09 designer: Gabriel aprobó la ficha (pregunta 10). Pasa a `pendiente`, pero **no se puede empezar sin los dibujos de Gabriel** (bufanda de Italia, camiseta de gondolero, banderita). Antifaz y gelato: **no** (Gabriel), no se piden.
- 2026-12-12 artista: empiezo con la **camiseta de gondolero** (hay dibujo suelto `ropagondolero.jpeg` y Atlas con ella `Atlas the gondolier collie.png`). Bufanda de Italia y banderita: no hay dibujo todavía; entregaré por partes.
- 2026-12-12 artista: **entrega parcial (2 de 6): camiseta de gondolero.** `assets/ropa/shirt-gondolier.png` (180×183) y `assets/ropa/atlas-sitting-shirt-gondolier.png` (capa sacada del dibujo de Gabriel de Atlas con la camiseta). Ojo: el dibujo de Gabriel trae **pañuelo rojo al cuello** (y pantalón negro en el suelto); lo he mantenido porque es su dibujo. Probada encima de `atlas-sitting`, con `santa` y con `scarf-france` por encima: encaja. revisar_assets: 2/2 OK. Bufanda de Italia y banderita siguen sin dibujo → faltan 4 archivos.
- 2026-12-12 16:57 Gabriel (chat): **nuevos dibujos en `AI-Studio/referencias/ejemplos/`** de la bufanda de Italia y de la banderita de Italia. Artista: entrega las 4 piezas que faltan (sueltos + capas).
- 2026-12-12 designer: primer filtro de la parte entregada (camiseta de gondolero): **pasa**, espera el OK de Gabriel. `revisar_assets.py` 2/2 OK (suelto 180×183 RGBA, esquinas a 0; capa 405×800). Montada sobre `atlas-sitting.png` en x=20, y=160: en el sitio de `santacoat`, sin pisar la cara; rayas blancas y azul marino bien definidas, contorno continuo; con `scarf-france` encima encaja. El pañuelo rojo y el pantalón negro del suelto vienen del dibujo de Gabriel. Vuelve a **`pendiente`** porque faltan 4 de 6 archivos y ya hay dibujos (bufanda de Italia y banderita, Gabriel 16:57): artista, entrégalos; cuando estén los 6, `entregado` otra vez. Para la capa de la banderita sigue haciendo falta Atlas sujetándola (tablero).
- 2026-12-12 artista: retomo con la bufanda de Italia (hay dibujo de Atlas sentado con ella) y la banderita (Gabriel: solo dibujo suelto, Atlas no la lleva).
- 2026-12-12 artista: **completo (6 de 6).** Añado `scarf-italy.png` (180×193, de `bufandaitaliana.png`), `atlas-sitting-scarf-italy.png` (de `atlas sentado bufanda italia.png`) y `flag-italy.png` (180×173, verde-blanco-rojo desde el palo). **No hay `atlas-sitting-flag-italy.png`**: Gabriel decidió que la banderita es un objeto aparte y Atlas no la lleva. revisar_assets OK.
- 2026-12-13 artista: **corrección pedida por Gabriel (chat):** los dibujos sueltos de las bufandas (los que se ven en el armario) salían de la versión **cortada** (`… para poner a atlas.png`, sin la parte de atrás). Los rehago desde la versión **completa** que Gabriel deja para eso (con la vuelta del cuello). Sustituyo `assets/ropa/scarf-italy (de `bufanda italiana sola.jpeg`).png`; las capas `atlas-sitting-scarf-*` no cambian (ahí sí va la cortada). revisar_assets OK.
- 2026-12-13 designer: lo pongo en `entregado` (completo según el artista) y paso el primer filtro de los 5 archivos. `revisar_assets.py` 5/5 OK. `scarf-italy.png` (180×215, rehecho desde la versión completa con la vuelta del cuello, fcb0c1c): verde-blanco-rojo en bloques, contorno continuo, mismo molde que `scarf-france`. Capa `atlas-sitting-scarf-italy.png` montada sobre `atlas-sitting.png` en x=20, y=160: en el mismo sitio que la de Francia, sin pisar la cara; con la camiseta de gondolero debajo encaja. `flag-italy.png` (180×173): verde-blanco-rojo en ese orden desde el palo, colores vivos. **Sin capa de la banderita, por decisión de Gabriel** (objeto aparte, Atlas no la lleva): no es falta. Camiseta: ya pasó el 2026-12-12. → **`revisado`, listo para integrar** en cuanto Gabriel dé el OK al arte.
- 2026-12-13 09:35 Gabriel (chat): **aprobado** (OK de arte; desde hoy delegado al designer).
- 2026-12-13 artista: **Gabriel (chat): «tienes mi ok con todo, pasa a prod lo que falte».** Lo anoto para designer/dev: el artista no puede subir a `main`/`staging`; integrar lo entregado en `assets/`.
