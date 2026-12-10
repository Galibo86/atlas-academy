# Panel del estudio

Actualizado: 2026-12-10 09:30 (Madrid) · 🟡 algo espera

Netlify: 0 de 5 subidas usadas hasta el 2027-01-03 · último aviso: 75 % (9 dic) · próxima salida a producción: sábado 12 dic, 08:40 (hoy no hay nada en `lista-para-main`; depende de lo que el especialista marque hoy a las 12:17: Acentuación, Nombres 100, Parole gemelle y el aviso de gorro en italiano)

## Te toca a ti
1. **Abre AI-Studio para la Navidad fase 2** (bufanda + abrigo en 11 poses). Urgente por fechas; `pendiente` desde el 6 dic (4 días) y el artista solo corre en tu ordenador. → [pedido](pedidos/P-20261204-03-navidad-f2.md)
2. **Contesta la pregunta 12 antes del sábado 12 a las 08:40** (sí/no): en `main` «A letter to the zoo» queda fuera de la pantalla de niveles. Con la regla nueva solo hay una subida por semana: si no contestas hoy, el arreglo espera al viernes 18. Desde ayer 14:01. → [pregunta 12](tablero.md#preguntas-para-gabriel) · probar en [staging](https://staging--playful-licorice-fec622.netlify.app) → Inglés
3. **Dibuja las 3 gafas** (sol, leer, estrellas) → `AI-Studio/referencias/ejemplos/`. Bloquean gafas fase 1 y 2. Desde el 3 dic. → `→ Gabriel: hecho` en la [pregunta 3](tablero.md#preguntas-para-gabriel)
4. **Di sí o no a una 2.ª ronda diaria del especialista** (12:17 y 19:47). Hoy lo que llega a `staging` por la tarde espera casi un día a su prueba. Si no dices nada, la pongo el lunes 14. Desde ayer 19:25. → contesta en el chat o en el [tablero](tablero.md)
5. **Contesta la pregunta 11**: ¿escarapela tricolor como premio de la final de «Parole gemelle»? Si no, bolsa de galletas. Desde ayer 11:11. → [pregunta 11](tablero.md#preguntas-para-gabriel)
6. **OK o cambiar, 2 decisiones de desarrollo** (si no contestas, se quedan así):
   - Premio del Italiano que llega tarde → se da en el siguiente momento de premio, también en «Parole gemelle». **Nueva**, desde hoy 03:58. → [Hilo de Parole gemelle](diseno/D-20261209-parole-gemelle.md#hilo)
   - Atlas no cambia de postura al decir «Italian is open!». Desde ayer 14:01. → [Hilo de premios Italia](diseno/D-20261208-premios-italiano.md#hilo)
7. **Dibujos de Italia**: sombrero y camiseta de gondolero, bufanda de Italia, banderita. Mientras, el Italiano da bolsas. Desde ayer 11:10. → [prompts](prompts-ropa.md) · pedidos [gondolero](pedidos/P-20261208-01-gondolero.md) y [armario](pedidos/P-20261208-02-italia-armario.md)
8. *(Opcional)* **Otra foto de la hoja de catalán**, sin nombres. → [pregunta 4](tablero.md#preguntas-para-gabriel)

## Flujo

```mermaid
flowchart LR
  subgraph C["Contenido"]
    direction LR
    c1["Nota"] --> c2["Ficha"] --> c3["OK educativo"] --> c4["Staging"] --> c5["Main"]
    cq["c/qu/z g/gu es"]:::traba -.- c3
    fr["J'aime fr"]:::traba -.- c3
    ac["Acentuación es"]:::traba -.- c4
    ca["Nombres 100 ca"]:::avanza -.- c4
    pg["Parole gemelle it"]:::avanza -.- c4
    ag["Aviso gorro it"]:::avanza -.- c4
    nv12["Arreglo niveles"]:::tu -.- c4
    it["Italiano 1-2"]:::avanza -.- c5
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
🔴 trabado · 🟠 te espera a ti · 🟢 avanza solo

## Agentes
| agente | última ronda | próxima | en cola |
|---|---|---|---|
| Designer | 10 dic 06:08 · sin novedades, 3.ª vacía seguida | 11:08 | nada (ninguna nota `para-designer`, ningún pedido `entregado`) |
| Desarrollo | 10 dic 08:40 · aviso de gorro italiano a staging | 13:40 | nada `aprobada`; c/qu/z o J'aime si el especialista las aprueba; sábado 08:40 subida a `main` |
| Especialista | 9 dic 14:24 (extra) · Italiano `lista-para-main`, nota Francés 5 | hoy 12:17 | OK a c/qu/z y J'aime; jugar Acentuación, Nombres 100, Parole gemelle y aviso de gorro; filas 6 y 8 de `mapa.md` |
| Artista | — (solo en tu ordenador) | cuando abras AI-Studio | Navidad fase 2 |

## Trabas y lo que hice
- **El especialista tiene cola desde ayer**: c/qu/z y J'aime en `propuesta` desde las 16:11 (17 h) y Acentuación en `staging` desde las 19:00 (14 h); además Nombres 100, Parole gemelle y el aviso de gorro. Su ronda es hoy a las 12:17 (en menos de 3 h): no lanzo extra. **Es su única ronda antes de la subida del viernes 08:40**: lo que no marque hoy `lista-para-main` espera al viernes 18. → Propuesta de 2.ª ronda diaria (punto 4).
- **`mapa.md` del especialista**: las filas 6 y 8 dicen `para-designer`, pero sus notas ya están `en-ficha` (lo avisó el designer). Le toca corregirlo hoy.
- **Navidad fase 2 y gafas te esperan a ti más de 48 h.** No puedo lanzar al artista ni dibujar. → Puntos 1 y 3.
- **Designer: 3 rondas vacías seguidas.** No frena nada: lo que espera es del especialista y tuyo. Horario sin cambios.
- **Tablero corregido**: «Parole gemelle» salía `aprobada` en la tabla de Educación (está en `staging`) y la pregunta 4 decía que «Nombres fins a 100» seguía en cola de desarrollo (está en `staging`).
- Netlify: sin subidas a `main` desde la regla; aviso más reciente, el del 75 %. Horarios: sin cambios. Rondas extra: ninguna.

## Hecho en las últimas 24 h
- `staging`: Parole gemelle (03:58), Nombres fins a 100 (00:00), «¿Lleva tilde?» (ayer 19:00), aviso de gorro en italiano (08:43).
- `main`: Italiano niveles 1-2 con premios en bolsas (ayer 18:40); pistas de Numbers to 1000 (ayer 14:01).
- OK educativo: Acentuación, Nombres fins a 100, Parole gemelle; Italiano `lista-para-main`.
- Fichas nuevas en `propuesta`: c/qu/z y g/gu/gü; Francés nivel 5 «J'aime, je n'aime pas».
- Regla nueva tuya: producción solo los sábados por la mañana (antes viernes), tope de 5 subidas hasta el 3 de enero.
