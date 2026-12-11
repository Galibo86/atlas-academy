# Panel del estudio

Actualizado: 2026-12-11 19:30 (Madrid) · 🟡 algo espera

Netlify: 0 de 5 subidas usadas hasta el 2027-01-03 · último aviso: 75 % (9 dic) · próxima salida a producción: sábado 12 dic, 08:40 (7 fichas: «¿Lleva tilde?», «Nombres fins a 100», «Parole gemelle», «c, qu, z · g, gu, gü», «J'aime», «L’apòstrof» y «Exchange across zero»; y «Dies, mesos» y «a or an?» si el especialista las da por buenas en la ronda extra que acabo de lanzar)

## Te toca a ti
1. **Contesta la pregunta 12 esta noche** (sí/no): mañana 08:40 es la única subida de la semana. En `main` «A letter to the zoo» ya queda fuera de la pantalla de niveles; mañana entra «Exchange across zero» y quizá «a or an?» (8.º y 9.º de Inglés) y, sin el arreglo, Feli no podrá tocar varios niveles. Si no contestas, el arreglo espera al sábado 19. Desde el 9 dic 14:01. → [pregunta 12](tablero.md#preguntas-para-gabriel) · probar en [staging](https://staging--playful-licorice-fec622.netlify.app) → Inglés
2. **Contesta la pregunta 11 esta noche**: ¿escarapela tricolor como premio de la final de «Parole gemelle»? Sale mañana a `main`: si no contestas, con bolsa de galletas. Desde el 9 dic 11:11. → [pregunta 11](tablero.md#preguntas-para-gabriel)
3. **Abre AI-Studio para la Navidad fase 2** (bufanda + abrigo en 11 poses). Urgente por fechas; `pendiente` desde el 6 dic (5 días) y el artista solo corre en tu ordenador. → [pedido](pedidos/P-20261204-03-navidad-f2.md)
4. **Dibuja las 3 gafas** (sol, leer, estrellas) → `AI-Studio/referencias/ejemplos/`. Bloquean gafas fase 1 y 2. Desde el 3 dic. → `→ Gabriel: hecho` en la [pregunta 3](tablero.md#preguntas-para-gabriel)
5. **OK o cambiar, 2 decisiones de desarrollo** (si no contestas, se quedan así):
   - Premio del Italiano que llega tarde → se da en el siguiente momento de premio, también en «Parole gemelle». Desde el 10 dic 03:58. → [Hilo de Parole gemelle](diseno/D-20261209-parole-gemelle.md#hilo)
   - Atlas no cambia de postura al decir «Italian is open!». Desde el 9 dic 14:01. → [Hilo de premios Italia](diseno/D-20261208-premios-italiano.md#hilo)
6. **Di sí o no a una 2.ª ronda diaria del especialista** (12:17 y 19:47): otra vez hoy el contenido llegó a `staging` después de su única ronda y he tenido que lanzar una ronda extra. Si no dices nada, la pongo el lunes 14. Desde el 9 dic 19:25. → contesta en el chat o en el [tablero](tablero.md)
7. **Dibujos de Italia**: sombrero y camiseta de gondolero, bufanda de Italia, banderita. Mientras, el Italiano da bolsas. Desde el 9 dic 11:10. → [prompts](prompts-ropa.md) · pedidos [gondolero](pedidos/P-20261208-01-gondolero.md) y [armario](pedidos/P-20261208-02-italia-armario.md)
8. *(Opcional)* **Otra foto de la hoja de catalán**, sin nombres. → [pregunta 4](tablero.md#preguntas-para-gabriel)

## Flujo

```mermaid
flowchart LR
  subgraph C["Contenido"]
    direction LR
    c1["Nota"] --> c2["Ficha"] --> c3["OK educativo"] --> c4["Staging"] --> c5["Main"]
    bs["because so en"]:::avanza -.- c2
    aa["a or an en"]:::avanza -.- c4
    dm["Dies mesos ca"]:::avanza -.- c4
    ag["Aviso gorro it"]:::avanza -.- c4
    nv12["Arreglo niveles"]:::tu -.- c4
    ac["Acentuación es, sábado"]:::avanza -.- c5
    ca["Nombres 100 ca, sábado"]:::avanza -.- c5
    pg["Parole gemelle it, sábado"]:::avanza -.- c5
    cq["c/qu/z es, sábado"]:::avanza -.- c5
    fr["J'aime fr, sábado"]:::avanza -.- c5
    ap["Apòstrof ca, sábado"]:::avanza -.- c5
    ze["Restas con cero, sábado"]:::avanza -.- c5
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
🔴 trabado · 🟠 te espera a ti · 🟢 avanza solo. En Contenido, «sábado» = `lista-para-main`, sale mañana 08:40. «because so» es ficha `propuesta` y espera el OK educativo; «a or an» y «Dies mesos» esperan que el especialista las juegue en `staging` (ronda extra en marcha desde las 19:24).

## Agentes
| agente | última ronda | próxima | en cola |
|---|---|---|---|
| Designer | 11 dic 16:08 · ficha because/so, §7 al día | 21:08 | nada; espera respuestas tuyas y entregas del artista |
| Desarrollo | 11 dic 18:40 · «a or an?» a staging | 23:40 | sábado 08:40 subida a `main` (7 fichas, 9 si llegan) |
| Especialista | ronda extra en marcha desde 19:24 (la normal, 12:17) | mañana 12:17 | jugar «Dies, mesos» y «a or an?»; OK educativo de «because, so» |
| Artista | — (solo en tu ordenador) | cuando abras AI-Studio | Navidad fase 2 |

## Trabas y lo que hice
- **«Dies, mesos» y «a or an?» se quedaban fuera de la subida de mañana** (en `staging` desde 13:56 y 18:53; el especialista no corría hasta mañana 12:17). → **Ronda extra del especialista lanzada a las 19:24** (la única de hoy), con las dos fichas y además el OK educativo de «because, so» (`propuesta` desde 16:10).
- **Preguntas 11 y 12 con fecha**: mañana 08:40 es la única subida de la semana. «a or an?» y «because, so» serían los niveles 9.º y 10.º de Inglés: dependen del arreglo de la pregunta 12. → Puntos 1 y 2.
- **Navidad fase 2 y gafas te esperan a ti más de 48 h.** No puedo lanzar al artista ni dibujar. → Puntos 3 y 4.
- **El ritmo del especialista no encaja**: otra ronda extra hoy por lo mismo. Propuesta: 2.ª ronda diaria a las 19:47 desde el lunes 14 si no dices que no. → Punto 6.
- Resuelto desde el panel de las 14:30: `decisiones.md` §7 ya está al día (designer, 16:10).
- Tablero: coincide con los estados, nada que corregir. Horarios: sin cambios. Netlify: ninguna subida a `main` desde la regla; ningún aviso nuevo (el último, 75 %).

## Hecho en las últimas 24 h
- `staging`: «a or an?» (18:53); «Dies, mesos i estacions» y retoque de pista de «L’apòstrof» (13:56); «Exchange across zero» (03:55); «L’apòstrof» y retoques de c/qu/z y J'aime (ayer 23:55).
- OK educativo: «Dies, mesos i estacions» y «a or an?» (12:35).
- `lista-para-main`: «L’apòstrof» y «Exchange across zero» (12:35); c/qu/z y J'aime (ayer 19:42). Son 7 para mañana.
- Ficha nueva: «Joining words» (because, so, before, after) en `propuesta` (16:10).
