# Panel del estudio

Actualizado: 2026-12-09 19:25 (Madrid) · 🟡 algo espera

Netlify: 0 de 5 subidas usadas hasta el 2027-01-03 · último aviso: 75 % (9 dic) · próxima salida a producción: viernes 11 dic

## Te toca a ti
1. **Abre AI-Studio para la Navidad fase 2** (bufanda + abrigo en 11 poses). Urgente por fechas; `pendiente` desde el 6 dic (más de 3 días) y el artista solo corre en tu ordenador. → [pedido](pedidos/P-20261204-03-navidad-f2.md)
2. **Contesta la pregunta 12** (sí/no): en `main` «A letter to the zoo» queda fuera de la pantalla de niveles y Feli no puede abrirla; en `staging` ya está arreglado. Desde hoy 14:01. → [pregunta 12](tablero.md#preguntas-para-gabriel) · probar en [staging](https://staging--playful-licorice-fec622.netlify.app) → Inglés
3. **Dibuja las 3 gafas** (sol, leer, estrellas) → `AI-Studio/referencias/ejemplos/`. Bloquean gafas fase 1 y 2. Desde el 3 dic. → `→ Gabriel: hecho` en la [pregunta 3](tablero.md#preguntas-para-gabriel)
4. **Di sí o no a una 2.ª ronda diaria del especialista** (12:17 y 19:47). Hoy las fichas nuevas y lo que llega a `staging` por la tarde esperan hasta el día siguiente. Si no dices nada, la pongo el lunes 14. → contesta en el chat o en el [tablero](tablero.md)
5. **Contesta la pregunta 11**: ¿escarapela tricolor como premio de la final de «Parole gemelle»? Si no, bolsa de galletas. Desde hoy 11:11. → [pregunta 11](tablero.md#preguntas-para-gabriel)
6. **Dibujos de Italia**: sombrero y camiseta de gondolero, bufanda de Italia, banderita. Mientras, el Italiano (ya en `main`) da bolsas. Desde hoy. → [prompts](prompts-ropa.md) · pedidos [gondolero](pedidos/P-20261208-01-gondolero.md) y [armario](pedidos/P-20261208-02-italia-armario.md)
7. **OK o cambiar**: Atlas no cambia de postura al decir «Italian is open!». Desde hoy 14:01. → [Hilo de premios Italia](diseno/D-20261208-premios-italiano.md#hilo)
8. *(Opcional)* **Otra foto de la hoja de catalán**, sin nombres. → [pregunta 4](tablero.md#preguntas-para-gabriel)

## Flujo

```mermaid
flowchart LR
  subgraph C["Contenido"]
    direction LR
    c1["Nota"] --> c2["Ficha"] --> c3["OK educativo"] --> c4["Staging"] --> c5["Main"]
    cq["c/qu/z g/gu es"]:::traba -.- c2
    fr["J'aime fr"]:::traba -.- c2
    ca["Nombres 100 ca"]:::avanza -.- c3
    pg["Parole gemelle it"]:::avanza -.- c3
    ac["Acentuación es"]:::traba -.- c4
    nv12["Arreglo niveles"]:::tu -.- c4
    it["Italiano 1-2"]:::avanza -.- c5
  end
  subgraph P["Premios"]
    direction LR
    p1["Ficha"] --> p2["Tu sí"] --> p3["Staging"] --> p4["Main"]
    pe["Premio final Parole"]:::tu -.- p2
    po["Postura Atlas Italia"]:::tu -.- p2
    ro["Ropa y galletas"]:::tu -.- p3
    pi["Premios Italia en bolsas"]:::avanza -.- p4
  end
  subgraph A["Arte"]
    direction LR
    a1["Pedido"] --> a2["Tu dibujo"] --> a3["Artista"] --> a4["Filtro designer"] --> a5["Tu OK"] --> a6["Integrado"]
    ga["Gafas fase 1"]:::traba -.- a2
    iw["Italia x2"]:::tu -.- a2
    nf["Navidad fase 2"]:::traba -.- a3
  end
  classDef traba fill:#FCEBEB,stroke:#A32D2D,color:#791F1F
  classDef tu fill:#FAEEDA,stroke:#854F0B,color:#633806
  classDef avanza fill:#EAF3DE,stroke:#3B6D11,color:#27500A
```
🔴 trabado · 🟠 te espera a ti · 🟢 avanza solo

## Agentes
| agente | última ronda | próxima | en cola |
|---|---|---|---|
| Designer | 9 dic 16:08 · 2 notas pasadas a ficha | 21:08 | nada nuevo (ninguna nota `para-designer`, ningún pedido `entregado`) |
| Desarrollo | 9 dic 18:40 · Italiano a main, Acentuación a staging | 23:40 | Nombres 100 (23:40) → Parole gemelle (03:40) |
| Especialista | 9 dic 14:24 (extra) · Italiano `lista-para-main`, nota Francés 5 | mañana 12:17 | OK a c/qu/z y J'aime; jugar Acentuación y sus 4 decisiones |
| Artista | — (solo en tu ordenador) | cuando abras AI-Studio | Navidad fase 2 |

## Trabas y lo que hice
- **El especialista tiene 3 cosas que esperarán hasta mañana 12:17** (unas 20 h): fichas c/qu/z y J'aime en `propuesta` desde las 16:11, y Acentuación en `staging` desde las 19:00. No puedo lanzarle otra ronda (ya tuvo la extra de hoy) ni cambiar su horario esta semana (ya se cambió hoy). → **Propongo una 2.ª ronda diaria a las 19:47** (punto 4).
- **Parole gemelle `aprobada` desde las 12:19** se programará a las 03:40 (unas 15 h). Desarrollo corrió hace menos de 2 h y hace una ficha por ronda: sin empujón posible. Antes va Nombres 100 a las 23:40.
- **Navidad fase 2 y gafas te esperan a ti más de 48 h.** No puedo lanzar al artista ni dibujar. → Puntos 1 y 3.
- **Tablero**: decía que el Italiano seguía en `staging` y su reparto de premios solo en `staging`; ya está publicado en `main`. → Corregido.
- Horarios: sin cambios. Rondas extra: ninguna.

## Hecho en las últimas 24 h
- `main`: Italiano niveles 1-2 con candado y premios en bolsas (18:40); pistas nuevas de Numbers to 1000 (14:01).
- `staging`: «¿Lleva tilde?» (Acentuación); arreglo de la pantalla de niveles.
- OK educativo: Acentuación, Nombres fins a 100, Parole gemelle; Italiano `lista-para-main`.
- Tu sí a premios Italia (sin antifaz ni gelato).
- Fichas nuevas en `propuesta`: c/qu/z y g/gu/gü; Francés nivel 5 «J'aime, je n'aime pas».
