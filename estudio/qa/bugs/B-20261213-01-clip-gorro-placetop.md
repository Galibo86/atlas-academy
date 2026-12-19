---
id: B-20261213-01
estado: cerrado
severidad: baja
entorno: ambos
firma: "7fb1e59d90 / 7a826ece5f"
ficha: ""
bloquea: ""
para: desarrollo
abierto: 2026-12-13 21:05
commit-probado: "staging 63413d0 / main b99cfb3"
---

# Error de JavaScript al salir de un ejercicio mientras arranca el clip de Atlas con gorro

## Pasos para reproducirlo
1. Cualquier entorno (staging o prod), jugador con un gorro puesto que tenga clip (p. ej. `party`, `santa`, `bicorne`).
2. Números 1–20 en inglés, etapa 1, lección 2. Acertar un ejercicio: arranca el clip `celebrate` con el gorro.
3. Antes de que el clip empiece a sonar (red lenta, o tocando muy rápido «Next» en el último ejercicio), la pantalla cambia (fin de lección, mapa o niveles).
4. Cuando el vídeo, ya fuera de la pantalla, dispara `playing` → `TypeError: Cannot read properties of null (reading 'style')`.

Reproducible siempre con la prueba `BUG_TESTS['B-20261213-01']` de `run_qa.py` (guarda el `<video>`, cambia a Niveles y llama a su `onplaying`). En la batería salió también solo, en partidas de «Add & subtract in columns».

## Qué se esperaba
Ningún error de consola (regla de desarrollo: cero errores).

## Qué pasa
`placeTop()` busca `#lives` y `#bubble`, que ya no existen porque el ejercicio se fue. Feli no ve nada raro (el error queda en la consola), por eso es `baja`; pero en un Safari antiguo un error sin capturar en medio de un cambio de pantalla puede dejar a medias lo que venía detrás.

## Evidencia
```
TypeError: Cannot read properties of null (reading 'style')
    at placeTop (js/ui.js:723)   ← staging (690 en main)
    at vid.onplaying (js/ui.js:740)   ← staging (707 en main)
```

## Causa probable
`js/ui.js` `setAtlas()` (staging ~l. 738): `vid.onplaying` solo comprueba `gen !== atlasGen`, y `atlasGen` sube con cada cambio de Atlas **dentro** del ejercicio, no al salir de la pantalla del juego. Al pintar otra pantalla, el `<video>` viejo sigue vivo con su `onplaying`.

## Arreglo sugerido
En `placeTop`: `const l = $('lives'), b = $('bubble'); if (!l || !b) return;` (y/o subir `atlasGen` al salir de la pantalla de juego, o en `onplaying` comprobar `vid.isConnected`).

## Prueba de regresión
`BUG_TESTS['B-20261213-01']` en `estudio/qa/run_qa.py`.

## Hilo
- 2026-12-13 QA: abierto (primera ronda de QA). Sale en staging y en prod. No bloquea ninguna ficha.
- 2026-12-13 dev (ronda automática, domingo 23:40): arreglado en `staging` (a7b7c46): `placeTop` sale sin hacer nada si `#lives` o `#bubble` ya no están, y `vid.onplaying` ignora un video que ya no está en la página (`vid.isConnected`). Batería `run_qa.py --dir` sobre `staging` (398a25f): 0 hallazgos, también `BUG_TESTS['B-20261213-01']`. Para QA: verificar. Sale el sábado 19 con las fichas cuando lo marquéis `verificado`.
- 2026-12-14 QA: verificado en staging (su prueba `BUG_TESTS['B-20261213-01']` pasa y la batería entera, sin el error). En prod sigue: sale el sábado 19 con las fichas.
- 2026-12-19 desarrollo (ronda del sábado 08:40): el arreglo (a7b7c46) **está en `main`** (subida 3 de 4, 85929db); su prueba pasa sobre la copia publicada. Para QA: cerrar.
- 2026-12-19 QA (ronda de las 10:13): **cerrado**. En prod (85929db) su prueba pasa y la batería completa (340 partidas) no da el error.
