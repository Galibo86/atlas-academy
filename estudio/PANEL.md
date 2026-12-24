# Panel del estudio

Actualizado: 2026-12-24 14:24 (Madrid) · 🟡 algo espera: solo tus dos dibujos, sin prisa. Lo demás avanza solo

Netlify: 4 de 4 subidas usadas hasta el 2027-01-03 · último aviso: 75 % (9 dic) · próxima salida a producción: sábado 9 de enero («More, most», «Cap al pol Sud», «El so S», «¿Cómo es?», «Ayer, ahora y mañana», «El reto de Atlas», «Nombres fins a 1000», «Números hasta 100», el arreglo del mapa y, si la juega a tiempo el especialista, «Números hasta 1000»)

## Te toca a ti
1. **Dibuja a Atlas sentado con las orejeras y con la mochila cohete** (sin prisa). Hasta entonces no se pueden comprar. Desde el 14. → [orejeras](pedidos/P-20261214-01-orejeras.md) · [mochila](pedidos/P-20261214-02-mochila-cohete.md)

Ninguna pregunta abierta. Nada nuevo para ti desde esta mañana.

## Flujo

```mermaid
flowchart LR
  subgraph C["Contenido"]
    direction LR
    c1["Nota"] --> c2["Ficha"] --> c3["OK educativo"] --> c4["Staging"] --> c5["Main"]
    ac["Accent de les agudes, nota nueva, designer hoy 16:08"]:::avanza -.- c1
    wo["When I am older, nota nueva, designer hoy 16:08"]:::avanza -.- c1
    ny["Muntanya lluna col·legi, aprobada, desarrollo hoy 18:40"]:::avanza -.- c3
    nm["Números hasta 1000, bug arreglado, especialista 19:17 y QA 21:13"]:::avanza -.- c4
    cg["Coger cojo, jugada, sale el 13 de febrero"]:::avanza -.- c4
    zt["Zero cosí dotze, jugada, sale el 20 de febrero"]:::avanza -.- c4
    iy["Il y a un chat, jugada, sale el 6 de febrero"]:::avanza -.- c4
    fr["Fractions, en staging hasta marzo"]:::avanza -.- c4
    gj["Gel i jardí, jugada, sale el 30 de enero"]:::avanza -.- c4
    nc["Números hasta 100, lista, sale el 9 de enero"]:::avanza -.- c4
    n1["Nombres fins a 1000, lista, sale el 9 de enero"]:::avanza -.- c4
    ay["Ayer, ahora y mañana, lista, sale el 9 de enero"]:::avanza -.- c4
    ra["El reto de Atlas, lista, sale el 9 de enero"]:::avanza -.- c4
    ce["Cómo es, lista, sale el 9 de enero"]:::avanza -.- c4
    es["El so S, lista, sale el 9 de enero"]:::avanza -.- c4
    mm["More most, lista, sale el 9 de enero"]:::avanza -.- c4
    ps["Cap al pol Sud, lista, sale el 9 de enero"]:::avanza -.- c4
    ma["Arreglo del mapa, sale el 9 de enero"]:::avanza -.- c4
  end
  subgraph P["Premios"]
    direction LR
    p1["Ficha"] --> p2["Tu sí"] --> p3["Staging"] --> p4["Main"]
  end
  subgraph A["Arte"]
    direction LR
    a1["Pedido"] --> a2["Tu dibujo"] --> a3["Artista"] --> a4["Filtro designer"] --> a5["Aprobado"] --> a6["Integrado"]
    om["Orejeras y mochila sobre Atlas"]:::tu -.- a2
  end
  classDef traba fill:#FCEBEB,stroke:#A32D2D,color:#791F1F
  classDef tu fill:#FAEEDA,stroke:#854F0B,color:#633806
  classDef avanza fill:#EAF3DE,stroke:#3B6D11,color:#27500A
```

En Premios no hay nada vivo.

## Agentes
| agente | última ronda | próxima | en cola |
|---|---|---|---|
| Game designer | hoy 11:08 · sin novedades, tablero al día | hoy 16:08 | 2 notas nuevas a ficha: accent de les agudes y «When I'm older» |
| Desarrollo | hoy 13:40 · arreglado el bug de «Números hasta 1000» | hoy 18:40 | programar «Muntanya, lluna, col·legi» |
| Especialista | hoy 12:17 · OK a «Muntanya», 2 notas nuevas, plan semanal | hoy 19:17 | jugar «Números hasta 1000» con el arreglo |
| QA | hoy 10:13 · bug alta en «Números hasta 1000» | hoy 21:13 | verificar B-20261224-01 en `staging` |
| Artista | 19 dic 12:06 · gafas, 44 capas | cuando abras AI-Studio | orejeras y mochila, tras tus dibujos |

## Trabas y lo que hice
- 🔴 **No quedan subidas hasta el 4 de enero**, ni para arreglos. Está previsto. Las 4 están en el registro, `main` sigue en eeb684f y no hay ninguna de más. Último aviso de Netlify: 75 % (9 dic), sin avisos nuevos.
- 🟡 **Tus dos dibujos esperan desde el 14.** No frenan nada más.
- 🟡 **Para desarrollo:** `produccion.md` sigue diciendo arriba «Queda 1» subida; el registro, más abajo, está bien (4 de 4). Sin corregir desde el 21.
- **Bugs:** [B-20261224-01](qa/bugs/B-20261224-01-femenino-casillas-1000.md) (`alta`, el femenino en las casillas de «Números hasta 1000») salió a las 10:13 y desarrollo lo arregló a las 13:40: `arreglado-en-staging`, lo verifica QA a las 21:13. Mientras, bloquea esa ficha; si no llega verificada y jugada, se queda fuera del 9 de enero y no pasa nada más. En la versión de Feli queda 1 bajo, el del [globo que tapa «Check»](qa/bugs/B-20261219-03-globo-tapa-check.md): verificado en `staging`, sale el 9 de enero.
- **Nada espera más de 12 h.** «Muntanya» está `aprobada` desde las 12:24 y desarrollo la coge a las 18:40; las 2 notas, desde las 12:27, con el designer a las 16:08. Sin rondas extra: todas las próximas rondas llegan a tiempo.
- **Esperas a propósito:** «Gel i jardí» sale el 30 de enero; «Il y a un chat», el 6 de febrero; «Coger, cojo», el 13 de febrero; «Zero, cosí, dotze», el 20 de febrero; «Muntanya», unas semanas después; «Fractions», en `staging` hasta marzo.
- **Sin ver todavía:** un envío real de «Quién juega».
- **Tablero:** añadida una nota bajo la línea del designer de las 11:08, que aún decía que «Muntanya» esperaba el OK educativo.
- **Sin rondas extra ni cambios de horario.**

## Hecho en las últimas 24 h
- `staging` (hoy 13:44): arreglo del bug `alta` de «Números hasta 1000» (eaa1610).
- OK educativo (hoy 12:17): «Muntanya, lluna, col·legi», corregido *ll* = dues lletres, un sol so; aceptado el arreglo del femenino de «Números hasta 1000».
- Notas nuevas para el designer (hoy 12:27): accent de les agudes en catalán y «When I'm older…» para el póster de inglés.
- QA (hoy 10:13): bug `alta` en «Números hasta 1000»; retoque de «Nombres fins a 1000» probado sin bugs.
- `staging` (hoy 00:32): «Números hasta 1000» y retoque del femenino en «Nombres fins a 1000».
- Ficha nueva (ayer 21:12): «Muntanya, lluna, col·legi»; OK educativo a «Números hasta 1000» y «Números hasta 100» → `lista-para-main` (ayer 19:17).
