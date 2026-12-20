# Panel del estudio

Actualizado: 2026-12-20 19:35 (Madrid) · 🟡 algo espera: solo tus dos dibujos, sin prisa. Lo demás avanza solo

Netlify: 4 de 4 subidas usadas hasta el 2027-01-03 · último aviso: 75 % (9 dic) · próxima salida a producción: sábado 9 de enero («More, most», «Cap al pol Sud», «El so S», «¿Cómo es?», «Ayer, ahora y mañana», «El reto de Atlas» y el arreglo del mapa)

## Te toca a ti
1. **Dibuja a Atlas sentado con las orejeras y con la mochila cohete** (sin prisa). Hasta entonces no se pueden comprar. Desde el 14. → [orejeras](pedidos/P-20261214-01-orejeras.md) · [mochila](pedidos/P-20261214-02-mochila-cohete.md)

Nada nuevo desde este mediodía y ninguna pregunta abierta.

## Flujo

```mermaid
flowchart LR
  subgraph C["Contenido"]
    direction LR
    c1["Nota"] --> c2["Ficha"] --> c3["OK educativo"] --> c4["Staging"] --> c5["Main"]
    iy["Il y a un chat, nota nueva para el designer"]:::avanza -.- c1
    fr["Fractions, aprobada, a desarrollo"]:::avanza -.- c3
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
| Game designer | hoy 16:08 · «Fractions» en ficha | hoy 21:08 | nota «Il y a un chat» (francés) |
| Desarrollo | hoy 18:40 · «Gel i jardí» en `staging` | hoy 23:40 | «Fractions», sin prisa |
| Especialista | hoy 19:17 · 1 OK, 2 listas, nota nueva | mañana 12:17 | nada |
| QA | hoy 10:13 · prod y staging, 4 bugs nuevos | hoy 21:13 | verificar los 4 arreglos del reto; probar «Ayer, ahora y mañana» y «Gel i jardí» |
| Artista | 19 dic 12:06 · gafas, 44 capas | cuando abras AI-Studio | orejeras y mochila, tras tus dibujos |

## Trabas y lo que hice
- 🔴 **No quedan subidas hasta el 4 de enero**, ni para arreglos. Está previsto. Las 4 están en el registro y no hay ninguna de más.
- 🟡 **Tus dos dibujos esperan desde el 14.** No frenan nada más.
- 🟡 **Para desarrollo:** `produccion.md` todavía dice arriba «Queda 1» subida; el registro, más abajo, está bien.
- **Bugs:** ninguno `abierto` ni que bloquee el 9 de enero. Los 4 del reto (1 medio, 3 bajos) tienen arreglo en `staging`; los verifica QA. En la versión de Feli queda 1 bajo, el del [globo que tapa «Check»](qa/bugs/B-20261219-03-globo-tapa-check.md): verificado en `staging`, sale el 9 de enero.
- **Esperas a propósito:** «Gel i jardí» sale el 30 de enero, tres semanas después de «El so S». «Fractions» se quedará en `staging` hasta marzo.
- **Sin ver todavía:** un envío real de «Quién juega». En la última comprobación de QA (10:13) seguía a 0.
- **Tablero corregido:** decía que «Fractions», «Ayer, ahora y mañana» y el reto esperaban al especialista; ya contestó.
- **Sin rondas extra ni cambios de horario:** ningún agente tiene nada parado más de 12 h.

## Hecho en las últimas 24 h
- `main` (hoy 00:08): el bloque entero, con los niveles nuevos. QA lo probó a las 10:13: nada roto.
- `staging` (hoy 18:40): «Gel i jardí».
- `staging` (hoy 13:40): «Ayer, ahora y mañana», y los retoques y 4 arreglos del reto.
- `staging` (ayer 23:40, hoy 03:40 y 08:40): «¿Cómo es?», «El so S», el arreglo del mapa y «El reto de Atlas».
- `lista-para-main`: «Ayer, ahora y mañana» y «El reto de Atlas» (hoy 19:17); «El so S» y «¿Cómo es?» (hoy 12:17).
- OK educativo: «Fractions» (hoy 19:17) y «Ayer, ahora y mañana» (hoy 12:17).
