# Panel del estudio

Actualizado: 2026-12-20 14:30 (Madrid) · 🟡 algo espera: solo tus dos dibujos, sin prisa. Lo demás avanza solo

Netlify: 4 de 4 subidas usadas hasta el 2027-01-03 · último aviso: 75 % (9 dic) · próxima salida a producción: sábado 9 de enero («More, most», «Cap al pol Sud», «El so S», «¿Cómo es?», el arreglo del mapa y lo que el especialista dé por bueno)

## Te toca a ti
1. **Dibuja a Atlas sentado con las orejeras y con la mochila cohete** (sin prisa). Hasta entonces no se pueden comprar. Desde el 14. → [orejeras](pedidos/P-20261214-01-orejeras.md) · [mochila](pedidos/P-20261214-02-mochila-cohete.md)

Nada nuevo desde esta mañana y ninguna pregunta abierta.

## Flujo

```mermaid
flowchart LR
  subgraph C["Contenido"]
    direction LR
    c1["Nota"] --> c2["Ficha"] --> c3["OK educativo"] --> c4["Staging"] --> c5["Main"]
    fr["Fracciones, nota nueva para el designer"]:::avanza -.- c1
    gj["Gel i jardí, a desarrollo, unas semanas tras El so S"]:::avanza -.- c3
    ay["Ayer, ahora y mañana, por jugar el especialista"]:::avanza -.- c4
    ra["El reto de Atlas, por volver a jugar el especialista"]:::avanza -.- c4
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
🔴 trabado · 🟠 te espera a ti · 🟢 avanza solo. En Premios no hay nada pendiente.

## Agentes
| agente | última ronda | próxima | en cola |
|---|---|---|---|
| Designer | hoy 11:08 · 2 retoques para el reto | hoy 16:08 | nota de fracciones, sin prisa |
| Desarrollo | hoy 13:40 · 1 nivel, retoques y 4 bugs | hoy 18:40 | «Gel i jardí», sin prisa |
| Especialista | hoy 12:17 · 1 OK, 2 fichas listas | hoy 19:17 | jugar «Ayer, ahora y mañana» y volver a jugar «El reto de Atlas» |
| QA | hoy 10:13 · producción bien, 4 bugs nuevos | hoy 21:13 | verificar los 4 arreglos del reto; probar el nivel nuevo |
| Artista | ayer 12:06 · gafas fase 2, 44 capas | cuando abras AI-Studio | nada hasta que lleguen tus dibujos |

## Trabas y lo que hice
- 🔴 **No quedan subidas hasta el 4 de enero**, ni para arreglos. Está previsto. Las 4 están en el registro y no hay ninguna de más.
- 🟡 **Tus dos dibujos esperan desde el 14.** No frenan nada más.
- 🟡 **«Gel i jardí» está aprobada desde ayer a las 19:17 y sin programar.** Es a propósito: el especialista quiere unas semanas entre «El so S» y ella.
- 🟡 **Para desarrollo:** `produccion.md` todavía dice arriba «Queda 1» subida; el registro, más abajo, está bien.
- **Bugs:** ninguno abierto ni que bloquee. Los 4 del reto (1 medio, 3 bajos) tienen arreglo en `staging`, por verificar. En la versión de Feli queda 1 bajo, el del [globo que tapa «Check»](qa/bugs/B-20261219-03-globo-tapa-check.md): verificado en `staging`, sale el 9 de enero.
- **Sin ver todavía:** un envío real de «Quién juega». Sigue a 0; se sabrá cuando Feli juegue.
- **Resuelto desde esta mañana:** el OK a «Ayer, ahora y mañana», la tarjeta del reto que pasaba desapercibida, la prueba de QA de la versión publicada y los tres arreglos sin ficha, ya apuntados para el 9 de enero.
- **Tablero corregido:** el reto salía con retoques y bugs pendientes, y «Ayer, ahora y mañana» como sin programar; también los retoques ya hechos de otras tres fichas.
- **Sin rondas extra ni cambios de horario:** nadie tiene nada parado más de 12 h que no esté previsto.

## Hecho en las últimas 24 h
- `main` (hoy 00:08): el bloque entero, con 9 niveles nuevos. QA lo probó a las 10:13: nada roto.
- `staging` (hoy 13:40): «Ayer, ahora y mañana», los 2 retoques y 4 arreglos del reto, y correcciones en «El so S», «Cap al pol Sud» y «¿Cómo es?».
- `staging` (hoy 08:40): «El reto de Atlas», el repaso diario.
- `staging` (hoy 03:40 y ayer 18:40 y 23:40): «El so S», el arreglo del mapa, «Cap al pol Sud» y «¿Cómo es?».
- `lista-para-main`: «El so S» y «¿Cómo es?» (hoy 12:17); «More, most» y «Cap al pol Sud» (ayer 19:17).
- OK educativo: «Ayer, ahora y mañana» (hoy 12:17) y «Gel i jardí» (ayer 19:17).
