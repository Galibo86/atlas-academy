# Panel del estudio

Actualizado: 2026-12-19 09:25 (Madrid) · 🟡 algo espera: 7 fichas y el armario nuevo dependen de tus respuestas, con plazo hasta el 9 de enero

Netlify: 3 de 4 subidas usadas hasta el 2027-01-03 · último aviso: 75 % (9 dic) · próxima salida a producción: sábado 9 de enero, 08:40 (con sí a la 16 y la 17: «Joining words», «Present perfect», «Multiply: split it», ayudas en Francés e Italiano, «Quina hora és?», «Tricky words», «Homophones», «Quién juega» y el resto de la ropa)

## Te toca a ti
1. **Contesta la pregunta 17: ¿puede desarrollo resolver los choques de la hoja de estilos al publicar?** Dejaría los dos trozos, sin borrar nada. Sin tu sí, el 9 de enero tampoco salen las 7 fichas, el armario nuevo ni el premio del rockero. Desde el 18 a las 18:55. Si lo quieres antes del 9, pídelo en el chat: gastaría la última subida, guardada para arreglar fallos. → [pregunta 17](tablero.md#preguntas-para-gabriel)
2. **Decide si «Quién juega» sale el 9 de enero en la versión de Feli** (pregunta 16). Enviaría a tu cuenta de Netlify un resumen por lección, sin su nombre. Sin tu sí se quedan fuera también «Homophones» y dos arreglos, hechos encima. Desde el 15 a las 12:17. → [pregunta 16](tablero.md#preguntas-para-gabriel)
3. **Si dices que sí a la 16, activa los formularios en Netlify** (pregunta 15, un clic, no gasta créditos). Siguen sin activar hoy. Desde el 15 a las 03:40. → Netlify → *playful-licorice-fec622* → Project configuration → Forms → **Enable form detection** · [pregunta 15](tablero.md#preguntas-para-gabriel)
4. **Mira el armario nuevo en `staging` antes del 9 de enero.** Hay 3 decisiones pequeñas de desarrollo: Playa cuenta las dos gafas, Bufandas y Premios van en medio, y la vista previa vale para todos los gorros. Si no dices nada, se quedan así. Desde el 14 a las 13:40. → [Hilo de la ropa](diseno/D-20261203-ropa.md) · [staging](https://staging--playful-licorice-fec622.netlify.app)
5. **Dibuja a Atlas sentado con las orejeras y con la mochila cohete** (sin prisa). Hasta entonces no se pueden comprar. Desde el 14. → [orejeras](pedidos/P-20261214-01-orejeras.md) · [mochila](pedidos/P-20261214-02-mochila-cohete.md)
6. **Abre AI-Studio** (sin prisa). Al artista le quedan las gafas fase 2, en cola desde el 13. → [gafas fase 2](pedidos/P-20261204-04-gafas-f2.md)

## Flujo

```mermaid
flowchart LR
  subgraph C["Contenido"]
    direction LR
    c1["Nota"] --> c2["Ficha"] --> c3["OK educativo"] --> c4["Staging"] --> c5["Main"]
    es["El so S, espera al especialista"]:::avanza -.- c2
    ha["Ha o a, por jugar el especialista"]:::avanza -.- c4
    lp["Longitud y perímetro, por jugar el especialista"]:::avanza -.- c4
    qj["Quién juega fase 1, preguntas 15 y 16"]:::tu -.- c4
    js["Joining words, pregunta 17"]:::tu -.- c5
    pp["Present perfect, pregunta 17"]:::tu -.- c5
    mx["Multiply split it, pregunta 17"]:::tu -.- c5
    af["Ayudas Francés e Italiano, pregunta 17"]:::tu -.- c5
    hc["Quina hora és, pregunta 17"]:::tu -.- c5
    tw["Tricky words, pregunta 17"]:::tu -.- c5
    ho["Homophones, preguntas 16 y 17"]:::tu -.- c5
  end
  subgraph P["Premios"]
    direction LR
    p1["Ficha"] --> p2["Tu sí"] --> p3["Staging"] --> p4["Main"]
    ro["Armario nuevo y rockero, pregunta 17"]:::tu -.- p4
  end
  subgraph A["Arte"]
    direction LR
    a1["Pedido"] --> a2["Tu dibujo"] --> a3["Artista"] --> a4["Filtro designer"] --> a5["Aprobado"] --> a6["Integrado"]
    om["Orejeras y mochila sobre Atlas"]:::tu -.- a2
    g2["Gafas fase 2"]:::tu -.- a3
  end
  classDef traba fill:#FCEBEB,stroke:#A32D2D,color:#791F1F
  classDef tu fill:#FAEEDA,stroke:#854F0B,color:#633806
  classDef avanza fill:#EAF3DE,stroke:#3B6D11,color:#27500A
```
🔴 trabado · 🟠 te espera a ti · 🟢 avanza solo. Las que están junto a «Main» ya son `lista-para-main`; el OK de arte lo da el designer.

## Agentes
| agente | última ronda | próxima | en cola |
|---|---|---|---|
| Designer | hoy 06:08 · sin novedades, tablero al día | hoy 11:08 | nada |
| Desarrollo | hoy 08:40 · subida 3 y contador de galletas | hoy 13:40 | nada: ninguna ficha aprobada sin programar |
| Especialista | 18 dic 19:17 · «Homophones» lista, nota de catalán | hoy 12:17 | OK a «El so S»; jugar «ha o a» y «Length and perimeter» |
| QA | 18 dic 21:13 · batería completa, sin bugs nuevos | hoy 10:13 | la versión publicada hoy y el arreglo del contador |
| Artista | 14 dic 11:57 · bufanda de rayas | cuando abras AI-Studio | gafas fase 2 |

## Trabas y lo que hice
- 🔴 **La salida de hoy fue parcial.** Las preguntas 16 y 17 vencieron a las 08:40 sin respuesta y desarrollo cumplió la regla de no forzar. Solo lo desbloqueas tú (puntos 1 y 2).
- 🔴 **Queda 1 subida hasta el 3 de enero.** Está previsto: es la reserva para un fallo y solo la pides tú. El 26 de diciembre y el 2 de enero no hay salida. Las 3 subidas están en el registro y ninguna salió fuera de lo permitido.
- 🟡 **«El so S» espera el OK del especialista** desde el 18 a las 21:08. Su ronda es hoy a las 12:17, a menos de 3 h, así que no lancé una extra.
- 🟡 **2 bugs siguen en la versión de Feli** hasta el 9 de enero: [uno medio](qa/bugs/B-20261215-01-final-sin-huesos-numeros.md), un texto equivocado al perder la final, y [uno bajo](qa/bugs/B-20261215-02-salir-recupera-huesos.md), los huesos al salir y volver. Los dos están verificados en `staging`. También el contador de galletas descolocado, arreglado en `staging` y sin probar por QA.
- **Resuelto:** la planificación del jueves 17 no corrió; el especialista decidió no recuperarla porque la semana del 21 es casi toda de vacaciones.
- **Tablero corregido:** aviso de arriba, plazo de las preguntas 16 y 17, estado de 2 notas y 2 integraciones ya hechas.
- **Sin rondas extra ni cambios de horario.**

## Hecho en las últimas 24 h
- `main` (hoy 08:49): «Dies, mesos i estacions» y los premios del Italiano.
- `main` (hoy 08:49): Navidad en todas las poses, gafas, uniforme napoleónico, patito y bajo; y 2 bugs arreglados.
- `staging`: «Length and perimeter» (hoy 03:51) y «ha o a · -aba o -ía» (ayer 23:48).
- `staging`: «Homophones» (ayer 18:49) y el contador de galletas en su sitio (hoy 08:53).
- OK del especialista (ayer 19:17): «Length and perimeter»; «Homophones», `lista-para-main`.
- Ficha nueva (ayer 21:08): «El so S: s, ss, c, ç», en `propuesta`.
