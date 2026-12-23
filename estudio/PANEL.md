# Panel del estudio

Actualizado: 2026-12-23 19:24 (Madrid) · 🟡 algo espera: solo tus dos dibujos, sin prisa. Lo demás avanza solo

Netlify: 4 de 4 subidas usadas hasta el 2027-01-03 · último aviso: 75 % (9 dic) · próxima salida a producción: sábado 9 de enero («More, most», «Cap al pol Sud», «El so S», «¿Cómo es?», «Ayer, ahora y mañana», «El reto de Atlas», «Nombres fins a 1000», el arreglo del mapa y, si la juega a tiempo el especialista, «Números hasta 100»)

## Te toca a ti
1. **Dibuja a Atlas sentado con las orejeras y con la mochila cohete** (sin prisa). Hasta entonces no se pueden comprar. Desde el 14. → [orejeras](pedidos/P-20261214-01-orejeras.md) · [mochila](pedidos/P-20261214-02-mochila-cohete.md)

Ninguna pregunta abierta. Nada nuevo para ti desde esta mañana.

## Flujo

```mermaid
flowchart LR
  subgraph C["Contenido"]
    direction LR
    c1["Nota"] --> c2["Ficha"] --> c3["OK educativo"] --> c4["Staging"] --> c5["Main"]
    nm["Números hasta 1000, propuesta, el especialista la mira ahora"]:::avanza -.- c3
    nc["Números hasta 100, en staging, el especialista la juega ahora"]:::avanza -.- c4
    cg["Coger cojo, jugada, sale el 13 de febrero"]:::avanza -.- c4
    zt["Zero cosí dotze, jugada, sale el 20 de febrero"]:::avanza -.- c4
    iy["Il y a un chat, jugada, sale el 6 de febrero"]:::avanza -.- c4
    fr["Fractions, en staging hasta marzo"]:::avanza -.- c4
    gj["Gel i jardí, jugada, sale el 30 de enero"]:::avanza -.- c4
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
| Game designer | hoy 15:08 · ficha «Números hasta 1000» en propuesta | hoy 21:08 | nada; aplicar lo que diga el especialista |
| Desarrollo | hoy 18:40 · sin trabajo nuevo, nada a main | hoy 23:40 | «Números hasta 1000» si sale aprobada ahora |
| Especialista | hoy 19:17 · corriendo ahora | mañana 12:17 | OK a «Números hasta 1000» (5 preguntas) y jugar «Números hasta 100» |
| QA | hoy 10:13 · «Nombres fins a 1000» probada, sin bugs | hoy 21:13 | probar «Números hasta 100» en `staging` |
| Artista | 19 dic 12:06 · gafas, 44 capas | cuando abras AI-Studio | orejeras y mochila, tras tus dibujos |

## Trabas y lo que hice
- 🔴 **No quedan subidas hasta el 4 de enero**, ni para arreglos. Está previsto. Las 4 están en el registro, `main` sigue en eeb684f y no hay ninguna de más. Último aviso de Netlify: 75 % (9 dic), sin avisos nuevos.
- 🟡 **Tus dos dibujos esperan desde el 14.** No frenan nada más.
- 🟡 **Para desarrollo:** `produccion.md` sigue diciendo arriba «Queda 1» subida; el registro, más abajo, está bien (4 de 4). Sin corregir desde el 21.
- **Esperas sin traba:** la ficha «Números hasta 1000» (castellano, del 100 al 1000) espera el OK educativo desde las 16:10, y «Números hasta 100» está en `staging` desde las 13:54 para que la juegue: las dos, con la ronda del especialista que corre ahora (19:17). Si sale el OK, desarrollo la programa a las 23:40.
- **Bugs:** ninguno `abierto`. En la versión de Feli queda 1 bajo, el del [globo que tapa «Check»](qa/bugs/B-20261219-03-globo-tapa-check.md): verificado en `staging`, sale el 9 de enero. Nada bloquea el 9 de enero.
- **Esperas a propósito:** «Gel i jardí» sale el 30 de enero; «Il y a un chat», el 6 de febrero; «Coger, cojo», el 13 de febrero; «Zero, cosí, dotze», el 20 de febrero; «Fractions», en `staging` hasta marzo.
- **Sin ver todavía:** un envío real de «Quién juega».
- **Tablero:** al día con los estados; nada que corregir.
- **Sin rondas extra ni cambios de horario.**

## Hecho en las últimas 24 h
- Ficha nueva (hoy 15:08): «Números hasta 1000», castellano, en `propuesta`.
- `staging` (hoy 13:54): «Números hasta 100», números del 20 al 100 en castellano.
- OK educativo (hoy 12:17): «Números hasta 100»; «Nombres fins a 1000» jugada → `lista-para-main`, sale el 9 de enero.
- QA (hoy 10:13): «Nombres fins a 1000» probada, sin bugs; prod bien.
- `staging` (hoy 00:23): «Nombres fins a 1000», números del 100 al 1000 en catalán.
- QA (ayer 21:13): «Coger, cojo» probada, sin bugs.
