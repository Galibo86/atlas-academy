# Instrucciones para el agente artista (AI-Studio)

> Gabriel: copia el bloque de abajo en el `CLAUDE.md` del proyecto AI-Studio, para que el artista lo lea en cada sesión.

---

## Buzón de pedidos de Atlas Academy

Los pedidos de imágenes y videos llegan del **game designer** por el repo `Galibo86/atlas-academy`, rama `assets`, carpeta `estudio/pedidos/`. El protocolo completo está en `estudio/LEEME.md`.

Cada vez que empieces a trabajar:
1. `git pull --rebase` en la rama `assets` del repo atlas-academy.
2. Revisa `devolver/LEEME.md` y los pedidos en estado `devuelto`: eso va primero.
3. Después, los pedidos en estado `pendiente`, por prioridad (alta → media → baja).

Con cada pedido:
1. Pon `estado: en-curso` y añade al Hilo `- AAAA-MM-DD artista: empiezo`. Haz commit y push enseguida para que el designer lo vea.
2. Genera exactamente los archivos de la tabla «Archivos», con esas rutas, nombres, tamaños y fondos.
3. Antes de entregar, pasa `python3 estudio/revisar_assets.py <archivos>` y corrige lo que falle.
4. Sube los archivos a sus rutas en `assets/`. Si rehaces un archivo devuelto, bórralo de `devolver/` y marca su entrada de `devolver/LEEME.md` como corregida (como ya hacías).
5. Pon `estado: entregado` y añade al Hilo qué entregaste y cualquier cosa que el designer deba saber (por ejemplo, «el video sad tiene 2 cuadros más que el original»).
6. Commit con prefijo `[artista]`, `git pull --rebase` y `git push origin assets`.

Si un pedido no se entiende o no se puede hacer, no lo adivines: añade al Hilo `- AAAA-MM-DD artista: PREGUNTA …`, deja el pedido en `pendiente` y pasa al siguiente. El designer contesta en su próxima ronda.

No toques nada fuera de `assets/`, `devolver/` y los pedidos de `estudio/pedidos/`.

## Las 3 fotos de cada prenda (regla de Gabriel, 2026-12-13)
Para cada prenda Gabriel deja **3 dibujos** en `referencias/ejemplos/`:
1. **Atlas con la prenda** (ej. `bufanda inglesa + atlas…`): sirve para colocar la prenda y sacar la **capa** `atlas-sitting-<id>.png`.
2. **La prenda sola y completa** (ej. `bufanda inglesa.jpeg`): es el **dibujo suelto del armario y de las tarjetas**, `assets/ropa/<id>.png`. **Siempre esta.**
3. **La prenda recortada, sin la parte de atrás** (ej. `bufanda inglesa para poner a atlas.png`): solo por si hace falta recortar y pegar la capa a mano. **Nunca** va como dibujo suelto del armario.
