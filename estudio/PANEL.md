# Panel del estudio

Actualizado: 2026-12-19 19:25 (Madrid) · 🟡 algo espera: el bloque de hoy está completo y solo falta tu orden

Netlify: 3 de 4 subidas usadas hasta el 2027-01-03 · último aviso: 75 % (9 dic) · próxima salida a producción: **hoy, sábado 19, cuando tú lo digas** (el bloque entero); después, sábado 9 de enero

## Te toca a ti
1. **Da la orden de subir el bloque, en el chat del Proyecto.** Está completo desde las 18:55, con los dos cambios que pediste a las 14:26: «Letras que suenan igual» y Atlas en pequeño en el mapa. Gasta la última subida: después no sale nada, ni arreglos, hasta el 4 de enero. Desarrollo lo probó entero sin fallos; QA aún no. Si quieres esa segunda prueba, espera a su ronda de las 21:13. → [qué lleva](tablero.md#-bloque-de-hoy-2026-12-19-gabriel-chat-1058-que-la-subida-espere-hasta-que-diga-yo-metemos-todo-hoy-de-un-bloque)
2. **Dibuja a Atlas sentado con las orejeras y con la mochila cohete** (sin prisa). Hasta entonces no se pueden comprar. Desde el 14. → [orejeras](pedidos/P-20261214-01-orejeras.md) · [mochila](pedidos/P-20261214-02-mochila-cohete.md)

## Flujo

```mermaid
flowchart LR
  subgraph C["Contenido"]
    direction LR
    c1["Nota"] --> c2["Ficha"] --> c3["OK educativo"] --> c4["Staging"] --> c5["Main"]
    gj["Gel i jardí, espera OK educativo"]:::avanza -.- c2
    ce["Cómo es, a desarrollo"]:::avanza -.- c3
    es["El so S, a desarrollo"]:::avanza -.- c3
    ra["El reto de Atlas, falta viabilidad"]:::avanza -.- c3
    mm["More most, por jugar el especialista"]:::avanza -.- c4
    ps["Cap al pol Sud, por jugar el especialista"]:::avanza -.- c4
    bl["Bloque de hoy: 11 fichas, espera tu orden"]:::tu -.- c5
  end
  subgraph P["Premios"]
    direction LR
    p1["Ficha"] --> p2["Tu sí"] --> p3["Staging"] --> p4["Main"]
    ro["Armario nuevo y rockero, en el bloque"]:::tu -.- p4
  end
  subgraph A["Arte"]
    direction LR
    a1["Pedido"] --> a2["Tu dibujo"] --> a3["Artista"] --> a4["Filtro designer"] --> a5["Aprobado"] --> a6["Integrado"]
    om["Orejeras y mochila sobre Atlas"]:::tu -.- a2
    g2["Gafas fase 2, en el bloque"]:::tu -.- a6
  end
  classDef traba fill:#FCEBEB,stroke:#A32D2D,color:#791F1F
  classDef tu fill:#FAEEDA,stroke:#854F0B,color:#633806
  classDef avanza fill:#EAF3DE,stroke:#3B6D11,color:#27500A
```
🔴 trabado · 🟠 te espera a ti · 🟢 avanza solo.

**Las 11 fichas de contenido del bloque:** Joining words, Present perfect, Multiply: split it, ayudas en Francés e Italiano, Quina hora és?, Tricky words, Homophones, ha o a, Length and perimeter, My hobbies y Quién juega.

## Agentes
| agente | última ronda | próxima | en cola |
|---|---|---|---|
| Designer | hoy 16:08 · ficha «Gel i jardí», gafas repasadas | hoy 21:08 | sin notas nuevas |
| Desarrollo | hoy 18:40 · bloque completo, «Cap al pol Sud» en `staging` | hoy 23:40 | «¿Cómo es?», «El so S», viabilidad de «El reto de Atlas» |
| Especialista | hoy 12:17 · OK a 5 fichas | la de las 19:17, en marcha | jugar «More, most» y «Cap al pol Sud»; OK a «Gel i jardí» |
| QA | hoy 10:13 · batería completa, 1 bug nuevo bajo | hoy 21:13 | su propia prueba del bloque |
| Artista | hoy 12:06 · gafas fase 2, 44 capas | cuando abras AI-Studio | nada hasta que lleguen tus dibujos |

## Trabas y lo que hice
- 🔴 **Queda 1 subida hasta el 3 de enero.** Está previsto: es la del bloque. Las 3 usadas están en el registro y ninguna salió fuera de lo permitido.
- 🟡 **QA aún no ha probado el bloque por su cuenta.** Su ronda es a las 21:13 y yo no la puedo lanzar.
- 🟡 **Detalle visual del bloque, no lo frena:** en 15 de 417 posiciones del mapa, la tarjeta de la lección tapa en parte al Atlas pequeño; al cerrarla se ve. Queda para el designer.
- 🟡 **3 bugs siguen en la versión de Feli** hasta que salga el bloque, que los arregla: [uno medio](qa/bugs/B-20261215-01-final-sin-huesos-numeros.md), un texto equivocado al perder la final, y dos bajos, [los huesos al salir y volver](qa/bugs/B-20261215-02-salir-recupera-huesos.md) y [el contador de galletas](qa/bugs/B-20261219-01-contador-galletas-se-mueve.md).
- 🟡 **Orejeras y mochila cohete** esperan tus dibujos desde el 14. No frenan nada más.
- **Tablero corregido:** el aviso de arriba decía que al bloque le faltaban dos cambios; ya están.
- **Sin rondas extra ni cambios de horario:** nada lleva más de 12 h esperando a un agente.

## Hecho en las últimas 24 h
- `main` (hoy 08:49): «Dies, mesos i estacions», premios del Italiano, Navidad en todas las poses, gafas, uniforme, patito y bajo.
- `release` (hoy 18:41): bloque completo, con las gafas fase 2 y los dos cambios de la pregunta 20.
- `staging` (hoy): «Cap al pol Sud» (18:45), «More, most and the best» (13:57), «My hobbies», «Length and perimeter» y gafas fase 2; «ha o a», ayer 23:48.
- OK educativo (hoy 12:17): «El so S», «More, most», «¿Cómo es?», «Cap al pol Sud» y «El reto de Atlas».
- `lista-para-main` (hoy): «ha o a», «Length and perimeter» y «My hobbies».
