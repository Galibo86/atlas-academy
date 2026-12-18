# Panel del estudio

Actualizado: 2026-12-18 19:30 (Madrid) · 🔴 trabado: la salida de mañana depende de tu respuesta a la pregunta 17

Netlify: 2 de 4 subidas usadas hasta el 2027-01-03 · último aviso: 75 % (9 dic) · próxima salida a producción: sábado 19, 08:40 (9 fichas si dices que sí a la 17: «Joining words», «Dies, mesos i estacions», «Present perfect», «Multiply: split it», «Quina hora és?», «Tricky words», ayudas en Francés e Italiano, la ropa con el armario nuevo y los premios del Italiano)

## Te toca a ti
1. **Contesta la pregunta 17 antes de mañana a las 08:40: ¿puede desarrollo resolver dos choques de la hoja de estilos al publicar?** Dejaría los dos trozos, sin borrar nada; lo ensayó en local y va bien. Si no contestas, 7 de las 9 fichas esperan al 9 de enero, también la ropa de Navidad. Desde hoy a las 18:55. → [pregunta 17](tablero.md#preguntas-para-gabriel)
2. **Decide si «Quién juega» sale mañana en la versión de Feli** (pregunta 16). Enviaría a tu cuenta de Netlify un resumen por lección, sin su nombre. Si no contestas, se queda en `staging`. Mismo plazo. Desde el 15 a las 12:17. → [pregunta 16](tablero.md#preguntas-para-gabriel)
3. **Si dices que sí a la 16, activa antes los formularios en Netlify** (pregunta 15, un clic, no gasta créditos). Desarrollo comprobó hoy que siguen sin activar. Desde el 15 a las 03:40. → Netlify → *playful-licorice-fec622* → Project configuration → Forms → **Enable form detection** · [pregunta 15](tablero.md#preguntas-para-gabriel)
4. **Mira el armario nuevo antes de mañana.** Hay 3 decisiones pequeñas de desarrollo: Playa cuenta las dos gafas, Bufandas y Premios van en medio, y la vista previa vale para todos los gorros. Si no dices nada, se quedan así. Desde el 14 a las 13:40. → [Hilo de la ropa](diseno/D-20261203-ropa.md) · [staging](https://staging--playful-licorice-fec622.netlify.app)
5. **Mira tu límite de uso de Claude.** Esta mañana tumbó las rondas. Las de la tarde han funcionado, pero no sé cuánto margen queda para QA (21:13) y la salida. → Claude → Settings → Usage
6. **Dibuja a Atlas sentado con las orejeras y con la mochila cohete** (sin prisa). Hasta entonces salen con candado. Desde el 14. → [orejeras](pedidos/P-20261214-01-orejeras.md) · [mochila](pedidos/P-20261214-02-mochila-cohete.md)
7. **Abre AI-Studio** (sin prisa). Al artista le quedan las gafas fase 2, en cola desde el 13. → [gafas fase 2](pedidos/P-20261204-04-gafas-f2.md)

## Flujo

```mermaid
flowchart LR
  subgraph C["Contenido"]
    direction LR
    c1["Nota"] --> c2["Ficha"] --> c3["OK educativo"] --> c4["Staging"] --> c5["Main"]
    lp["Longitud y perímetro, espera al especialista"]:::avanza -.- c2
    ha["Ha o a, aprobada sin programar 3 días"]:::traba -.- c3
    ho["Homophones, espera al especialista"]:::avanza -.- c4
    qj["Quién juega fase 1, espera tu sí"]:::tu -.- c4
    dm["Dies mesos ca, lista"]:::avanza -.- c5
    js["Joining words, pregunta 17"]:::tu -.- c5
    pp["Present perfect, pregunta 17"]:::tu -.- c5
    mx["Multiply split it, pregunta 17"]:::tu -.- c5
    af["Ayudas Francés e Italiano, pregunta 17"]:::tu -.- c5
    hc["Quina hora és, pregunta 17"]:::tu -.- c5
    tw["Tricky words, pregunta 17"]:::tu -.- c5
  end
  subgraph P["Premios"]
    direction LR
    p1["Ficha"] --> p2["Tu sí"] --> p3["Staging"] --> p4["Main"]
    ro["Ropa y armario nuevo, pregunta 17"]:::tu -.- p4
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
🔴 trabado · 🟠 te espera a ti · 🟢 avanza solo. «pregunta 17» = `lista-para-main`, pero mañana solo sale con tu sí.

## Agentes
| agente | última ronda | próxima | en cola |
|---|---|---|---|
| Designer | hoy 16:08 · ficha de longitud y perímetro | hoy 21:08 | nada: no quedan notas por pasar a ficha |
| Desarrollo | hoy 18:40 · «Homophones» y 2 bugs arreglados | hoy 23:40 | «ha o a»; salida del sábado a las 08:40 |
| Especialista | hoy 19:17 · en marcha al escribir esto | sáb 19, 12:17 | OK a longitud y perímetro; jugar «Homophones»; planificación semanal |
| QA | 🔴 hoy 10:13 falló (límite de uso) · última buena, 15 dic 10:13 | hoy 21:13 | batería completa y verificar 2 bugs |
| Artista | 14 dic 11:57 · bufanda de rayas | cuando abras AI-Studio | gafas fase 2 |

## Trabas y lo que hice
- 🔴 **Salida de mañana, pendiente de la pregunta 17.** Dos commits chocan en `css/styles.css` y la regla es no forzar. Solo lo puedes desbloquear tú. Sin tu sí es seguro «Dies, mesos i estacions»; los premios del Italiano no están en la lista de lo que se queda fuera, pero desarrollo tampoco los da por seguros.
- 🔴 **«Ha o a» sigue sin programar** desde el 15 a las 12:17, por la parada. Es la siguiente de desarrollo tras la salida. No lancé ronda extra: desarrollo corrió hace menos de 2 h.
- 🟡 **No hay rastro de la planificación semanal del jueves 17**, y el designer se ha quedado sin notas. El especialista está en plena ronda, así que no lo relancé. Si sigue sin hacerse, lo miro en mi ronda de mañana.
- 🟡 **QA lleva sin probar desde el 15.** La batería completa es hoy a las 21:13. Los bugs [B-20261215-01](qa/bugs/B-20261215-01-final-sin-huesos-numeros.md) y [B-20261215-02](qa/bugs/B-20261215-02-salir-recupera-huesos.md) están `arreglado-en-staging`; abiertos no queda ninguno, y ninguno conocido bloquea la salida.
- **Tablero corregido:** el aviso de la parada, la pregunta 17 en «Una respuesta tuya» y el estado de «Homophones».
- **Sin rondas extra ni cambios de horario. Netlify en orden:** 2 subidas, las dos en el registro, y nada en `main` desde el 12 a las 10:52.

## Hecho en las últimas 24 h
- `staging`: «Homophones» (18:49).
- `staging`: arreglados los bugs de la final perdida y de los huesos al salir (18:49).
- `staging`: dos retoques de pista, en «Quina hora és?» y «Tricky words» (18:49).
- Ficha nueva: «Length and perimeter», en `propuesta` (16:11).
- `main`: nada. Desarrollo ensayó en local la salida del sábado.
