# Panel del estudio

Actualizado: 2026-12-13 14:25 (Madrid) · 🟡 algo espera

Netlify: 2 de 4 subidas usadas hasta el 2027-01-03 · último aviso: 75 % (9 dic) · próxima salida a producción: sábado 19 dic, 08:40 («Joining words», «Dies, mesos i estacions», «Present perfect», «Multiply: split it» y la Navidad fase 2)

## Te toca a ti
1. **Abre AI-Studio.** El artista tiene la cola llena y no corre solo. Lo primero son las **6 capas devueltas de la Navidad fase 2**: son ropa de temporada y tienen que entrar antes del sábado 19. Mientras no lleguen, Atlas sale sin esa prenda en esas poses. Después van los 2 videos de la escarapela, `celebrate` y `curious` del gondolero con sus 2 videos, las gafas fase 2, el patito y el bajo. Espera desde hoy a las 06:00. → [Navidad f2](pedidos/P-20261204-03-navidad-f2.md)
2. **Dibuja a Atlas con el sombrero de gondolero sin escarapela** en 5 poses: `bone`, `happy`, `sad`, `verysad` y `worried`. Antes eran 7 poses y 4 fotos, pero las fotos ya están aprobadas y `celebrate` y `curious` las rehace el artista. Mientras tanto, esas reacciones salen con Atlas sin gorro. Espera desde hoy a las 09:09. → [gondolero](pedidos/P-20261208-01-gondolero.md)
3. *(Si quieres, es nuevo)* **Mira 1 decisión de desarrollo de la Navidad**: en las fotos de video Atlas lleva la ropa, pero se la quita cuando empieza el video. Si no dices nada, se queda así hasta que haya videos con ropa. → [D-20261203-ropa](diseno/D-20261203-ropa.md)
4. *(Opcional, desde el 5 dic)* **Manda otra foto de la hoja de catalán**, sin nombres. → [pregunta 4](tablero.md#preguntas-para-gabriel)

## Flujo

```mermaid
flowchart LR
  subgraph C["Contenido"]
    direction LR
    c1["Nota"] --> c2["Ficha"] --> c3["OK educativo"] --> c4["Staging"] --> c5["Main"]
    tw["Tricky words Year 3/4"]:::avanza -.- c1
    af["B25 Ayudas Francés, falta viabilidad"]:::avanza -.- c3
    qj["B24 Quién juega, falta viabilidad"]:::avanza -.- c3
    pp["Present perfect, lista"]:::avanza -.- c5
    js["Joining words, lista"]:::avanza -.- c5
    dm["Dies mesos ca, lista"]:::avanza -.- c5
    mx["Multiply split it, lista"]:::avanza -.- c5
  end
  subgraph P["Premios"]
    direction LR
    p1["Ficha"] --> p2["Tu sí"] --> p3["Staging"] --> p4["Main"]
    rk["Rockero, dónde se gana"]:::avanza -.- p1
    ro["Ropa nueva, Navidad f2 y galletas"]:::avanza -.- p3
    pi["Premios Italia"]:::avanza -.- p3
  end
  subgraph A["Arte"]
    direction LR
    a1["Pedido"] --> a2["Tu dibujo"] --> a3["Artista"] --> a4["Filtro designer"] --> a5["Aprobado"] --> a6["Integrado"]
    gp["Gondolero sin escarapela, 5 poses"]:::tu -.- a2
    nf["Navidad, 6 capas devueltas"]:::tu -.- a3
    gv["Gondolero y escarapela, poses y videos devueltos"]:::avanza -.- a3
    g2["Gafas fase 2, patito, bajo"]:::avanza -.- a3
    gs["Gondolero y escarapela aprobados"]:::avanza -.- a5
    ok["Gafas, Italia, rockero, uniforme, Navidad 16 capas"]:::avanza -.- a6
  end
  classDef traba fill:#FCEBEB,stroke:#A32D2D,color:#791F1F
  classDef tu fill:#FAEEDA,stroke:#854F0B,color:#633806
  classDef avanza fill:#EAF3DE,stroke:#3B6D11,color:#27500A
```
🔴 trabado · 🟠 te espera a ti · 🟢 avanza solo. «lista» = `lista-para-main`, sale el sábado 19. Lo de «Artista» solo avanza cuando abres AI-Studio. Desde hoy el OK de arte lo da el designer, así que la etapa «Tu OK» ahora es «Aprobado».

## Agentes
| agente | última ronda | próxima | en cola |
|---|---|---|---|
| Designer | hoy 11:08 · filtró gondolero y escarapela, aprobó | 16:08 | pasar a ficha la nota «Tricky words» (`para-designer` desde las 12:28) |
| Desarrollo | hoy 13:40 · Navidad f2 y Multiply a staging | 18:40 | gondolero y escarapela aprobados (y el gondolero en la lista de gorros); después, viabilidad de B24 y B25 |
| Especialista | hoy 12:17 · Multiply lista; OK a B24 y B25 | 19:17 | OK a «Rockero: dónde se gana» (en la ficha de ropa desde las 06:13) |
| Artista | hoy 10:09 · anotó tu OK a todo | cuando abras AI-Studio | 6 capas de Navidad, 2 videos de escarapela, `celebrate`, `curious` y 2 videos del gondolero, gafas f2, patito, bajo |

## Trabas y lo que hice
- 🟠 **Las 6 capas de Navidad esperan al artista** desde las 06:00 (8 h), y el artista solo corre cuando abres AI-Studio (punto 1). Hay tiempo hasta el viernes, pero es lo único de temporada que falta.
- 🟡 **«Rockero: dónde se gana» lleva 8 h sin el OK del especialista.** En su ronda de las 12:17 no lo vio, y el arte ya está en `staging`. No lancé una ronda extra porque aún no son 12 h y su ronda de las 19:17 llega antes. Si a las 19:17 sigue sin OK, lo empujo.
- 🟡 **B24 y B25 están `aprobada` y les falta la viabilidad de desarrollo.** Desarrollo dejó escrito que va después del gondolero. No lancé una ronda extra: desarrollo corrió hace 45 min (el mínimo son 2 h).
- **Tablero corregido** (contradecía los estados): la escarapela figuraba como `entregado` y está `devuelto`. El gondolero decía «7 poses y 4 fotos» y son 2 poses más 5 dibujos tuyos. Las gafas fase 2 figuraban como `borrador` y están `pendiente`. Multiply figuraba como `en-staging` y está `lista-para-main`. B24 y B25 figuraban como `propuesta` y están `aprobada`. También he puesto la ropa nueva y el armario del Italiano en `staging`.
- **Horarios sin cambios:** el ritmo encaja con la carga. **Netlify en orden:** 2 subidas, las dos están en el registro, no hay aviso nuevo desde el 75 % y no se ha subido nada a `main` desde ayer a las 10:52.

## Hecho en las últimas 24 h
- `staging`: «Multiply: split it» y su retoque, gafas fase 1, premios del Italiano, bufandas rehechas, rockero, uniforme napoleónico, gafas amarillas, retoques de «Present perfect» y **Navidad fase 2 (16 capas, 13:49)**.
- Tus OK: arte delegado al designer y «ok con todo, pasa a prod lo que falte». Con eso quedan `aprobado` gafas fase 1, rockero, uniforme, gafas amarillas y el armario del Italiano.
- Designer: aprobó lo bueno del gondolero (6 de 16) y de la escarapela (14 de 16), devolvió 4 piezas del gondolero y 1 video de la escarapela, y pasó las gafas fase 2 a `pendiente`.
- Especialista: «Multiply: split it» `lista-para-main`, OK educativo a B24 y B25, nota nueva «Tricky words» (spelling de Year 3/4).
- Artista: Navidad f2 completa (22), escarapela y gondolero con videos, sentado con escarapela corregido.
