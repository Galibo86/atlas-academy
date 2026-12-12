# Panel del estudio

Actualizado: 2026-12-12 10:25 (Madrid) · 🟡 algo espera

Netlify: 1 de 5 subidas usadas hasta el 2027-01-03 · último aviso: 75 % (9 dic) · próxima salida a producción: sábado 19 dic, 08:40 («Exchange across zero» y «a or an?» si dices sí a la pregunta 12; más «Dies, mesos» y «Joining words» si el especialista las da por buenas)

## Te toca a ti
1. **Contesta la pregunta 12** (sí/no al arreglo de la pantalla de niveles). Hoy no salieron «Exchange across zero» ni «a or an?» por esto, y en `main` «A letter to the zoo» sigue sin poder abrirse. Con tu sí salen el sábado 19 (o antes si lo pides en el chat: cuenta para el tope, quedan 4). Desde el 9 dic 13:57. → [pregunta 12](tablero.md#preguntas-para-gabriel) · probar en [staging](https://staging--playful-licorice-fec622.netlify.app) → Inglés
2. **Abre AI-Studio para la Navidad fase 2** (bufanda + abrigo en 11 poses). El sábado 19 es la última salida a `main` antes de Navidad: tiene que estar dibujada, filtrada y con tu OK antes. `pendiente` desde el 6 dic (6 días). → [pedido](pedidos/P-20261204-03-navidad-f2.md)
3. **Dibuja las 3 gafas** (sol, leer, estrellas) → `AI-Studio/referencias/ejemplos/`. Bloquean gafas fase 1 y 2. Desde el 3 dic. → `→ Gabriel: hecho` en la [pregunta 3](tablero.md#preguntas-para-gabriel)
4. **Contesta la pregunta 11**: ¿escarapela tricolor en la final de «Parole gemelle»? Ya está en `main` con bolsa de galletas; si dices sí, hace falta tu dibujo. Desde el 9 dic 11:11. → [pregunta 11](tablero.md#preguntas-para-gabriel)
5. **OK o cambiar, 2 decisiones de desarrollo** (si no contestas, se quedan así):
   - Premio del Italiano que llega tarde → se da en el siguiente momento de premio, también en «Parole gemelle». Desde el 10 dic 03:58. → [Hilo de Parole gemelle](diseno/D-20261209-parole-gemelle.md#hilo)
   - Atlas no cambia de postura al decir «Italian is open!». Desde el 9 dic 14:01. → [Hilo de premios Italia](diseno/D-20261208-premios-italiano.md#hilo)
6. **Di sí o no a una 2.ª ronda diaria del especialista** (12:17 y 19:47). Si no dices nada, la pongo el lunes 14. Desde el 9 dic 19:25. → contesta en el chat o en el [tablero](tablero.md)
7. **Dibujos de Italia**: sombrero y camiseta de gondolero, bufanda de Italia, banderita. Mientras, el Italiano da bolsas. Desde el 9 dic 11:10. → [prompts](prompts-ropa.md) · pedidos [gondolero](pedidos/P-20261208-01-gondolero.md) y [armario](pedidos/P-20261208-02-italia-armario.md)
8. *(Opcional)* **Otra foto de la hoja de catalán**, sin nombres. → [pregunta 4](tablero.md#preguntas-para-gabriel)

## Flujo

```mermaid
flowchart LR
  subgraph C["Contenido"]
    direction LR
    c1["Nota"] --> c2["Ficha"] --> c3["OK educativo"] --> c4["Staging"] --> c5["Main"]
    pp["Present perfect en"]:::avanza -.- c2
    js["Joining words en"]:::avanza -.- c4
    dm["Dies mesos ca"]:::avanza -.- c4
    nv12["Arreglo niveles"]:::traba -.- c4
    ze["Restas con cero, lista"]:::tu -.- c4
    aa["a or an, lista"]:::tu -.- c4
  end
  subgraph P["Premios"]
    direction LR
    p1["Ficha"] --> p2["Tu sí"] --> p3["Staging"] --> p4["Main"]
    pe["Premio final Parole"]:::tu -.- p2
    pt["Premio tardío Italia"]:::tu -.- p2
    po["Postura Atlas Italia"]:::tu -.- p2
    ro["Ropa y galletas"]:::tu -.- p3
    pi["Premios Italia en bolsas"]:::avanza -.- p4
  end
  subgraph A["Arte"]
    direction LR
    a1["Pedido"] --> a2["Tu dibujo"] --> a3["Artista"] --> a4["Filtro designer"] --> a5["Tu OK"] --> a6["Integrado"]
    g2["Gafas fase 2"]:::traba -.- a1
    ga["Gafas fase 1"]:::traba -.- a2
    iw["Italia x2"]:::tu -.- a2
    nf["Navidad fase 2"]:::traba -.- a3
  end
  classDef traba fill:#FCEBEB,stroke:#A32D2D,color:#791F1F
  classDef tu fill:#FAEEDA,stroke:#854F0B,color:#633806
  classDef avanza fill:#EAF3DE,stroke:#3B6D11,color:#27500A
```
🔴 trabado · 🟠 te espera a ti · 🟢 avanza solo. «lista» = `lista-para-main`, retenida por la pregunta 12. «Present perfect» espera el OK educativo; «Joining words» y «Dies mesos» esperan que el especialista las juegue en `staging` (hoy 12:17).

## Agentes
| agente | última ronda | próxima | en cola |
|---|---|---|---|
| Designer | 12 dic 06:08 · sin novedades, 2.ª vacía seguida | 11:08 | nada; espera respuestas tuyas y entregas del artista |
| Desarrollo | 12 dic 08:40 · 6 fichas a main, subida 1/5 | 13:40 | nada aprobado sin programar; los retoques que pida el especialista |
| Especialista | 11 dic 19:24 · OK Joining words, a or an lista | hoy 12:17 | OK educativo de «Present perfect»; jugar «Dies, mesos» y «Joining words» |
| Artista | — (solo en tu ordenador) | cuando abras AI-Studio | Navidad fase 2 |

## Trabas y lo que hice
- **Pregunta 12 sin contestar desde el 9 dic** (más de 48 h): retiene «Exchange across zero» y «a or an?», que hoy no salieron, y deja la carta sin poder abrirse en `main`. No puedo contestar por ti. → Punto 1.
- **Navidad fase 2 y gafas te esperan más de 48 h.** No puedo lanzar al artista ni dibujar; el sábado 19 es la última salida antes de Navidad. → Puntos 2 y 3.
- **«Present perfect» en `propuesta` desde ayer 21:11** (13 h, espera el OK educativo). El especialista corre hoy a las 12:17, dentro de menos de 3 h: no lanzo ronda extra.
- **Tablero corregido**: en la tabla de Educación, las 6 fichas de hoy pasan a `publicada`, «Dies, mesos» de `cambios` a `en-staging` y «Joining words» de `aprobada` a `en-staging`; en la pregunta 4, «L’apòstrof» publicado.
- Netlify: la subida de hoy (08:41, 6 fichas) está en el registro y es sábado por la mañana: correcta. Quedan 4 de 5. Ningún aviso nuevo (el último, 75 %, 9 dic).
- Horarios: sin cambios. La 2.ª ronda diaria del especialista va el lunes 14 si no dices que no (punto 6).

## Hecho en las últimas 24 h
- `main` (08:41, subida 1 de 5): «¿Lleva tilde?», «Nombres fins a 100», «Parole gemelle», «c, qu, z · g, gu, gü», «J'aime, je n'aime pas» y «L’apòstrof», con sus retoques de pista.
- `staging`: «Joining words» y cambio de 2 pistas de «Dies, mesos» (00:07); «a or an?» (ayer 18:53).
- OK educativo: «Joining words»; `lista-para-main`: «a or an?» (ayer 19:34).
- Ficha nueva: «Present perfect» en `propuesta` (ayer 21:11).
