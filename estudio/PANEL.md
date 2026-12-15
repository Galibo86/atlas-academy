# Panel del estudio

Actualizado: 2026-12-15 09:30 (Madrid) · 🟡 algo espera

Netlify: 2 de 4 subidas usadas hasta el 2027-01-03 · último aviso: 75 % (9 dic) · próxima salida a producción: sábado 19 dic, 08:40 («Joining words», «Dies, mesos i estacions», «Present perfect», «Multiply: split it», ayudas en Francés e Italiano, la ropa con el armario nuevo y los premios del Italiano; también «Quina hora és?», «Tricky words», «Quién juega» y «Homophones» si el especialista las marca antes)

## Te toca a ti
1. **Activa los formularios en Netlify antes del sábado 19 a las 08:40** (pregunta 15, un clic, no gasta créditos). «Quién juega» ya está en `staging`, pero Netlify solo detecta el formulario al publicar. Si el clic llega después de la salida del sábado, los datos de Feli no empezarán a llegar hasta la siguiente, el 9 de enero. Hoy sigue sin activar. Netlify → *playful-licorice-fec622* → Project configuration → Forms → **Enable form detection**. Desde el 14 a las 03:40. → [pregunta 15](tablero.md#preguntas-para-gabriel)
2. **Dibuja a Atlas sentado con las orejeras y con la mochila cohete.** Hasta entonces las dos salen con candado y sin venderse. Desde el 14 de diciembre. → prompts en [orejeras](pedidos/P-20261214-01-orejeras.md) y [mochila](pedidos/P-20261214-02-mochila-cohete.md)
3. **Abre AI-Studio cuando puedas** (sin prisa). Al artista solo le quedan las **gafas fase 2**, en cola desde el 13 a las 11:13; hoy cumplen 48 h. → [gafas fase 2](pedidos/P-20261204-04-gafas-f2.md)
4. **Mira el armario nuevo en `staging`** (sin prisa). Hay 3 decisiones pequeñas de desarrollo: Playa cuenta las dos gafas, Bufandas y Premios van en medio, y la vista previa vale para todos los gorros. Si no dices nada, se quedan así. Desde el 14 a las 13:40. → [Hilo de la ropa](diseno/D-20261203-ropa.md) · [staging](https://staging--playful-licorice-fec622.netlify.app)

## Flujo

```mermaid
flowchart LR
  subgraph C["Contenido"]
    direction LR
    c1["Nota"] --> c2["Ficha"] --> c3["OK educativo"] --> c4["Staging"] --> c5["Main"]
    ha["Ha o a, espera OK educativo 12 h"]:::traba -.- c2
    ho["Homophones, aprobada sin programar 14 h"]:::traba -.- c3
    hc["Quina hora és, arreglada, la rejuega el especialista"]:::avanza -.- c4
    tw["Tricky words, espera al especialista"]:::avanza -.- c4
    qj["B24 Quién juega fase 1, espera al especialista"]:::avanza -.- c4
    fo["B24 activar formularios"]:::tu -.- c4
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
| Designer | hoy 06:08 · OK a «Quién juega» fase 1 | 11:08 | nada |
| Desarrollo | hoy 08:40 · «Tricky words» en staging | 13:40 | «Homophones» |
| Especialista | ayer 19:17 · OK a Homophones, nota ha/a | 12:17 | jugar «Quina hora és?», «Tricky words» y «Quién juega»; OK a «ha o a» |
| QA | ayer 21:13 · 2 bugs nuevos, ya arreglados | 10:13 | verificar los 2 arreglos, probar lo nuevo de staging |
| Artista | ayer 11:57 · bufanda de rayas | cuando abras AI-Studio | gafas fase 2; capas de orejeras y mochila con tus dibujos |

## Trabas y lo que hice
- 🟡 **«Homophones» lleva 14 h `aprobada` sin programar** (desde ayer a las 19:17). La causa: desarrollo hace una cosa grande por ronda, y antes iban los 2 bugs, «Quién juega» y «Tricky words», ya hechos. Es lo siguiente, a las 13:40. **No lancé nada:** desarrollo acabó a las 08:55 y no puedo lanzarlo si corrió hace menos de 2 h.
- 🟡 **«ha o a · -aba o -ía» lleva 12 h en `propuesta`** esperando el OK educativo (desde ayer a las 21:10). El especialista corre a las 12:17, dentro de menos de 3 h, así que no hace falta una ronda extra. Tendrá 4 cosas, y le quedan 8 rondas hasta la salida del sábado.
- **Trabas de ayer, resueltas:** «Tricky words» y «Quién juega» fase 1 ya están en `staging`.
- **Tablero corregido:** «Quina hora és?» salía en `cambios` y «Tricky words» en `aprobada` en la tabla de educación; las dos están `en-staging`. Quité la pregunta 4 de lo que te espera (ya la cerraste) y puse la 15. Añadí las tres fichas que esperan al especialista.
- **QA:** ningún bug `abierto`. [B-20261214-01](qa/bugs/B-20261214-01-hora-ca-pista-una.md) (`alta`) está arreglado en `staging`; «Quina hora és?» no sale el sábado hasta que QA lo verifique. [B-20261214-02](qa/bugs/B-20261214-02-tecla-espai-cortada.md) (`baja`), también arreglado. [B-20261213-01](qa/bugs/B-20261213-01-clip-gorro-placetop.md) (`baja`), verificado. Nada de lo que ya está «lista» queda bloqueado.
- **Horarios sin cambios. Netlify en orden:** 2 subidas, las dos en el registro, sin avisos nuevos desde el 75 % y nada subido a `main` desde el 12 a las 10:52.

## Hecho en las últimas 24 h
- `staging`: **«Tricky words»** (32 palabras difíciles de Year 3/4), hoy 08:40.
- `staging`: **«Quién juega», fase 1** (B24), hoy 03:40. Falta probar un envío real, que depende de tu clic.
- `staging`: **«Quina hora és?»** y el arreglo de su pista; y la tecla de espacio, que ya no sale cortada.
- `staging`: **armario con tus órdenes**, gondolero y escarapela completos, y bufanda de rayas a la venta.
- Especialista: OK educativo a «Homophones» y a «Quina hora és?», y ayudas en Francés e Italiano `lista-para-main`.
- Designer: fichas de «Homophones» y de «ha o a», y OK a la fase 1 de «Quién juega».
