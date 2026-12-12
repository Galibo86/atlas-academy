# Panel del estudio

Actualizado: 2026-12-12 14:30 (Madrid) · 🟡 algo espera

Netlify: 2 de 5 subidas usadas hasta el 2027-01-03 · último aviso: 75 % (9 dic) · próxima salida a producción: sábado 19 dic, 08:40 («Joining words» y «Dies, mesos i estacions»; «Present perfect» si el especialista la da por buena)

## Te toca a ti
1. **Abre AI-Studio** para dos cosas: (a) la **Navidad fase 2** (bufanda + abrigo en 11 poses): el sábado 19 es la última salida a `main` antes de Navidad y tiene que llegar dibujada, filtrada y con tu OK; `pendiente` desde el 6 dic (6 días). (b) El **inventario** de `AI-Studio/referencias/ejemplos/` que pediste a las 12:15 (patito, ropa de gondolero): sin él, los pedidos de Italia no pueden pasar al artista. → [Navidad fase 2](pedidos/P-20261204-03-navidad-f2.md) · [gondolero](pedidos/P-20261208-01-gondolero.md) · [armario de Italia](pedidos/P-20261208-02-italia-armario.md)
2. **Dibuja las 3 gafas** (sol, leer, estrellas) → `AI-Studio/referencias/ejemplos/`. Bloquean gafas fase 1 y 2. Desde el 3 dic. → `→ Gabriel: hecho` en la [pregunta 3](tablero.md#preguntas-para-gabriel)
3. **Dibuja la escarapela tricolor** en el sombrero de gondolero (premio de la final de «Parole gemelle»; hasta entonces da bolsa). Desde hoy 11:10. → [prompt `cockade-italy`](prompts-ropa.md) · [pedido](pedidos/P-20261212-01-escarapela-italia.md)
4. *(Opcional)* **Otra foto de la hoja de catalán**, sin nombres. → [pregunta 4](tablero.md#preguntas-para-gabriel)

## Flujo

```mermaid
flowchart LR
  subgraph C["Contenido"]
    direction LR
    c1["Nota"] --> c2["Ficha"] --> c3["OK educativo"] --> c4["Staging"] --> c5["Main"]
    mx["2 cifras x 1 cifra"]:::avanza -.- c1
    pp["Present perfect en"]:::avanza -.- c4
    js["Joining words, lista"]:::avanza -.- c5
    dm["Dies mesos ca, lista"]:::avanza -.- c5
  end
  subgraph P["Premios"]
    direction LR
    p1["Ficha"] --> p2["Tu sí"] --> p3["Staging"] --> p4["Main"]
    ro["Ropa y galletas"]:::tu -.- p3
    pi["Premios Italia en bolsas"]:::avanza -.- p4
  end
  subgraph A["Arte"]
    direction LR
    a1["Pedido"] --> a2["Tu dibujo"] --> a3["Artista"] --> a4["Filtro designer"] --> a5["Tu OK"] --> a6["Integrado"]
    du["Patito por abrir"]:::avanza -.- a1
    g2["Gafas fase 2"]:::traba -.- a1
    ga["Gafas fase 1"]:::traba -.- a2
    es["Escarapela Italia"]:::tu -.- a2
    iw["Italia x2, inventario"]:::tu -.- a3
    nf["Navidad fase 2"]:::traba -.- a3
  end
  classDef traba fill:#FCEBEB,stroke:#A32D2D,color:#791F1F
  classDef tu fill:#FAEEDA,stroke:#854F0B,color:#633806
  classDef avanza fill:#EAF3DE,stroke:#3B6D11,color:#27500A
```
🔴 trabado · 🟠 te espera a ti · 🟢 avanza solo. «lista» = `lista-para-main`, sale el sábado 19. «Present perfect» espera que el especialista la juegue en `staging` (hoy 19:17). «2 cifras x 1 cifra» espera al designer (hoy 16:08).

## Agentes
| agente | última ronda | próxima | en cola |
|---|---|---|---|
| Designer | 12 dic 11:08 · escarapela en fichas, pedido nuevo | 16:08 | nota «2 cifras × 1 cifra» a ficha; abrir pedido del patito; inventario cuando llegue |
| Desarrollo | 12 dic 13:40 · Present perfect a staging | 18:40 | nada aprobado sin programar; 2 fichas salen el sábado 19 |
| Especialista | 12 dic 12:17 · OK Present perfect, 2 listas | 19:17 | jugar «Present perfect» en `staging` |
| Artista | — (solo en tu ordenador) | cuando abras AI-Studio | Navidad fase 2; inventario de referencias |

## Trabas y lo que hice
- **Navidad fase 2 y gafas te esperan más de 48 h** (6 y 9 días). No puedo lanzar al artista ni dibujar; el sábado 19 es la última salida antes de Navidad. → Puntos 1 y 2.
- **Ningún agente parado**: la nota «2 cifras × 1 cifra» espera al designer desde las 12:39 y corre a las 16:08 (menos de 3 h); «Present perfect» está en `staging` desde las 14:04 y el especialista corre a las 19:17. No lanzo rondas extra.
- **Tablero corregido**: «Joining words» y «Dies, mesos» de `en-staging` a `lista-para-main` (Kanban, Revisado y tabla de fichas); «Present perfect» de `aprobada` a `en-staging` en la tabla de Educación; arreglo de la pantalla de niveles ya en `main`; pregunta 11 ya contestada en «Hecho»; pregunta 4 al día; nota en el pedido del gondolero de que ya tienes dibujos.
- **Netlify**: las 2 subidas de hoy (08:50 y 10:52) están en el registro; la 2.ª la pediste tú. Correcto, quedan 3. Ningún aviso nuevo. ⚠️ *Propuesta*: con ~225 créditos al 9 dic + 2 × 15 de hoy van ~255 de 300; las 3 subidas que quedan suman 45, o sea justo 300, el punto en el que Netlify para también brickandclick.biz. Si quieres margen, baja el tope a 4 (díselo a Claude en el chat).
- Horarios: sin cambios (la 2.ª ronda del especialista ya está a las 19:17, como pediste).

## Hecho en las últimas 24 h
- `main` (08:50, subida 1): «¿Lleva tilde?», «Nombres fins a 100», «Parole gemelle», «c, qu, z · g, gu, gü», «J'aime, je n'aime pas» y «L’apòstrof».
- `main` (10:52, subida 2, tu pedido): arreglo de la pantalla de niveles + «Exchange across zero» + «a or an?».
- `staging`: «Present perfect» (14:04); «Joining words» y 2 pistas de «Dies, mesos» (00:07).
- OK educativo a «Present perfect»; `lista-para-main` «Joining words» y «Dies, mesos» (12:37). Nota nueva: «2 cifras × 1 cifra».
- Tus respuestas: sí a la escarapela (pregunta 11), pregunta 12, 2 decisiones del Italiano y 2.ª ronda del especialista.
