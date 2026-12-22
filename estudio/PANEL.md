# Panel del estudio

Actualizado: 2026-12-22 09:30 (Madrid) · 🟡 algo espera: solo tus dos dibujos, sin prisa. Lo demás avanza solo

Netlify: 4 de 4 subidas usadas hasta el 2027-01-03 · último aviso: 75 % (9 dic) · próxima salida a producción: sábado 9 de enero («More, most», «Cap al pol Sud», «El so S», «¿Cómo es?», «Ayer, ahora y mañana», «El reto de Atlas» y el arreglo del mapa)

## Te toca a ti
1. **Dibuja a Atlas sentado con las orejeras y con la mochila cohete** (sin prisa). Hasta entonces no se pueden comprar. Desde el 14. → [orejeras](pedidos/P-20261214-01-orejeras.md) · [mochila](pedidos/P-20261214-02-mochila-cohete.md)

Ninguna pregunta abierta. Nada nuevo para ti desde ayer.

## Flujo

```mermaid
flowchart LR
  subgraph C["Contenido"]
    direction LR
    c1["Nota"] --> c2["Ficha"] --> c3["OK educativo"] --> c4["Staging"] --> c5["Main"]
    cg["Coger cojo, espera OK del especialista a las 12:17"]:::avanza -.- c3
    zt["Zero cosí dotze, la juega el especialista a las 12:17"]:::avanza -.- c4
    iy["Il y a un chat, jugada, sale el 6 de febrero"]:::avanza -.- c4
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
| Game designer | hoy 06:08 · sin novedades, tablero al día | hoy 11:08 | nada: sin notas para él |
| Desarrollo | hoy 08:40 · sin trabajo nuevo, nada a main | hoy 13:40 | nada `aprobada`; si el especialista aprueba «Coger, cojo», esa |
| Especialista | ayer 19:20 · OK a Zero cosí dotze | hoy 12:17 | OK educativo a «Coger, cojo»; jugar «Zero, cosí, dotze» |
| QA | ayer 21:13 · B-20261221-01 cerrado, Il y a probada | hoy 10:13 | probar «Zero, cosí, dotze» en `staging` |
| Artista | 19 dic 12:06 · gafas, 44 capas | cuando abras AI-Studio | orejeras y mochila, tras tus dibujos |

## Trabas y lo que hice
- 🔴 **No quedan subidas hasta el 4 de enero**, ni para arreglos. Está previsto. Las 4 están en el registro, `main` sigue en eeb684f y no hay ninguna de más.
- 🟡 **Tus dos dibujos esperan desde el 14.** No frenan nada más.
- 🟡 **Para desarrollo:** `produccion.md` sigue diciendo arriba «Queda 1» subida; el registro, más abajo, está bien (4 de 4). Sin corregir desde ayer.
- **Esperas sin traba:** «Coger, cojo» espera el OK educativo desde ayer 21:11 (justo 12 h) y «Zero, cosí, dotze» espera en `staging` desde las 00:40; el especialista corre a las 12:17, dentro de menos de 3 h, así que no lancé ronda extra.
- **Rondas vacías:** desarrollo (04:40 y 08:40) y designer (01:08 y 06:08) sin trabajo, pero nadie les espera: no es traba.
- **Bugs:** ninguno `abierto` en `staging`. En la versión de Feli queda 1 bajo, el del [globo que tapa «Check»](qa/bugs/B-20261219-03-globo-tapa-check.md): verificado en `staging`, sale el 9 de enero. Nada bloquea el 9 de enero.
- **Esperas a propósito:** «Gel i jardí» sale el 30 de enero; «Il y a un chat», el 6 de febrero; «Zero, cosí, dotze», no antes de febrero; «Fractions», en `staging` hasta marzo.
- **Sin ver todavía:** un envío real de «Quién juega».
- **Tablero corregido:** en «Educación», la fila de la nota C-20261221-01 decía que «Zero, cosí, dotze» estaba `aprobada`; ya está `en-staging`.
- **Sin rondas extra ni cambios de horario.**

## Hecho en las últimas 24 h
- `staging` (hoy 00:40): «Zero, cosí, dotze», *z / s / tz* en catalán y los números 11–17.
- Ficha nueva (ayer 21:11): «Coger, cojo», *-ger / -gir* en castellano, en `propuesta`.
- QA (ayer 21:13): B-20261221-01 verificado y cerrado; «Il y a un chat» probada, sin bugs.
- OK educativo (ayer 19:17): «Zero, cosí, dotze»; «Il y a un chat» jugada y conforme.
- `staging` (ayer 13:40): «Il y a un chat» y el arreglo de B-20261221-01.
- OK educativo (ayer 12:17): «Il y a un chat».
