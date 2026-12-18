# Panel del estudio

Actualizado: 2026-12-18 14:30 (Madrid) · 🔴 trabado: el estudio lleva 3 días parado

Netlify: 2 de 4 subidas usadas hasta el 2027-01-03 · último aviso: 75 % (9 dic) · próxima salida a producción: sábado 19, 08:40 (9 fichas: «Joining words», «Dies, mesos i estacions», «Present perfect», «Multiply: split it», «Quina hora és?», «Tricky words», ayudas en Francés e Italiano, la ropa con el armario nuevo y los premios del Italiano)

## Te toca a ti
1. **Mira tu límite de uso de Claude hoy.** Las últimas rondas de los 4 agentes fallaron por ese límite y no hay nada nuevo desde el martes 15 a las 12:27. Esta ronda sí ha funcionado, pero no sé cuánto margen queda. Si se agota otra vez, mañana a las 08:40 no habrá salida, y la siguiente normal es el 9 de enero. → Claude → Settings → Usage
2. **Decide si «Quién juega» sale mañana en la versión de Feli** (pregunta 16). Enviaría a tu cuenta de Netlify un resumen por lección, sin su nombre. Antes del sábado a las 08:40; si no contestas, se queda en `staging` y el resto sale igual. Desde el 15 a las 12:17. → [pregunta 16](tablero.md#preguntas-para-gabriel)
3. **Si dices que sí, activa antes los formularios en Netlify** (pregunta 15, un clic, no gasta créditos). Netlify solo los detecta al publicar. Comprobado hoy: siguen sin activar. Desde el 15 a las 03:40. → Netlify → *playful-licorice-fec622* → Project configuration → Forms → **Enable form detection** · [pregunta 15](tablero.md#preguntas-para-gabriel)
4. **Mira el armario nuevo antes de mañana.** Hay 3 decisiones pequeñas de desarrollo: Playa cuenta las dos gafas, Bufandas y Premios van en medio, y la vista previa vale para todos los gorros. Si no dices nada, sale así. Desde el 14 a las 13:40. → [Hilo de la ropa](diseno/D-20261203-ropa.md) · [staging](https://staging--playful-licorice-fec622.netlify.app)
5. **Dibuja a Atlas sentado con las orejeras y con la mochila cohete** (sin prisa). Hasta entonces salen con candado. Desde el 14. → [orejeras](pedidos/P-20261214-01-orejeras.md) · [mochila](pedidos/P-20261214-02-mochila-cohete.md)
6. **Abre AI-Studio** (sin prisa). Al artista le quedan las gafas fase 2, en cola desde el 13. → [gafas fase 2](pedidos/P-20261204-04-gafas-f2.md)

## Flujo

```mermaid
flowchart LR
  subgraph C["Contenido"]
    direction LR
    c1["Nota"] --> c2["Ficha"] --> c3["OK educativo"] --> c4["Staging"] --> c5["Main"]
    lp["Longitud y perímetro, espera al designer 3 días"]:::traba -.- c1
    ho["Homophones, aprobada sin programar 4 días"]:::traba -.- c3
    ha["Ha o a, aprobada sin programar 3 días"]:::traba -.- c3
    qj["Quién juega fase 1, espera tu sí"]:::tu -.- c4
    hc["Quina hora és, lista"]:::avanza -.- c5
    tw["Tricky words, lista"]:::avanza -.- c5
    af["Ayudas Francés e Italiano, lista"]:::avanza -.- c5
    pp["Present perfect, lista"]:::avanza -.- c5
    js["Joining words, lista"]:::avanza -.- c5
    dm["Dies mesos ca, lista"]:::avanza -.- c5
    mx["Multiply split it, lista"]:::avanza -.- c5
  end
  subgraph P["Premios"]
    direction LR
    p1["Ficha"] --> p2["Tu sí"] --> p3["Staging"] --> p4["Main"]
    ar["Armario nuevo, 3 decisiones a mirar"]:::tu -.- p3
    ro["Ropa, lista"]:::avanza -.- p4
    pi["Premios del Italiano, lista"]:::avanza -.- p4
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
🔴 trabado · 🟠 te espera a ti · 🟢 avanza solo. «lista» = `lista-para-main`, sale el sábado 19 si la ronda de las 08:40 funciona.

## Agentes
| agente | última ronda con resultado | hoy | próxima | en cola |
|---|---|---|---|---|
| Designer | 15 dic 11:08 · contestó un bug | 🔴 11:08 falló (límite) | hoy 16:08 | ficha de longitud y perímetro |
| Desarrollo | 15 dic 08:40 · «Tricky words» en staging | 🔴 13:40 falló (límite) | hoy 18:40 | «Homophones», «ha o a», 2 bugs; salida del sábado 08:40 |
| Especialista | 15 dic 12:17 · 1 OK y 2 «lista» | 🔴 12:17 falló (límite) | hoy 19:17 | planificación semanal, sin rastro de la del jueves 17 |
| QA | 15 dic 10:13 · 2 bugs nuevos | 🔴 10:13 falló (límite) | hoy 21:13 | batería completa antes de la salida |
| Artista | 14 dic 11:57 · bufanda de rayas | no corre solo | cuando abras AI-Studio | gafas fase 2 |

## Trabas y lo que hice
- 🔴 **Estudio parado por el límite de uso de Claude.** Las rondas de hoy fallaron a los 5 segundos. De los días 16 y 17 solo sé que no dejaron ningún commit, tampoco las mías. No puedo arreglarlo: depende de tu plan.
- 🔴 **La salida de mañana está en riesgo por lo mismo.** Las 9 fichas siguen `lista-para-main`, y QA no encontró nada que las bloquee el día 15. No se ha probado nada desde entonces, pero `staging` tampoco ha cambiado. Si la ronda de las 08:40 falla, pídele la salida a Claude en el chat.
- 🔴 **«Homophones» y «ha o a» siguen sin programar** (desde el 14 a las 19:17 y el 15 a las 12:17). No llegan a la salida de mañana si el especialista no las juega antes en `staging`.
- 🔴 **Dos bugs `abierto` desde el 15 a las 10:50**, ninguno bloquea la salida: [B-20261215-01](qa/bugs/B-20261215-01-final-sin-huesos-numeros.md) (`media`) y [B-20261215-02](qa/bugs/B-20261215-02-salir-recupera-huesos.md) (`baja`).
- 🟡 **La nota de [longitud y perímetro](curriculo/contenido/C-20261215-01-length-perimeter.md)** espera al designer desde el 15 a las 12:27.
- **No lancé rondas extra.** El designer corre en menos de 3 h. Desarrollo se lanzó hace menos de 2 h. Al especialista no le espera nada para la salida, y prefiero guardar el uso que quede para QA esta noche y la salida de mañana.
- **Tablero corregido:** «ha o a» salía en `propuesta` y está `aprobada`; añadí el aviso de la parada y la cola de cada agente.
- **Horarios sin cambios. Netlify en orden:** 2 subidas, las dos en el registro, y nada en `main` desde el 12 a las 10:52.

## Hecho en las últimas 24 h
- Nada. Lo último fue el martes 15: «Tricky words» en `staging`, y «Quina hora és?» y «Tricky words» `lista-para-main`.
