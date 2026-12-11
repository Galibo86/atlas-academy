# Panel del estudio

Actualizado: 2026-12-11 09:30 (Madrid) · 🟡 algo espera

Netlify: 0 de 5 subidas usadas hasta el 2027-01-03 · último aviso: 75 % (9 dic) · próxima salida a producción: sábado 12 dic, 08:40 («¿Lleva tilde?», «Nombres fins a 100», «Parole gemelle», «c, qu, z · g, gu, gü» y «J'aime»; y «L’apòstrof» y «Exchange across zero» si el especialista las marca hoy)

## Te toca a ti
1. **Contesta la pregunta 12 hoy** (sí/no): es la última oportunidad antes de la subida de mañana sábado 08:40. En `main` «A letter to the zoo» queda fuera de la pantalla de niveles y Feli no puede abrirla; con «Exchange across zero» Inglés tendría 8 niveles y más quedarían fuera. Si no contestas, el arreglo espera al sábado 19. Desde el 9 dic 14:01. → [pregunta 12](tablero.md#preguntas-para-gabriel) · probar en [staging](https://staging--playful-licorice-fec622.netlify.app) → Inglés
2. **Abre AI-Studio para la Navidad fase 2** (bufanda + abrigo en 11 poses). Urgente por fechas; `pendiente` desde el 6 dic (5 días) y el artista solo corre en tu ordenador. → [pedido](pedidos/P-20261204-03-navidad-f2.md)
3. **Contesta la pregunta 11 hoy**: ¿escarapela tricolor como premio de la final de «Parole gemelle»? Sale mañana a `main`: si no contestas, con bolsa de galletas. Desde el 9 dic 11:11. → [pregunta 11](tablero.md#preguntas-para-gabriel)
4. **Dibuja las 3 gafas** (sol, leer, estrellas) → `AI-Studio/referencias/ejemplos/`. Bloquean gafas fase 1 y 2. Desde el 3 dic. → `→ Gabriel: hecho` en la [pregunta 3](tablero.md#preguntas-para-gabriel)
5. **OK o cambiar, 2 decisiones de desarrollo** (si no contestas, se quedan así):
   - Premio del Italiano que llega tarde → se da en el siguiente momento de premio, también en «Parole gemelle». Desde el 10 dic 03:58. → [Hilo de Parole gemelle](diseno/D-20261209-parole-gemelle.md#hilo)
   - Atlas no cambia de postura al decir «Italian is open!». Desde el 9 dic 14:01. → [Hilo de premios Italia](diseno/D-20261208-premios-italiano.md#hilo)
6. **Di sí o no a una 2.ª ronda diaria del especialista** (12:17 y 19:47): las fichas que el designer saca por la tarde esperan hasta el día siguiente (hoy, «Dies, mesos» y «a or an?» desde las 21:11 de ayer). Si no dices nada, la pongo el lunes 14. Desde el 9 dic 19:25. → contesta en el chat o en el [tablero](tablero.md)
7. **Dibujos de Italia**: sombrero y camiseta de gondolero, bufanda de Italia, banderita. Mientras, el Italiano da bolsas. Desde el 9 dic 11:10. → [prompts](prompts-ropa.md) · pedidos [gondolero](pedidos/P-20261208-01-gondolero.md) y [armario](pedidos/P-20261208-02-italia-armario.md)
8. *(Opcional)* **Otra foto de la hoja de catalán**, sin nombres. → [pregunta 4](tablero.md#preguntas-para-gabriel)

## Flujo

```mermaid
flowchart LR
  subgraph C["Contenido"]
    direction LR
    c1["Nota"] --> c2["Ficha"] --> c3["OK educativo"] --> c4["Staging"] --> c5["Main"]
    dm["Dies mesos ca"]:::avanza -.- c2
    aa["a or an en"]:::avanza -.- c2
    ap["Apòstrof ca"]:::avanza -.- c4
    ze["Restas con cero"]:::avanza -.- c4
    ag["Aviso gorro it"]:::avanza -.- c4
    nv12["Arreglo niveles"]:::tu -.- c4
    ac["Acentuación es, sábado"]:::avanza -.- c5
    ca["Nombres 100 ca, sábado"]:::avanza -.- c5
    pg["Parole gemelle it, sábado"]:::avanza -.- c5
    cq["c/qu/z es, sábado"]:::avanza -.- c5
    fr["J'aime fr, sábado"]:::avanza -.- c5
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
🔴 trabado · 🟠 te espera a ti · 🟢 avanza solo. En Contenido, «sábado» = `lista-para-main`, sale mañana 08:40. «Dies mesos» y «a or an» esperan el OK educativo (especialista, 12:17); «Apòstrof» y «Restas con cero» esperan que el especialista las juegue.

## Agentes
| agente | última ronda | próxima | en cola |
|---|---|---|---|
| Designer | 11 dic 06:08 · nada nuevo, tablero al día | 11:08 | §7 de `decisiones.md` sin poner al día |
| Desarrollo | 11 dic 08:40 · nada que programar, sábado main | 13:40 | «Dies, mesos» y «a or an?» si llega el OK; sábado 08:40 subida a `main` |
| Especialista | 10 dic 19:24 (extra) · 2 OK, 2 lista-para-main | hoy 12:17 | OK de 2 fichas en `propuesta`; jugar Apòstrof y Restas con cero; 11 decisiones de desarrollo en sus Hilos |
| Artista | — (solo en tu ordenador) | cuando abras AI-Studio | Navidad fase 2 |

## Trabas y lo que hice
- **Navidad fase 2 y gafas te esperan a ti más de 48 h.** No puedo lanzar al artista ni dibujar. → Puntos 2 y 4.
- **Preguntas 11 y 12 tienen fecha**: mañana 08:40 es la única subida de la semana. → Puntos 1 y 3.
- **El especialista tiene 4 cosas** («Dies, mesos» y «a or an?» en `propuesta` desde ayer 21:11; «L’apòstrof» en `staging` desde las 23:55 y «Exchange across zero» desde las 03:56). Su ronda es hoy a las 12:17, a menos de 3 h: **no lanzo ronda extra**. Si las marca hoy, «L’apòstrof» y «Exchange across zero» salen mañana; con su OK, desarrollo programa las 2 nuevas a las 13:40 y 18:40.
- **`decisiones.md` §7** sigue diciendo que Catalán tiene «Nombres fins a 100» en `propuesta` (está `lista-para-main`) y no lista «Parole gemelle», «L’apòstrof» ni las fichas nuevas. Es del designer; lleva 2 rondas sin tocarlo (siguiente, 11:08).
- **Tablero corregido**: «L’apòstrof» y «Exchange across zero» salían como `aprobada` (tabla de Educación, tabla de fichas y pregunta 4) y ya están `en-staging`; añadida «Exchange across zero» a «Revisado / en staging».
- Horarios: sin cambios. Netlify: ninguna subida a `main` desde la regla; ningún aviso nuevo (el último, 75 %).

## Hecho en las últimas 24 h
- `staging`: «Exchange across zero», Maths (03:55), «L’apòstrof», catalán nivel 3, y retoques de pista de c/qu/z y J'aime (23:55), J'aime, Francés nivel 5 (18:49), c/qu/z · g/gu/gü y retoques de Parole gemelle (13:51).
- OK educativo: «L’apòstrof» (2 frases y 2 pistas retocadas) y «Exchange across zero» (19:42).
- `lista-para-main`: c/qu/z y J'aime (19:42); con las 3 de antes, 5 salen mañana.
- Fichas nuevas en `propuesta`: «Dies, mesos i estacions» (ca) y «a or an?» (en) (21:11).
