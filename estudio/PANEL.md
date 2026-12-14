# Panel del estudio

Actualizado: 2026-12-14 09:30 (Madrid) · 🟡 algo espera

Netlify: 2 de 4 subidas usadas hasta el 2027-01-03 · último aviso: 75 % (9 dic) · próxima salida a producción: sábado 19 dic, 08:40 («Joining words», «Dies, mesos i estacions», «Present perfect», «Multiply: split it», la ropa con Navidad f2, patito, bajo y rockero, y los premios del Italiano; las ayudas de Francés si el especialista las marca antes)

## Te toca a ti
1. **Activa los formularios en Netlify** (pregunta 15, un clic, no gasta créditos). Es lo que deja ver quién juega y por dónde va (B24). Netlify → proyecto *playful-licorice-fec622* → Project configuration → Forms → **Enable form detection**. Si no lo haces, desarrollo programa el envío igual y las lecciones se guardan en la tableta hasta que lo actives. Desde hoy a las 03:40. → [pregunta 15](tablero.md#preguntas-para-gabriel)
2. **Dibuja a Atlas sentado con las orejeras y con la mochila cohete** (pregunta 14). Sin esos dibujos no se ven puestas sobre Atlas. Mientras tanto ya están en el armario de `staging` como «Próximamente», en color con candado (la opción A). Desde hoy a las 00:08. → prompts en [orejeras](pedidos/P-20261214-01-orejeras.md) y [mochila](pedidos/P-20261214-02-mochila-cohete.md)
3. **Abre AI-Studio cuando puedas** (sin prisa). Esta mañana el artista rehízo todo lo devuelto. Solo le quedan las **gafas fase 2**, en cola desde el 13 a las 10:13. → [gafas fase 2](pedidos/P-20261204-04-gafas-f2.md)
4. *(Opcional, desde el 5 dic)* **Manda otra foto de la hoja de catalán**, sin nombres. → [pregunta 4](tablero.md#preguntas-para-gabriel)

## Flujo

```mermaid
flowchart LR
  subgraph C["Contenido"]
    direction LR
    c1["Nota"] --> c2["Ficha"] --> c3["OK educativo"] --> c4["Staging"] --> c5["Main"]
    hc["Quina hora és, espera OK 13 h"]:::traba -.- c3
    tw["Tricky words, aprobada sin programar"]:::traba -.- c3
    qj["B24 Quién juega, fase 1 en cola"]:::tu -.- c3
    af["B25 Ayudas Francés"]:::avanza -.- c4
    pp["Present perfect, lista"]:::avanza -.- c5
    js["Joining words, lista"]:::avanza -.- c5
    dm["Dies mesos ca, lista"]:::avanza -.- c5
    mx["Multiply split it, lista"]:::avanza -.- c5
  end
  subgraph P["Premios"]
    direction LR
    p1["Ficha"] --> p2["Tu sí"] --> p3["Staging"] --> p4["Main"]
    ro["Ropa, Navidad f2, patito, bajo, rockero, lista"]:::avanza -.- p4
    pi["Premios Italia y sombreros, lista"]:::avanza -.- p4
  end
  subgraph A["Arte"]
    direction LR
    a1["Pedido"] --> a2["Tu dibujo"] --> a3["Artista"] --> a4["Filtro designer"] --> a5["Aprobado"] --> a6["Integrado"]
    om["Orejeras y mochila sobre Atlas"]:::tu -.- a2
    g2["Gafas fase 2"]:::tu -.- a3
    gv["Gondolero curious, happy y 2 videos sad"]:::avanza -.- a4
    mc["Mochila cohete suelta"]:::avanza -.- a4
    os["Orejeras sueltas, Próximamente"]:::avanza -.- a6
  end
  classDef traba fill:#FCEBEB,stroke:#A32D2D,color:#791F1F
  classDef tu fill:#FAEEDA,stroke:#854F0B,color:#633806
  classDef avanza fill:#EAF3DE,stroke:#3B6D11,color:#27500A
```
🔴 trabado · 🟠 te espera a ti · 🟢 avanza solo. «lista» = `lista-para-main`, sale el sábado 19. Lo de «Artista» solo avanza cuando abres AI-Studio.

## Agentes
| agente | última ronda | próxima | en cola |
|---|---|---|---|
| Designer | hoy 06:08 · sin novedades | 11:08 | filtrar la mochila, el gondolero (3) y el video `sad` de la escarapela, que el artista rehízo a las 08:25 |
| Desarrollo | hoy 08:40 · armario bloqueado en color, orejeras «Próximamente» | 13:40 | B24 fase 1 (envío), luego «Tricky words» |
| Especialista | ayer 19:17 · OK a Tricky words, nota l'hora | 12:17 | OK educativo a «Quina hora és?»; jugar B25 para `lista-para-main` |
| QA | ayer 22:50 · batería ampliada, staging y prod verdes | 10:13 | verificar el arreglo de B-20261213-01 |
| Artista | hoy 08:25 · gondolero, videos sad y mochila rehechos | cuando abras AI-Studio | gafas fase 2; capas de orejeras y mochila cuando lleguen tus dibujos |

## Trabas y lo que hice
- 🟡 **«Quina hora és?» lleva 13 h esperando el OK educativo** (en `propuesta` desde ayer a las 21:00). No lancé una ronda extra: la del especialista es a las 12:17, dentro de menos de 3 h.
- 🟡 **«Tricky words» lleva 14 h `aprobada` sin programar.** Desarrollo hizo antes las ayudas de Francés (B25) y lo del armario que pediste esta mañana. En su cola va primero B24 fase 1 y después «Tricky words». No lancé nada: corrió hace 50 min y vuelve a las 13:40. Si no llega a `staging` y a `lista-para-main` antes del sábado, sale el 9 de enero.
- 🟡 **Gondolero y escarapela siguen en `devuelto`, aunque el artista ya los rehízo** (08:25). La mochila sí la pasó a `entregado`. Lo dejé dicho en el tablero para que el designer los filtre a las 11:08. El estado es del artista: al entregar debería poner `entregado`.
- **Tablero corregido:** la mochila figuraba `devuelto` y está `entregado`. «En curso» decía que el artista no tenía nada hecho. En el gondolero y la escarapela se anota lo rehecho.
- **Resuelto desde el último panel:** dónde se gana el rockero (en la final de «Present perfect», ya en `staging`). QA no ve nada que bloquee el sábado: un solo bug, de severidad baja y ya arreglado en `staging`.
- **Horarios sin cambios:** el ritmo encaja con la carga. **Netlify en orden:** 2 subidas, las dos en el registro, ningún aviso nuevo desde el 75 % y nada subido a `main` desde el 12 a las 10:52.

## Hecho en las últimas 24 h
- `staging`: **Navidad f2 completa (22/22)** y los sombreros de gondolero en el armario. **Patito y bajo** a la venta, y el **rockero** se gana en la final de «Present perfect». **Ayudas al escribir en Francés e Italiano** (B25).
- `staging` (pedido tuyo de esta mañana): **armario con todo lo que tiene dibujo**; lo bloqueado se ve en color con candado y las orejeras salen como «Próximamente». También el arreglo del bug B-20261213-01.
- Tú: ropa y premios del Italiano a `lista-para-main` para el sábado 19; el gondolero se ve en el armario antes de ganarlo, bloqueado.
- Designer: ficha «Quina hora és?»; rockero decidido con desarrollo; orejeras sueltas aprobadas.
- Especialista: OK educativo a «Tricky words», «Multiply» `lista-para-main` y nota «L'hora amb quarts».
- Artista: rehechos el gondolero `curious` y `happy`, los 2 videos `sad` y la mochila cohete. QA empezó a probar: staging y prod en verde.
