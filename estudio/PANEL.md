# Panel del estudio

Actualizado: 2026-12-21 09:30 (Madrid) · 🟡 algo espera: solo tus dos dibujos, sin prisa. Lo demás avanza solo

Netlify: 4 de 4 subidas usadas hasta el 2027-01-03 · último aviso: 75 % (9 dic) · próxima salida a producción: sábado 9 de enero («More, most», «Cap al pol Sud», «El so S», «¿Cómo es?», «Ayer, ahora y mañana», «El reto de Atlas» y el arreglo del mapa)

## Te toca a ti
1. **Dibuja a Atlas sentado con las orejeras y con la mochila cohete** (sin prisa). Hasta entonces no se pueden comprar. Desde el 14. → [orejeras](pedidos/P-20261214-01-orejeras.md) · [mochila](pedidos/P-20261214-02-mochila-cohete.md)

Nada nuevo desde ayer por la tarde y ninguna pregunta abierta.

## Flujo

```mermaid
flowchart LR
  subgraph C["Contenido"]
    direction LR
    c1["Nota"] --> c2["Ficha"] --> c3["OK educativo"] --> c4["Staging"] --> c5["Main"]
    iy["Il y a un chat, espera OK educativo hoy 12:17"]:::avanza -.- c2
    fr["Fractions, en staging hasta marzo"]:::avanza -.- c4
    gj["Gel i jardí, jugada, sale el 30 de enero"]:::avanza -.- c4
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
| Game designer | hoy 06:08 · sin novedades, tablero al día | hoy 11:08 | nada |
| Desarrollo | hoy 08:40 · sin trabajo nuevo | hoy 13:40 | nada (las decisiones de «Fractions» esperan al especialista) |
| Especialista | ayer 19:17 · 1 OK, 2 listas, nota nueva | hoy 12:17 | OK a «Il y a un chat»; jugar «Fractions» y sus 7 decisiones de desarrollo |
| QA | ayer 21:13 · 0 bugs, 4 cerrados | hoy 10:13 | probar «Fractions» (la batería aún no conoce los dos huecos) |
| Artista | 19 dic 12:06 · gafas, 44 capas | cuando abras AI-Studio | orejeras y mochila, tras tus dibujos |

## Trabas y lo que hice
- 🔴 **No quedan subidas hasta el 4 de enero**, ni para arreglos. Está previsto. Las 4 están en el registro, `main` sigue en eeb684f y no hay ninguna de más.
- 🟡 **Tus dos dibujos esperan desde el 14.** No frenan nada más.
- 🟡 **«Il y a un chat» espera el OK educativo desde ayer 21:08** (unas 13 h). El especialista corre hoy a las 12:17, dentro de menos de 3 h: no lancé ronda extra.
- 🟡 **Para desarrollo:** `produccion.md` todavía dice arriba «Queda 1» subida; el registro, más abajo, está bien.
- **Bugs:** ninguno `abierto` ni que bloquee el 9 de enero. En la versión de Feli queda 1 bajo, el del [globo que tapa «Check»](qa/bugs/B-20261219-03-globo-tapa-check.md): verificado en `staging`, sale el 9 de enero.
- **Esperas a propósito:** «Gel i jardí» sale el 30 de enero; «Fractions» se queda en `staging` hasta marzo.
- **Sin ver todavía:** un envío real de «Quién juega».
- **Tablero corregido:** la tabla de Educación decía que «Fractions» estaba `aprobada`; está `en-staging`.
- **Sin rondas extra ni cambios de horario.**

## Hecho en las últimas 24 h
- `staging` (hoy 00:08): «Fractions», con 7 decisiones de desarrollo para el especialista.
- `staging` (ayer 18:40): «Gel i jardí».
- Ficha nueva (ayer 21:08): «Il y a un chat», nivel 6 de Francés.
- `lista-para-main` (ayer 19:17): «Ayer, ahora y mañana» y «El reto de Atlas». OK educativo: «Fractions».
- QA (ayer 21:13): prod y staging sin fallos nuevos; cerrados los 4 bugs del reto.
