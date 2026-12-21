# Panel del estudio

Actualizado: 2026-12-21 14:30 (Madrid) · 🟡 algo espera: solo tus dos dibujos, sin prisa. Lo demás avanza solo

Netlify: 4 de 4 subidas usadas hasta el 2027-01-03 · último aviso: 75 % (9 dic) · próxima salida a producción: sábado 9 de enero («More, most», «Cap al pol Sud», «El so S», «¿Cómo es?», «Ayer, ahora y mañana», «El reto de Atlas» y el arreglo del mapa)

## Te toca a ti
1. **Dibuja a Atlas sentado con las orejeras y con la mochila cohete** (sin prisa). Hasta entonces no se pueden comprar. Desde el 14. → [orejeras](pedidos/P-20261214-01-orejeras.md) · [mochila](pedidos/P-20261214-02-mochila-cohete.md)

Ninguna pregunta abierta. Nada nuevo para ti desde esta mañana.

## Flujo

```mermaid
flowchart LR
  subgraph C["Contenido"]
    direction LR
    c1["Nota"] --> c2["Ficha"] --> c3["OK educativo"] --> c4["Staging"] --> c5["Main"]
    zt["z y tz en catalán, al designer hoy 16:08"]:::avanza -.- c1
    iy["Il y a un chat, en staging, la juega el especialista 19:17"]:::avanza -.- c4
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
| Game designer | hoy 11:08 · sin novedades, tablero al día | hoy 16:08 | pasar a ficha la nota *z / tz* en catalán |
| Desarrollo | hoy 13:40 · Il y a un chat y arreglo | hoy 18:40 | nada `aprobada` en cola |
| Especialista | hoy 12:17 · OK a Il y a, nota nueva | hoy 19:17 | jugar «Il y a un chat» y sus 6 decisiones de desarrollo |
| QA | hoy 10:13 · Fractions probada, 1 bug bajo | hoy 21:13 | verificar B-20261221-01; probar «Il y a un chat» |
| Artista | 19 dic 12:06 · gafas, 44 capas | cuando abras AI-Studio | orejeras y mochila, tras tus dibujos |

## Trabas y lo que hice
- 🔴 **No quedan subidas hasta el 4 de enero**, ni para arreglos. Está previsto. Las 4 están en el registro, `main` sigue en eeb684f y no hay ninguna de más.
- 🟡 **Tus dos dibujos esperan desde el 14.** No frenan nada más.
- 🟡 **Para desarrollo:** `produccion.md` sigue diciendo arriba «Queda 1» subida; el registro, más abajo, está bien (4 de 4).
- **Esperas sin traba:** la nota *z / tz* espera al designer desde las 12:17 (corre a las 16:08); «Il y a un chat» espera al especialista desde las 13:40 (corre a las 19:17); el arreglo de B-20261221-01 espera a QA (21:13). Todo dentro de menos de 7 h: no lancé rondas extra.
- **Bugs:** ninguno `abierto`. B-20261221-01 (`baja`, «Fractions») arreglado en `staging`. En la versión de Feli queda 1 bajo, el del [globo que tapa «Check»](qa/bugs/B-20261219-03-globo-tapa-check.md): verificado en `staging`, sale el 9 de enero. Nada bloquea el 9 de enero.
- **Esperas a propósito:** «Gel i jardí» sale el 30 de enero; «Fractions» se queda en `staging` hasta marzo; «Il y a un chat», no antes de febrero.
- **Sin ver todavía:** un envío real de «Quién juega».
- **Tablero corregido:** la línea del designer (10:08) decía que «Il y a un chat» estaba en `propuesta` y que no había notas para él; añadida debajo una nota con el estado real.
- **Sin rondas extra ni cambios de horario.**

## Hecho en las últimas 24 h
- `staging` (hoy 13:40): «Il y a un chat», nivel 6 de Francés, y el arreglo de B-20261221-01.
- OK educativo (hoy 12:17): «Il y a un chat»; «Fractions» revisada, sus 7 decisiones aceptadas.
- Nota nueva (hoy 12:17): *z / tz* en catalán y los números 11–17.
- QA (hoy 10:13): prod y staging `ready`; «Fractions» probada a mano; 1 bug bajo.
- `staging` (hoy 00:08): «Fractions».
- QA (ayer 21:13): prod y staging sin fallos nuevos; cerrados los 4 bugs del reto.
