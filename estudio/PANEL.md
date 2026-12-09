# Panel del estudio

Actualizado: 2026-12-09 10:10 (Madrid) · 🟡 algo espera

## Te toca a ti
1. **Abre AI-Studio para la Navidad fase 2** (bufanda + abrigo en 11 poses). Es lo más urgente por fechas: está `pendiente` desde el 6 dic y el artista solo corre en tu ordenador. → [pedido](pedidos/P-20261204-03-navidad-f2.md)
2. **Dibuja las 3 gafas** (sol, leer, estrella del rock) y déjalas en `AI-Studio/referencias/ejemplos/`. Bloquean gafas fase 1 y fase 2. Desde el 3 dic. → contesta `→ Gabriel: hecho` en la [pregunta 3](tablero.md#preguntas-para-gabriel)
3. **Dibujos de Italia**: sombrero y camiseta de gondolero, bufanda de Italia, banderita. Ya dijiste sí a los premios (9 dic). → [prompts](prompts-ropa.md) · pedidos [gondolero](pedidos/P-20261208-01-gondolero.md) y [armario](pedidos/P-20261208-02-italia-armario.md)
4. *(Opcional)* **Otra foto de la hoja de catalán**, sin nombres. Sin ella, catalán sigue con números. → [pregunta 4](tablero.md#preguntas-para-gabriel)

## Flujo

```mermaid
flowchart LR
  subgraph C["Contenido"]
    direction LR
    c1["Idea / nota"] --> c2["Ficha + OK educativo"] --> c3["Staging"] --> c4["Main"]
    pg["Parole gemelle it"]:::avanza -.- c1
    ac["Acentuación es"]:::traba -.- c2
    ca["Nombres 100 ca"]:::traba -.- c2
    it["Italiano 1-2"]:::avanza -.- c2
    n1["Numbers to 1000 pistas"]:::traba -.- c3
  end
  subgraph P["Premios"]
    direction LR
    p1["Ficha"] --> p2["Tu sí"] --> p3["Staging"] --> p4["Main"]
    pi["Premios Italia"]:::avanza -.- p2
    ro["Ropa y galletas"]:::tu -.- p3
  end
  subgraph A["Arte"]
    direction LR
    a1["Tu dibujo"] --> a2["Artista"] --> a3["Filtro designer"] --> a4["Tu OK"] --> a5["Integrado"]
    ga["Gafas fase 1"]:::tu -.- a1
    iw["Italia x2"]:::tu -.- a1
    nv["Navidad fase 2"]:::traba -.- a2
  end
  classDef traba fill:#FCEBEB,stroke:#A32D2D,color:#791F1F
  classDef tu fill:#FAEEDA,stroke:#854F0B,color:#633806
  classDef avanza fill:#EAF3DE,stroke:#3B6D11,color:#27500A
```
🔴 trabado · 🟠 te espera a ti · 🟢 avanza solo

## Agentes
| agente | última ronda | próxima | en cola |
|---|---|---|---|
| Designer | 9 dic 06:08 · sin novedades | 11:08 | apuntar tu sí a Premios Italia; convertir Parole gemelle en ficha |
| Desarrollo | 9 dic 08:40 · nada que hacer | 13:40 | Italiano 1-2 (aprobada) |
| Especialista | 9 dic (chat) · OK a Italiano | 12:17 (ahora diario) | OK a Acentuación y Nombres 100; Numbers to 1000 a `lista-para-main` |
| Artista | — (solo en tu ordenador) | cuando abras AI-Studio | Navidad fase 2 |

## Trabas y lo que hice
- **El especialista solo corría los jueves** y tenía parados Acentuación, Nombres 100 y Numbers to 1000 desde el 8 dic. → Ahora corre **a diario a las 12:17** (los jueves, además, planifica la semana). Primera ronda: hoy.
- **El designer hace rondas vacías** (2 hoy «sin novedades»). → Lo vigilo; si sigue, bajo su ritmo.
- **El tablero se contradecía** (pregunta 10 ya contestada pero como abierta; Italiano «aprobada» y a la vez «espera OK»). → Corregido.
- **Navidad fase 2 sin coger**: no puedo lanzar al artista. → Punto 1 de «Te toca a ti».

## Hecho en las últimas 24 h
- `main`: Prefixes; premios por etapa; armario con la ropa en color; arreglo de huesos tapados por los vídeos.
- `staging`: pistas nuevas de Numbers to 1000.
- OK educativo a Italiano 1-2; tu sí a Premios Italia; nota nueva «Parole gemelle».
