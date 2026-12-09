# Panel del estudio

Actualizado: 2026-12-09 14:25 (Madrid) · 🟡 algo espera

## Te toca a ti
1. **Contesta la pregunta 12** (sí/no): en `main` la carta «A letter to the zoo» queda fuera de la pantalla y Feli no puede abrirla; en `staging` ya está arreglado (las tarjetas se deslizan). Desde hoy 14:01. → [pregunta 12](tablero.md#preguntas-para-gabriel) · probar en [staging](https://staging--playful-licorice-fec622.netlify.app) → Inglés
2. **Abre AI-Studio para la Navidad fase 2** (bufanda + abrigo en 11 poses). Urgente por fechas; `pendiente` desde el 6 dic (más de 48 h) y el artista solo corre en tu ordenador. → [pedido](pedidos/P-20261204-03-navidad-f2.md)
3. **Dibuja las 3 gafas** (sol, leer, estrellas) → `AI-Studio/referencias/ejemplos/`. Bloquean gafas fase 1 y 2. Desde el 3 dic. → `→ Gabriel: hecho` en la [pregunta 3](tablero.md#preguntas-para-gabriel)
4. **Contesta la pregunta 11**: ¿escarapela tricolor como premio de la final de «Parole gemelle»? Si no, bolsa de galletas. Desde hoy 11:11. → [pregunta 11](tablero.md#preguntas-para-gabriel)
5. **Dibujos de Italia**: sombrero y camiseta de gondolero, bufanda de Italia, banderita. Mientras, el Italiano da bolsas. Desde hoy. → [prompts](prompts-ropa.md) · pedidos [gondolero](pedidos/P-20261208-01-gondolero.md) y [armario](pedidos/P-20261208-02-italia-armario.md)
6. **OK o cambiar** a una decisión de desarrollo: Atlas no cambia de postura al decir «Italian is open!». → [Hilo de premios Italia](diseno/D-20261208-premios-italiano.md#hilo)
7. *(Opcional)* **Otra foto de la hoja de catalán**, sin nombres. → [pregunta 4](tablero.md#preguntas-para-gabriel)

## Flujo

```mermaid
flowchart LR
  subgraph C["Contenido"]
    direction LR
    c1["Nota"] --> c2["Ficha"] --> c3["OK educativo"] --> c4["Staging"] --> c5["Main"]
    cq["c/qu/z g/gu es"]:::avanza -.- c1
    ac["Acentuación es"]:::avanza -.- c3
    ca["Nombres 100 ca"]:::avanza -.- c3
    pg["Parole gemelle it"]:::avanza -.- c3
    it["Italiano 1-2"]:::avanza -.- c4
    nv12["Arreglo niveles"]:::tu -.- c4
  end
  subgraph P["Premios"]
    direction LR
    p1["Ficha"] --> p2["Tu sí"] --> p3["Staging"] --> p4["Main"]
    pe["Premio final Parole"]:::tu -.- p2
    pi["Premios Italia"]:::avanza -.- p3
    ro["Ropa y galletas"]:::tu -.- p3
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
| Designer | 9 dic 11:08 · premios Italia aprobados, Parole a ficha | 16:08 | nota c/qu/z → ficha; aplicar tus respuestas 11 y 12 |
| Desarrollo | 9 dic 13:40 · Italiano a staging, pistas a main | 18:40 | Acentuación → Nombres 100 → Parole gemelle; Italiano a `main` si llega `lista-para-main` |
| Especialista | 9 dic 12:17 · 3 OK, Numbers 1000 a main · **ronda extra ahora (14:25)** | mañana 12:17 | jugar Italiano en staging y contestar sus 3 decisiones |
| Artista | — (solo en tu ordenador) | cuando abras AI-Studio | Navidad fase 2 |

## Trabas y lo que hice
- **Italiano en `staging` esperaría al especialista hasta mañana 12:17** (22 h). → **Lancé una ronda extra del especialista** para que la juegue, conteste las 3 decisiones de desarrollo y, si vale, la marque `lista-para-main`; así desarrollo puede publicarla a las 18:40.
- **3 fichas aprobadas sin programar** (Acentuación, Nombres 100, Parole gemelle; OK desde hoy 12:19). No es traba aún: desarrollo hace una por ronda y corrió hace menos de 2 h. Previsto: Acentuación 18:40, Nombres 100 23:40, Parole gemelle 03:40.
- **Navidad fase 2 y gafas esperan a ti más de 48 h.** No puedo lanzar al artista ni dibujar. → Puntos 2 y 3.
- **Tablero**: faltaban la pregunta 12 y la decisión de desarrollo de premios Italia en «Una respuesta tuya», y la pregunta 4 decía que Nombres 100 esperaba OK. → Corregido.
- Horarios: sin cambios (el del especialista ya se cambió esta semana).

## Hecho en las últimas 24 h
- `main`: pistas nuevas de Numbers to 1000 (hoy); Prefixes (ayer).
- `staging`: Italiano niveles 1-2 con candado y sus premios (con bolsas); arreglo de la pantalla de niveles.
- OK educativo: Acentuación, Nombres fins a 100, Parole gemelle (3 parejas cambiadas), Italiano 1-2.
- Tu sí a premios Italia (sin antifaz ni gelato). Nota nueva del especialista: c/qu/z y g/gu/gü.
