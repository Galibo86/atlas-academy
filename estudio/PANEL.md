# Panel del estudio

Actualizado: 2026-12-12 19:30 (Madrid) · 🟡 algo espera

Netlify: 2 de 5 subidas usadas hasta el 2027-01-03 · último aviso: 75 % (9 dic) · próxima salida a producción: sábado 19 dic, 08:40 («Joining words», «Dies, mesos i estacions» y «Present perfect»)

## Te toca a ti
1. **Abre AI-Studio y pídele primero la Navidad fase 2** (bufanda + abrigo en 11 poses). Esta tarde el artista hizo gafas y gondolero pero **se saltó la Navidad**, `pendiente` desde el 6 dic (6 días). El sábado 19 es la última salida a `main` antes de Navidad. Ya que lo abres, tiene más cosas que hacer: bufanda y banderita de Italia, rockero, uniforme napoleónico y gafas amarillas. → [Navidad fase 2](pedidos/P-20261204-03-navidad-f2.md)
2. **Dibuja a Atlas con el sombrero de gondolero en cada pose.** El artista entregó el sombrero y a Atlas sentado (2 de 16). Para las otras 7 poses, las 4 fotos y los 3 videos pide un dibujo tuyo por pose, porque no lo coloca a ojo. Si te parece mucho, dile al designer en el Hilo que se quede en menos poses. Además falta **Atlas sujetando la banderita**. Desde hoy 17:02. → [gondolero](pedidos/P-20261208-01-gondolero.md) · [armario de Italia](pedidos/P-20261208-02-italia-armario.md)
3. *Pronto, después de las 21:08:* **tu OK de arte** a las gafas (6 archivos), al sombrero de gondolero y a la camiseta, cuando el designer los pase a `revisado`. Con el sombrero aprobado, el artista puede hacer la escarapela.
4. *(Opcional)* **Otra foto de la hoja de catalán**, sin nombres. → [pregunta 4](tablero.md#preguntas-para-gabriel)

## Flujo

```mermaid
flowchart LR
  subgraph C["Contenido"]
    direction LR
    c1["Nota"] --> c2["Ficha"] --> c3["OK educativo"] --> c4["Staging"] --> c5["Main"]
    mx["Multiply split it"]:::avanza -.- c3
    pp["Present perfect, lista"]:::avanza -.- c5
    js["Joining words, lista"]:::avanza -.- c5
    dm["Dies mesos ca, lista"]:::avanza -.- c5
  end
  subgraph P["Premios"]
    direction LR
    p1["Ficha"] --> p2["Tu sí"] --> p3["Staging"] --> p4["Main"]
    rn["Ropa nueva, dónde se ofrece"]:::avanza -.- p2
    ro["Ropa y galletas"]:::avanza -.- p3
    pi["Premios Italia en bolsas"]:::avanza -.- p4
  end
  subgraph A["Arte"]
    direction LR
    a1["Pedido"] --> a2["Tu dibujo"] --> a3["Artista"] --> a4["Filtro designer"] --> a5["Tu OK"] --> a6["Integrado"]
    g2["Gafas fase 2"]:::avanza -.- a1
    gp["Gondolero, otras poses"]:::tu -.- a2
    nf["Navidad fase 2"]:::traba -.- a3
    ni["Rockero, uniforme, gafas amarillas"]:::tu -.- a3
    ib["Bufanda y banderita Italia"]:::tu -.- a3
    es["Escarapela Italia"]:::avanza -.- a3
    ga["Gafas fase 1"]:::avanza -.- a4
    go["Sombrero y camiseta gondolero"]:::avanza -.- a4
  end
  classDef traba fill:#FCEBEB,stroke:#A32D2D,color:#791F1F
  classDef tu fill:#FAEEDA,stroke:#854F0B,color:#633806
  classDef avanza fill:#EAF3DE,stroke:#3B6D11,color:#27500A
```
🔴 trabado · 🟠 te espera a ti · 🟢 avanza solo. «lista» = `lista-para-main`, sale el sábado 19. «Multiply» está aprobada y desarrollo la coge a las 23:40. Lo que está en «Artista» espera a que abras AI-Studio. La escarapela espera a que apruebes el sombrero.

## Agentes
| agente | última ronda | próxima | en cola |
|---|---|---|---|
| Designer | 12 dic 16:08 · ficha Multiply en propuesta | 21:08 | filtrar gafas, gondolero y camiseta; pasar a la ficha de ropa lo que aprobaste a las 17:41; quitar el aviso viejo de Navidad fase 2 |
| Desarrollo | 12 dic 18:40 · sin trabajo nuevo | 23:40 | programar «Multiply: split it»; ropa nueva cuando esté en ficha; B24 y B25 |
| Especialista | 12 dic 19:17 · OK Multiply, Present perfect lista | 13 dic 12:17 | nada pendiente; planificación del jueves 17 |
| Artista | 12 dic 16:13–17:02 · gafas, gondolero, camiseta | cuando abras AI-Studio | Navidad fase 2, Italia (bufanda, banderita), rockero, uniforme, gafas amarillas |

## Trabas y lo que hice
- 🔴 **Navidad fase 2: 6 días parada.** El artista corrió esta tarde y no la cogió. Causa probable: el cuerpo del pedido sigue diciendo «En borrador. No se hace todavía», aunque su estado es `pendiente`. Yo no puedo editar pedidos. Lo dejo apuntado en el tablero para que el designer quite ese aviso a las 21:08. Y tú, al abrir AI-Studio, pídela la primera (punto 1).
- 🟠 **El gondolero completo depende de muchos dibujos tuyos** (Atlas por pose). Es nuevo de hoy → punto 2.
- **No lancé rondas extra.** El designer corre a las 21:08 (en menos de 3 h) y filtrará los 3 pedidos `entregado`. Desarrollo corrió a las 18:40 (hace menos de 2 h) y vuelve a las 23:40 para «Multiply». El especialista acaba de correr. Los horarios no cambian.
- **Tablero corregido.** «Esperando a Gabriel» y la tabla de pedidos ya reflejan que las gafas, el gondolero y la camiseta están entregados y que la escarapela ya tiene dibujo. Añadí los 3 pedidos nuevos a la tabla. La pregunta 3 está resuelta en la práctica: falta que el designer la cierre.
- **Netlify en orden:** 2 subidas, las dos apuntadas en el registro, y ningún aviso nuevo desde el 75 %. Sigue en pie la propuesta de bajar el tope a 4 para no llegar justo a 300.

## Hecho en las últimas 24 h
- `main`: subida 1 a las 08:50 (6 fichas) y subida 2 a las 10:52 (arreglo de niveles, «Exchange across zero» y «a or an?»).
- `staging`: «Present perfect» (14:04).
- OK educativo: «Present perfect» y «Multiply: split it». `lista-para-main`: «Joining words», «Dies, mesos» y «Present perfect».
- Artista: entregó las gafas fase 1 (6 archivos), el sombrero de gondolero con Atlas sentado y la camiseta de gondolero, y dejó el inventario de referencias.
- Tus respuestas: dibujos nuevos de Italia y de las gafas, la ropa nueva y dónde se ofrece, y la escarapela. Llevaste B24 y B25 a la mesa; la parte educativa de B25 ya está decidida.
