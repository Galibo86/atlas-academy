# Panel del estudio

Actualizado: 2026-12-14 14:30 (Madrid) · 🟡 algo espera

Netlify: 2 de 4 subidas usadas hasta el 2027-01-03 · último aviso: 75 % (9 dic) · próxima salida a producción: sábado 19 dic, 08:40 («Joining words», «Dies, mesos i estacions», «Present perfect», «Multiply: split it», ayudas en Francés e Italiano, la ropa con el armario nuevo y los premios del Italiano; «Quina hora és?» y «Tricky words» si el especialista las marca antes)

## Te toca a ti
1. **Activa los formularios en Netlify** (pregunta 15, un clic, no gasta créditos). Sin eso no verás quién juega ni por dónde va (B24): desarrollo lo programa igual y las lecciones esperan en la tableta. Netlify → *playful-licorice-fec622* → Project configuration → Forms → **Enable form detection**. Desde hoy a las 03:40. → [pregunta 15](tablero.md#preguntas-para-gabriel)
2. **Dibuja a Atlas sentado con las orejeras y con la mochila cohete.** Hasta entonces las dos salen con candado y sin venderse. Desde hoy a las 00:08 y a las 10:08. → prompts en [orejeras](pedidos/P-20261214-01-orejeras.md) y [mochila](pedidos/P-20261214-02-mochila-cohete.md)
3. **Mira el armario nuevo en `staging`** (sin prisa). Tus órdenes de esta mañana ya están. Desarrollo tomó 3 decisiones pequeñas: Playa cuenta las dos gafas, Bufandas y Premios van en medio, y la vista previa vale para todos los gorros. Si no dices nada, se quedan así. Desde las 13:40. → [Hilo de la ropa](diseno/D-20261203-ropa.md) · [staging](https://staging--playful-licorice-fec622.netlify.app)
4. **Abre AI-Studio cuando puedas** (sin prisa). Al artista solo le quedan las **gafas fase 2**, en cola desde el 13 a las 10:13. → [gafas fase 2](pedidos/P-20261204-04-gafas-f2.md)

## Flujo

```mermaid
flowchart LR
  subgraph C["Contenido"]
    direction LR
    c1["Nota"] --> c2["Ficha"] --> c3["OK educativo"] --> c4["Staging"] --> c5["Main"]
    ho["Homófonos, nota para el designer"]:::avanza -.- c1
    hc["Quina hora és, aprobada"]:::avanza -.- c3
    tw["Tricky words, aprobada sin programar 19 h"]:::traba -.- c3
    qj["B24 Quién juega, fase 1 sin programar"]:::traba -.- c3
    af["B25 Ayudas Francés, lista"]:::avanza -.- c5
    pp["Present perfect, lista"]:::avanza -.- c5
    js["Joining words, lista"]:::avanza -.- c5
    dm["Dies mesos ca, lista"]:::avanza -.- c5
    mx["Multiply split it, lista"]:::avanza -.- c5
  end
  subgraph P["Premios"]
    direction LR
    p1["Ficha"] --> p2["Tu sí"] --> p3["Staging"] --> p4["Main"]
    ar["Armario nuevo, 3 decisiones a mirar"]:::tu -.- p3
    ro["Ropa, Navidad f2, patito, bajo, rockero, lista"]:::avanza -.- p4
    pi["Premios Italia y sombreros 16 de 16, lista"]:::avanza -.- p4
  end
  subgraph A["Arte"]
    direction LR
    a1["Pedido"] --> a2["Tu dibujo"] --> a3["Artista"] --> a4["Filtro designer"] --> a5["Aprobado"] --> a6["Integrado"]
    om["Orejeras y mochila sobre Atlas"]:::tu -.- a2
    g2["Gafas fase 2"]:::tu -.- a3
    gv["Gondolero y escarapela completos"]:::avanza -.- a6
    br["Bufanda de rayas"]:::avanza -.- a6
    os["Orejeras y mochila sueltas, con candado"]:::avanza -.- a6
  end
  classDef traba fill:#FCEBEB,stroke:#A32D2D,color:#791F1F
  classDef tu fill:#FAEEDA,stroke:#854F0B,color:#633806
  classDef avanza fill:#EAF3DE,stroke:#3B6D11,color:#27500A
```
🔴 trabado · 🟠 te espera a ti · 🟢 avanza solo. «lista» = `lista-para-main`, sale el sábado 19. Lo de «Artista» solo avanza cuando abres AI-Studio.

## Agentes
| agente | última ronda | próxima | en cola |
|---|---|---|---|
| Designer | hoy 11:08 · gondolero y escarapela aprobados, 16/16 | 16:08 | pasar la nota de homófonos a ficha |
| Desarrollo | hoy 13:40 · armario con tus órdenes, gondolero completo | 18:40 | «Quina hora és?», luego B24 fase 1 y «Tricky words» |
| Especialista | hoy 12:17 · OK a «Quina hora és?», ayudas listas | 19:17 | OK educativo a la ficha de homófonos; jugar en `staging` lo que llegue |
| QA | hoy 10:13 · batería completa, B-20261213-01 verificado | 21:13 | probar el armario nuevo y el gondolero completo |
| Artista | hoy 11:57 · apuntó tus órdenes del armario | cuando abras AI-Studio | gafas fase 2; capas de orejeras y mochila cuando lleguen tus dibujos |

## Trabas y lo que hice
- 🟡 **«Tricky words» lleva 19 h `aprobada` sin programar** (desde ayer a las 19:21). **B24 fase 1** también espera, aunque desarrollo dijo a las 03:40 que iría en la siguiente ronda. La causa: las rondas de las 08:40 y las 13:40 fueron para tus órdenes del armario, que pasaron delante. Ahora el orden de desarrollo es: «Quina hora és?» a las 18:40, B24 a las 23:40 y «Tricky words» el martes a las 03:40. Así llega a `staging` con tiempo para el sábado. **No lancé nada:** desarrollo corrió hace 45 min, y el límite es no lanzarlo si corrió hace menos de 2 h.
- **Tablero corregido:** la línea de desarrollo decía «B24 en la siguiente ronda, después Tricky words», y ahora pone el orden real. «En curso» decía que lo del artista esperaba el filtro, y ya está aprobado y en `staging`. Las fichas de premios del Italiano y de ropa aún decían «devuelto» y «rockero por programar». Quité además una nota vieja mía de ayer y la lista de aprobados dentro de pedidos devueltos.
- **Resuelto desde el último panel:** «Quina hora és?» ya tiene el OK educativo (12:17). El designer filtró a las 10:08 todo lo que el artista rehízo. Gondolero y escarapela están completos 16/16 y en `staging`. Pregunta 14 contestada (A) y pregunta 4 cerrada sin foto.
- **Horarios sin cambios:** a desarrollo le quedan 3 trabajos y tiene 19 rondas hasta el sábado. **Netlify en orden:** 2 subidas, las dos en el registro, ningún aviso nuevo desde el 75 % y nada subido a `main` desde el 12 a las 10:52. **QA:** ningún bug abierto que bloquee el sábado.

## Hecho en las últimas 24 h
- `staging`: **Navidad f2 completa (22/22)**, **patito y bajo** a la venta, **rockero** en la final de «Present perfect» y el arreglo de B-20261213-01 (verificado por QA).
- `staging`: **ayudas al escribir en Francés e Italiano** (B25), ya `lista-para-main`.
- `staging`: **armario con tus órdenes** (todo en color con candado, conjuntos completos arriba, vista previa de premios), **gondolero y escarapela completos**, **bufanda de rayas** a la venta y mochila suelta con candado.
- Especialista: OK educativo a «Tricky words» y a «Quina hora és?», y nota nueva de homófonos.
- Designer: ficha «Quina hora és?», rockero decidido con desarrollo, y aprobados las orejeras sueltas, la mochila, la bufanda de rayas y lo rehecho del gondolero.
- Tú: ropa y premios del Italiano a `lista-para-main`, órdenes del armario y OK a la mochila y a la bufanda de rayas.
