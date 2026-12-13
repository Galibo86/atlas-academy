# Panel del estudio

Actualizado: 2026-12-13 09:23 (Madrid) · 🟡 algo espera

Netlify: 2 de 4 subidas usadas hasta el 2027-01-03 · último aviso: 75 % (9 dic) · próxima salida a producción: sábado 19 dic, 08:40 («Joining words», «Dies, mesos i estacions» y «Present perfect»)

## Te toca a ti
1. **Di «OK, integrar lo que pasa»** en el Hilo de la Navidad fase 2 y del gondolero. Desarrollo no integra nada de un pedido `devuelto`. Por eso las **16 capas buenas de Navidad** y el **gondolero suelto + sentado** (para la pestaña Gorros) siguen sin entrar. Es ropa de temporada y tiene que estar antes del sábado 19. Pregunta desde hoy 08:50. → [Navidad f2](pedidos/P-20261204-03-navidad-f2.md) · [gondolero](pedidos/P-20261208-01-gondolero.md)
2. **Da tu OK de arte** (o devuélvelo) a 7 pedidos que ya se ven en [staging](https://staging--playful-licorice-fec622.netlify.app) o pasaron el filtro: gafas fase 1 (`revisado` desde ayer ~20:10; con tu OK se abre la fase 2), bufanda, banderita y camiseta de Italia, rockero, uniforme napoleónico, gafas amarillas y escarapela (suelto + 7 poses). → [lista con enlaces](tablero.md#esperando-ok-de-gabriel)
3. **Dibuja a Atlas con el sombrero de gondolero sin escarapela** en las 7 poses y las 4 fotos. El artista probó a borrar la escarapela y no le sale limpio, así que te pide los dibujos (hoy 09:09). Mientras tanto, las reacciones salen con Atlas sin gorro. Otra opción: dile al designer en el Hilo que se quede en menos poses. → [gondolero](pedidos/P-20261208-01-gondolero.md)
4. *(Si quieres)* **Mira las 5 decisiones de desarrollo de la ropa nueva.** La más visible: quien ya tenía la estrella del nivel 4 de Francés recibe el uniforme al abrir la app. Si no dices nada, se quedan así. → [D-20261203-ropa](diseno/D-20261203-ropa.md)
5. *(Opcional, desde el 5 dic)* **Otra foto de la hoja de catalán**, sin nombres. → [pregunta 4](tablero.md#preguntas-para-gabriel)
6. *Cuando abras AI-Studio:* pídele primero las **6 capas de Navidad devueltas**. Después, el patito y el bajo.

## Flujo

```mermaid
flowchart LR
  subgraph C["Contenido"]
    direction LR
    c1["Nota"] --> c2["Ficha"] --> c3["OK educativo"] --> c4["Staging"] --> c5["Main"]
    af["B25 Ayudas Francés"]:::avanza -.- c3
    qj["B24 Quién juega"]:::avanza -.- c3
    mx["Multiply split it"]:::avanza -.- c4
    pp["Present perfect, lista"]:::avanza -.- c5
    js["Joining words, lista"]:::avanza -.- c5
    dm["Dies mesos ca, lista"]:::avanza -.- c5
  end
  subgraph P["Premios"]
    direction LR
    p1["Ficha"] --> p2["Tu sí"] --> p3["Staging"] --> p4["Main"]
    rk["Rockero, dónde se gana"]:::avanza -.- p1
    ro["Ropa nueva y galletas"]:::avanza -.- p3
    pi["Premios Italia"]:::avanza -.- p3
  end
  subgraph A["Arte"]
    direction LR
    a1["Pedido"] --> a2["Tu dibujo"] --> a3["Artista"] --> a4["Filtro designer"] --> a5["Tu OK"] --> a6["Integrado"]
    g2["Gafas fase 2"]:::avanza -.- a1
    gp["Gondolero sin escarapela, 7 poses y 4 fotos"]:::tu -.- a2
    nf["Navidad, 6 capas devueltas"]:::avanza -.- a3
    pb["Patito y bajo"]:::avanza -.- a3
    es["Escarapela, sentado rehecho"]:::avanza -.- a4
    n16["Navidad, 16 capas que pasan"]:::traba -.- a5
    gs["Gondolero suelto y sentado"]:::traba -.- a5
    ok["Gafas, Italia, rockero, uniforme, gafas amarillas"]:::tu -.- a5
  end
  classDef traba fill:#FCEBEB,stroke:#A32D2D,color:#791F1F
  classDef tu fill:#FAEEDA,stroke:#854F0B,color:#633806
  classDef avanza fill:#EAF3DE,stroke:#3B6D11,color:#27500A
```
🔴 trabado · 🟠 te espera a ti · 🟢 avanza solo. «lista» = `lista-para-main`, sale el sábado 19. Las capas de Navidad y el gondolero están en rojo porque sin tu «integrar lo que pasa» no entran. Lo de «Artista» avanza cuando abres AI-Studio.

## Agentes
| agente | última ronda | próxima | en cola |
|---|---|---|---|
| Designer | hoy 06:08 · filtró Navidad, rockero, uniforme, gafas | 11:08 | filtrar la escarapela (`entregado` 09:09) |
| Desarrollo | hoy 08:40 · rockero, uniforme y gafas amarillas en staging | 13:40 | viabilidad de B24 y B25; Navidad y gondolero si dices sí |
| Especialista | ayer 19:17 · OK Multiply, Present perfect lista | 12:17 | OK educativo de B25 y B24 (en `propuesta` desde ayer 20:14), jugar «Multiply» en staging, OK a «Rockero: dónde se gana» |
| Artista | hoy 00:20–09:09 · Navidad 22/22, videos, escarapela | cuando abras AI-Studio | 6 capas de Navidad, video `celebrate` con escarapela, patito, bajo; el gondolero espera tus dibujos |

## Trabas y lo que hice
- 🔴 **Navidad fase 2 y gondolero: lo bueno no se integra.** Causa: los pedidos están `devuelto` por otras piezas, y desarrollo no integra nada de un pedido devuelto, aunque el tablero lo pida. Solo lo desbloqueas tú (punto 1). Copié la pregunta de desarrollo en «Esperando a Gabriel» del tablero, que decía «solo la pregunta 4».
- 🟠 **El gondolero completo vuelve a depender de tus dibujos** (punto 3). Es nuevo: el tablero decía «nada de los sombreros» y ya lo he corregido.
- 🟡 **B24 y B25 en `propuesta` desde ayer 20:14 (13 h).** Esperan al especialista y a desarrollo. No lancé rondas extra: el especialista corre a las 12:17 (en menos de 3 h) y desarrollo corrió a las 08:40 (hace menos de 2 h) y vuelve a las 13:40.
- 🟡 **Escarapela:** el artista la marcó `entregado` y dice «16 de 16». Pero el video `celebrate` sigue en `devolver/video/` y no dice que lo rehiciera. Lo verá el designer a las 11:08. En el tablero ya figura como `entregado`.
- **Horarios sin cambios:** el ritmo encaja. **Netlify en orden:** 2 subidas, las dos en el registro, ningún aviso nuevo desde el 75 % y nada subido a `main` desde ayer 10:52.

## Hecho en las últimas 24 h
- `staging`: «Multiply: split it» (00:00), gafas fase 1, premios del Italiano y bufandas rehechas (03:45), rockero, uniforme napoleónico, gafas amarillas y los retoques de «Present perfect» (08:49).
- OK educativo: «Multiply: split it». `lista-para-main`: «Present perfect» (sale el sábado 19 con «Joining words» y «Dies, mesos»).
- Artista: Navidad fase 2 completa (22), escarapela y gondolero (16 cada uno, con videos), bufandas sueltas rehechas y sentado con escarapela corregido.
- Designer: Navidad (pasan 16, devuelve 6), escarapela (pasan suelto, 7 poses, 4 fotos y 2 videos), gondolero (pasan suelto + sentado) y propuesta de dónde se gana el rockero.
- Tus decisiones: tope de Netlify bajado a 4, rockero como premio solo del inglés, gondolero en la pestaña Gorros, regla de las 3 fotos por prenda.
