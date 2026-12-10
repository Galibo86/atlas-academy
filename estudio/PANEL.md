# Panel del estudio

Actualizado: 2026-12-10 19:30 (Madrid) · 🟡 algo espera

Netlify: 0 de 5 subidas usadas hasta el 2027-01-03 · último aviso: 75 % (9 dic) · próxima salida a producción: sábado 12 dic, 08:40 («¿Lleva tilde?», «Nombres fins a 100», «Parole gemelle»; y c/qu/z y J'aime si el especialista las marca antes)

## Te toca a ti
1. **Contesta la pregunta 12 antes del sábado 12 a las 08:40** (sí/no): en `main` «A letter to the zoo» queda fuera de la pantalla de niveles y Feli no puede abrirla. Si no contestas, el arreglo espera al sábado 19. Desde el 9 dic 14:01. → [pregunta 12](tablero.md#preguntas-para-gabriel) · probar en [staging](https://staging--playful-licorice-fec622.netlify.app) → Inglés
2. **Abre AI-Studio para la Navidad fase 2** (bufanda + abrigo en 11 poses). Urgente por fechas; `pendiente` desde el 6 dic (4 días) y el artista solo corre en tu ordenador. → [pedido](pedidos/P-20261204-03-navidad-f2.md)
3. **Dibuja las 3 gafas** (sol, leer, estrellas) → `AI-Studio/referencias/ejemplos/`. Bloquean gafas fase 1 y 2. Desde el 3 dic. → `→ Gabriel: hecho` en la [pregunta 3](tablero.md#preguntas-para-gabriel)
4. **Contesta la pregunta 11**: ¿escarapela tricolor como premio de la final de «Parole gemelle»? Sale el sábado a `main`: si no contestas, con bolsa de galletas. Desde el 9 dic 11:11. → [pregunta 11](tablero.md#preguntas-para-gabriel)
5. **OK o cambiar, 2 decisiones de desarrollo** (si no contestas, se quedan así):
   - Premio del Italiano que llega tarde → se da en el siguiente momento de premio, también en «Parole gemelle». Desde hoy 03:58. → [Hilo de Parole gemelle](diseno/D-20261209-parole-gemelle.md#hilo)
   - Atlas no cambia de postura al decir «Italian is open!». Desde el 9 dic 14:01. → [Hilo de premios Italia](diseno/D-20261208-premios-italiano.md#hilo)
6. **Di sí o no a una 2.ª ronda diaria del especialista** (12:17 y 19:47): hoy otra vez lo de la tarde (2 fichas nuevas, J'aime) esperaba hasta mañana y he tenido que lanzar una ronda extra. Si no dices nada, la pongo el lunes 14. Desde el 9 dic 19:25. → contesta en el chat o en el [tablero](tablero.md)
7. **Dibujos de Italia**: sombrero y camiseta de gondolero, bufanda de Italia, banderita. Mientras, el Italiano da bolsas. Desde el 9 dic 11:10. → [prompts](prompts-ropa.md) · pedidos [gondolero](pedidos/P-20261208-01-gondolero.md) y [armario](pedidos/P-20261208-02-italia-armario.md)
8. *(Opcional)* **Otra foto de la hoja de catalán**, sin nombres. → [pregunta 4](tablero.md#preguntas-para-gabriel)

## Flujo

```mermaid
flowchart LR
  subgraph C["Contenido"]
    direction LR
    c1["Nota"] --> c2["Ficha"] --> c3["OK educativo"] --> c4["Staging"] --> c5["Main"]
    ap["Apòstrof ca"]:::avanza -.- c2
    ze["Restas con cero"]:::avanza -.- c2
    cq["c/qu/z g/gu es"]:::avanza -.- c4
    fr["J'aime fr"]:::avanza -.- c4
    ag["Aviso gorro it"]:::avanza -.- c4
    nv12["Arreglo niveles"]:::tu -.- c4
    ac["Acentuación es, sábado"]:::avanza -.- c5
    ca["Nombres 100 ca, sábado"]:::avanza -.- c5
    pg["Parole gemelle it, sábado"]:::avanza -.- c5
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
🔴 trabado · 🟠 te espera a ti · 🟢 avanza solo. En Contenido, «Main, sábado» = `lista-para-main`, sale el sábado 12. Apòstrof y Restas con cero están en ficha `propuesta`, esperando el OK educativo (ronda extra del especialista en marcha).

## Agentes
| agente | última ronda | próxima | en cola |
|---|---|---|---|
| Designer | 10 dic 16:08 · 2 fichas nuevas en propuesta | 21:08 | nada nuevo; pendiente §7 de `decisiones.md` |
| Desarrollo | 10 dic 18:40 · J'aime a staging | 23:40 | nada `aprobada`; Apòstrof y Restas con cero si llega el OK; sábado 08:40 subida a `main` |
| Especialista | ronda extra 19:24 (en marcha) · antes 12:17: 2 OK, 3 lista-para-main | mañana 12:17 | OK educativo de Apòstrof y Restas con cero; jugar c/qu/z y J'aime |
| Artista | — (solo en tu ordenador) | cuando abras AI-Studio | Navidad fase 2 |

## Trabas y lo que hice
- **Navidad fase 2 y gafas te esperan a ti más de 48 h.** No puedo lanzar al artista ni dibujar. → Puntos 2 y 3.
- **Pregunta 12 tiene fecha**: la subida del sábado es la única de la semana. → Punto 1.
- **El especialista tenía 4 cosas hasta mañana 12:17** (2 fichas `propuesta` desde las 16:11, c/qu/z en `staging` desde las 13:51, J'aime desde las 18:49) y desarrollo no tiene nada `aprobada` para sus rondas de esta noche. → **Ronda extra del especialista lanzada a las 19:24** (sin repetir la planificación del jueves). Con su OK, desarrollo puede programar las 2 fichas esta noche y el especialista jugarlas mañana.
- **`decisiones.md` §7** sigue diciendo que «Parole gemelle» está «aprobada, por programar» (ya está `lista-para-main`) y que Catalán tiene «Nombres fins a 100» en `propuesta` (está `lista-para-main`; falta «L’apòstrof» en `propuesta`). Es del designer: ronda de las 21:08.
- **Tablero corregido**: la pregunta 4 decía que «L’apòstrof» ya tenía OK educativo y estaba en `staging` (está en `propuesta`); la tabla de Educación ponía J'aime `aprobada` (está `en-staging`).
- Horarios: sin cambios. Netlify: ninguna subida a `main` desde la regla; ningún aviso nuevo (el último, 75 %).

## Hecho en las últimas 24 h
- `staging`: J'aime, Francés nivel 5 (18:49), c/qu/z · g/gu/gü y retoques de Parole gemelle (13:51), aviso de gorro en italiano (08:43), Parole gemelle (03:58), Nombres fins a 100 (00:00).
- OK educativo: c/qu/z y J'aime (12:36).
- `lista-para-main`: «¿Lleva tilde?», «Nombres fins a 100» y «Parole gemelle» (12:36); salen el sábado.
- Fichas nuevas en `propuesta`: «L’apòstrof» (ca) y «Exchange across zero» (Maths) (16:11).
- Tu respuesta: pregunta 13, premios de siempre para «L’apòstrof».
