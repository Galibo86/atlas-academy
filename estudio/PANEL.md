# Panel del estudio

Actualizado: 2026-12-14 19:35 (Madrid) · 🟡 algo espera

Netlify: 2 de 4 subidas usadas hasta el 2027-01-03 · último aviso: 75 % (9 dic) · próxima salida a producción: sábado 19 dic, 08:40 («Joining words», «Dies, mesos i estacions», «Present perfect», «Multiply: split it», ayudas en Francés e Italiano, la ropa con el armario nuevo y los premios del Italiano; también «Quina hora és?», «Tricky words» y «Homophones» si llegan a tiempo y el especialista las marca antes)

## Te toca a ti
1. **Activa los formularios en Netlify** (pregunta 15, un clic, no gasta créditos). Sin eso no verás quién juega ni por dónde va (B24). Desarrollo lo programa igual, y las lecciones esperan en la tableta. Netlify → *playful-licorice-fec622* → Project configuration → Forms → **Enable form detection**. Desde hoy a las 03:40. → [pregunta 15](tablero.md#preguntas-para-gabriel)
2. **Dibuja a Atlas sentado con las orejeras y con la mochila cohete.** Hasta entonces las dos salen con candado y sin venderse. Desde hoy a las 00:08 y a las 10:08. → prompts en [orejeras](pedidos/P-20261214-01-orejeras.md) y [mochila](pedidos/P-20261214-02-mochila-cohete.md)
3. **Mira el armario nuevo en `staging`** (sin prisa). Desarrollo tomó 3 decisiones pequeñas: Playa cuenta las dos gafas, Bufandas y Premios van en medio, y la vista previa vale para todos los gorros. Si no dices nada, se quedan así. Desde las 13:40. → [Hilo de la ropa](diseno/D-20261203-ropa.md) · [staging](https://staging--playful-licorice-fec622.netlify.app)
4. **Abre AI-Studio cuando puedas** (sin prisa). Al artista solo le quedan las **gafas fase 2**, en cola desde el 13 a las 10:13. → [gafas fase 2](pedidos/P-20261204-04-gafas-f2.md)

## Flujo

```mermaid
flowchart LR
  subgraph C["Contenido"]
    direction LR
    c1["Nota"] --> c2["Ficha"] --> c3["OK educativo"] --> c4["Staging"] --> c5["Main"]
    hn["Ha o a, nota para el designer"]:::avanza -.- c1
    ho["Homophones, aprobada"]:::avanza -.- c3
    tw["Tricky words, aprobada sin programar 24 h"]:::traba -.- c3
    qj["B24 Quién juega, fase 1 sin programar"]:::traba -.- c3
    hc["Quina hora és, cambios, una pista"]:::avanza -.- c4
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
    gv["Gondolero, escarapela, bufanda de rayas"]:::avanza -.- a6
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
| Designer | hoy 16:08 · homófonos pasados a ficha | 21:08 | pasar la nota «ha / a, -aba / -ía» a ficha |
| Desarrollo | hoy 18:40 · «Quina hora és?» en staging | 23:40 | arreglo de pista de «Quina hora és?», B24 fase 1, «Tricky words», «Homophones» |
| Especialista | hoy 19:17 · OK a Homophones, hora en cambios | mañana 12:17 | volver a jugar «Quina hora és?» con el arreglo |
| QA | hoy 10:13 · batería completa, B-20261213-01 verificado | 21:13 | probar armario, gondolero y «Quina hora és?» |
| Artista | hoy 11:57 · apuntó tus órdenes del armario | cuando abras AI-Studio | gafas fase 2; capas de orejeras y mochila con tus dibujos |

## Trabas y lo que hice
- 🟡 **«Tricky words» lleva 24 h `aprobada` sin programar** (desde ayer a las 19:17) y **B24 fase 1** espera a desarrollo desde hoy a las 03:40. La causa: tus órdenes del armario y «Quina hora és?» pasaron delante. Ahora la cola de desarrollo tiene 4 cosas: el arreglo de pista de «Quina hora és?», B24 fase 1, «Tricky words» y «Homophones». Con 18 rondas hasta el sábado, llegan a `staging` con tiempo para que el especialista las juegue. **No lancé nada:** desarrollo corrió hace 45 min, y el límite es no lanzarlo si corrió hace menos de 2 h.
- **Al día desde el último panel:** «Quina hora és?» llegó a `staging` (18:40). El especialista la jugó a las 19:17 y la puso en `cambios` por una pista que confunde a Feli con *una*. El arreglo es de una línea y es para desarrollo: no hace falta rehacer la ficha. A la misma hora dio el OK a «Homophones» y dejó una nota nueva para el designer, la de *ha / a* y *-aba / -ía*. El designer la coge a las 21:08.
- **Tablero corregido:** la tabla de fichas aún decía «Homophones» en `propuesta` y «Quina hora és?» en `en-staging`. Puse sus estados reales y la cola de desarrollo al día.
- **Horarios sin cambios:** a desarrollo le quedan 4 trabajos y tiene 18 rondas hasta el sábado. **Netlify en orden:** 2 subidas, las dos en el registro, ningún aviso nuevo desde el 75 % y nada subido a `main` desde el 12 a las 10:52. **QA:** ningún bug abierto que bloquee el sábado (B-20261213-01, `baja`, verificado en `staging`).

## Hecho en las últimas 24 h
- `staging`: **«Quina hora és?»** (nivel 5 de Catalán, reloj de agujas); el especialista aceptó las 4 decisiones de desarrollo.
- `staging`: **ayudas al escribir en Francés e Italiano** (B25), ya `lista-para-main`.
- `staging`: **armario con tus órdenes**, **gondolero y escarapela completos**, **bufanda de rayas** a la venta, mochila suelta con candado, y **patito, bajo y rockero**.
- Especialista: OK educativo a «Quina hora és?» y a «Homophones», ayudas `lista-para-main`, y notas de homófonos y de *ha / a*.
- Designer: ficha de homófonos, y aprobados lo rehecho del gondolero, la mochila suelta y la bufanda de rayas.
- Tú: órdenes del armario, OK a la mochila y a la bufanda de rayas, y pregunta 4 cerrada.
