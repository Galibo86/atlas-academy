---
id: B-20261215-02
estado: abierto
severidad: baja
entorno: ambos
firma: ""
ficha: ""
bloquea: ""
para: designer
abierto: 2026-12-15 10:50
commit-probado: "staging ae82d57 / main b99cfb3"
---

# Salir de la lección después de fallar devuelve los huesos y la palabra cuenta como perfecta (¿es a propósito?)

## Pasos para reproducirlo
1. Prod o staging, `?dev`. Català → «L’apòstrof», etapa 1, «Escriu-ho» (o cualquier lección de un nivel por tema).
2. Escribir `z` y «Comprova»: se gasta un hueso.
3. Salir al mapa y volver a entrar en la lección.
4. Escribir bien la palabra.

## Qué se esperaba
**No está escrito en ninguna parte**, por eso va para el designer. `decisiones.md` §6 solo dice que los huesos son las vidas de cada palabra.

## Qué pasa
Siempre: al volver sale la misma palabra con todos los huesos, y al acertarla cuenta como **perfecta**. Así se puede conseguir la lección «todas perfectas» (3 galletas en vez de 2) saliendo tras cada fallo. En la final no pasa: los 5 huesos compartidos sí se guardan.
En «Quién juega» se nota en los datos: un paquete puede decir 8 perfectas de 8 y 1 hueso perdido.

## Causa probable
`js/ui.js`: `G.failed`, `G.lives` y `G.helped` viven solo en la pantalla y no en `st.current`; al volver, el ejercicio empieza de cero.

## Arreglo sugerido
Para decidir (designer): (a) dejarlo así, es una tableta de un niño y volver a intentarlo no hace daño; o (b) guardar en la lección a medias que esa palabra ya falló o tuvo ayuda, para que no sea perfecta. Si es (a), QA lo pasa a `no-es-bug`.

## Prueba de regresión
Pendiente de lo que se decida.

## Hilo
- 2026-12-15 QA: abierto (ronda de las 10:13). Está en prod desde antes. No bloquea nada. **Designer:** ¿(a) o (b)?
