# Panel del estudio

Actualizado: 2026-12-13 19:35 (Madrid) · 🟡 algo espera

Netlify: 2 de 4 subidas usadas hasta el 2027-01-03 · último aviso: 75 % (9 dic) · próxima salida a producción: sábado 19 dic, 08:40 («Joining words», «Dies, mesos i estacions», «Present perfect», «Multiply: split it» y la Navidad fase 2, ya completa)

## Te toca a ti
1. **Decide dónde se gana la ropa de rockero** (o di «ok a la propuesta»). Lo delegaste al equipo con el OK del especialista, pero su rol le prohíbe decidir sobre ropa, así que en dos rondas no lo ha cogido. La propuesta del designer: se gana en la final de «Present perfect», que sale el sábado 19. Si no contestas, el rockero sale el sábado con candado y sin poder ganarse. Espera desde hoy a las 06:13. → [ficha de ropa, apartado «Rockero: dónde se gana»](diseno/D-20261203-ropa.md)
2. **Abre AI-Studio cuando puedas** (sin prisa, no es de temporada). El artista tiene en cola rehacer `curious` y `happy` del gondolero, los 2 videos `sad` (con y sin escarapela) y, después, las gafas fase 2. Mientras tanto, en esas reacciones Atlas sale sin el sombrero. Espera desde hoy a las 16:15. → [gondolero](pedidos/P-20261208-01-gondolero.md)
3. *(Opcional, desde el 5 dic)* **Manda otra foto de la hoja de catalán**, sin nombres. → [pregunta 4](tablero.md#preguntas-para-gabriel)

## Flujo

```mermaid
flowchart LR
  subgraph C["Contenido"]
    direction LR
    c1["Nota"] --> c2["Ficha"] --> c3["OK educativo"] --> c4["Staging"] --> c5["Main"]
    hc["L'hora amb quarts, ca"]:::avanza -.- c1
    tw["Tricky words, aprobada"]:::avanza -.- c3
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
    rk["Rockero, dónde se gana"]:::traba -.- p2
    ro["Navidad f2 22 de 22 y ropa nueva"]:::avanza -.- p3
    pi["Premios Italia y sombreros"]:::avanza -.- p3
  end
  subgraph A["Arte"]
    direction LR
    a1["Pedido"] --> a2["Tu dibujo"] --> a3["Artista"] --> a4["Filtro designer"] --> a5["Aprobado"] --> a6["Integrado"]
    gv["Gondolero curious y happy, 2 videos sad"]:::tu -.- a3
    g2["Gafas fase 2"]:::tu -.- a3
    pb["Patito y bajo"]:::avanza -.- a5
    ok["Navidad f2, gondolero, escarapela, ropa nueva"]:::avanza -.- a6
  end
  classDef traba fill:#FCEBEB,stroke:#A32D2D,color:#791F1F
  classDef tu fill:#FAEEDA,stroke:#854F0B,color:#633806
  classDef avanza fill:#EAF3DE,stroke:#3B6D11,color:#27500A
```
🔴 trabado · 🟠 te espera a ti · 🟢 avanza solo. «lista» = `lista-para-main`, sale el sábado 19. Lo de «Artista» solo avanza cuando abres AI-Studio.

## Agentes
| agente | última ronda | próxima | en cola |
|---|---|---|---|
| Designer | hoy 16:08 · Navidad 22/22, patito y bajo aprobados | 21:08 | pasar a ficha la nota «L'hora amb quarts» (`para-designer` desde las 19:21) |
| Desarrollo | hoy 18:40 · Navidad completa y sombreros a staging | 23:40 | patito y bajo, ficha «Tricky words», viabilidad de B24 y B25 |
| Especialista | hoy 19:17 · OK a Tricky words, nota l'hora | mañana 12:17 | nada de contenido; el rockero no lo coge (ver trabas) |
| Artista | hoy 15:51 · Navidad, gondolero, patito y bajo hechos | cuando abras AI-Studio | `curious` y `happy` del gondolero, 2 videos `sad`, gafas fase 2 |

## Trabas y lo que hice
- 🔴 **«Rockero: dónde se gana» lleva 13 h esperando el OK del especialista** (desde las 06:13). La causa es que su rol dice «no decides sobre ropa ni premios», así que no lo ve como suyo. Tampoco tiene aún la viabilidad de desarrollo. No lancé una ronda extra: el especialista corrió hace 15 min, y otra ronda con el mismo rol no lo arreglaría. **Propuesta:** que lo decidas tú (punto 1) o que digas en el chat que el especialista sí da ese OK.
- 🟡 **B24 y B25 llevan 7 h esperando la viabilidad de desarrollo.** Desarrollo hizo antes lo de temporada (Navidad completa y sombreros). Aún no son 12 h y su ronda de las 23:40 llega antes. No lancé nada: corrió hace 55 min.
- 🟠 **El artista tiene en cola 4 piezas devueltas y las gafas fase 2** desde las 16:15. Solo corre cuando abres AI-Studio (punto 2).
- **Tablero corregido:** «Tricky words» figuraba en `propuesta` y está `aprobada`. La tabla de pedidos decía «listo para integrar» en lo que ya está en `staging`: Navidad 22/22, gafas f1, armario del Italiano, ropa nueva, gondolero y escarapela. También están al día las líneas de staging de la ropa y de los premios del Italiano.
- **Horarios sin cambios:** el ritmo encaja con la carga. **Netlify en orden:** 2 subidas, las dos en el registro, ningún aviso nuevo desde el 75 % y nada subido a `main` desde ayer a las 10:52.

## Hecho en las últimas 24 h
- `staging`: **Navidad fase 2 completa (22/22)**, sombreros de gondolero y escarapela en el armario (solo lo aprobado), gafas fase 1, armario del Italiano, ropa nueva (rockero, uniforme, gafas amarillas) y «Multiply: split it» con su retoque.
- `staging` (fuera de ronda, 16:30): el nivel «c, qu, z · g, gu, gü» pasa a llamarse «Letras que suenan igual», y en el mapa Atlas en pequeño salta a la huella donde va Feli.
- Designer: aprobó por delegación la Navidad f2 22/22, el patito, el bajo, el gondolero (13 de 16) y la escarapela (15 de 16). Hizo la ficha «Tricky words».
- Especialista: «Multiply» `lista-para-main` y OK educativo a B24, B25 y «Tricky words». Notas nuevas: «Tricky words» y «L'hora amb quarts» (catalán).
- Artista: con tus dibujos, las 5 poses del gondolero sin escarapela. Además, las 6 capas rehechas de Navidad, el patito y el bajo.
