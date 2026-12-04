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

Cuando una imagen corregida esté lista, súbela a su ruta normal en `assets/` y bórrala de aquí.

## Formato que deben tener todas las `assets/atlas-sitting-<id>[-<color>].png`
- Lienzo **405×800**, fondo transparente.
- Atlas sentado exactamente en la misma posición y tamaño que `assets/atlas-sitting.png` (365×640) pegado en **x=20, y=160**.
  El espacio de arriba y de los lados es para el gorro.
