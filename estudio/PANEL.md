# Panel del estudio

Actualizado: 2026-12-24 19:30 (Madrid) · 🟡 algo espera: solo tus dos dibujos, sin prisa. Lo demás avanza solo

Netlify: 4 de 4 subidas usadas hasta el 2027-01-03 · último aviso: 75 % (9 dic) · próxima salida a producción: sábado 9 de enero («More, most», «Cap al pol Sud», «El so S», «¿Cómo es?», «Ayer, ahora y mañana», «El reto de Atlas», «Nombres fins a 1000», «Números hasta 100», el arreglo del mapa y, si llegan a tiempo, «Números hasta 1000» y «When I'm older»)

## Te toca a ti
1. **Dibuja a Atlas sentado con las orejeras y con la mochila cohete** (sin prisa). Hasta entonces no se pueden comprar. Desde el 14. → [orejeras](pedidos/P-20261214-01-orejeras.md) · [mochila](pedidos/P-20261214-02-mochila-cohete.md)

Ninguna pregunta abierta. Nada nuevo para ti desde esta mañana.

## Flujo

```mermaid
flowchart LR
  subgraph C["Contenido"]
    direction LR
    c1["Nota"] --> c2["Ficha"] --> c3["OK educativo"] --> c4["Staging"] --> c5["Main"]
    wo["When I am older, propuesta, especialista ahora 19:17"]:::avanza -.- c3
    ac["Accent de les agudes, propuesta, falta corregir la frase 8"]:::avanza -.- c3
    ny["Muntanya lluna col·legi, en staging, 5 decisiones para el especialista"]:::avanza -.- c4
    nm["Números hasta 1000, bug arreglado, QA 21:13 y especialista"]:::avanza -.- c4
    cg["Coger cojo, jugada, sale el 13 de febrero"]:::avanza -.- c4
    zt["Zero cosí dotze, jugada, sale el 20 de febrero"]:::avanza -.- c4
    iy["Il y a un chat, jugada, sale el 6 de febrero"]:::avanza -.- c4
    fr["Fractions, en staging hasta marzo"]:::avanza -.- c4
    gj["Gel i jardí, jugada, sale el 30 de enero"]:::avanza -.- c4
    l9["8 fichas lista para main y arreglo del mapa, salen el 9 de enero"]:::avanza -.- c4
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

En Premios no hay nada vivo. Las 8 `lista-para-main`: «More, most», «Cap al pol Sud», «El so S», «¿Cómo es?», «Ayer, ahora y mañana», «El reto de Atlas», «Nombres fins a 1000» y «Números hasta 100».

## Agentes
| agente | última ronda | próxima | en cola |
|---|---|---|---|
| Game designer | hoy 16:08 · 2 fichas nuevas en propuesta | hoy 21:08 | copiar la frase 8 corregida y las respuestas del especialista |
| Desarrollo | hoy 18:40 · «Muntanya» subida a `staging` | hoy 23:40 | nada `aprobada`; «When I'm older» si la aprueban |
| Especialista | corriendo ahora (19:17, salió a las 19:21) | mañana 12:17 | OK a «When I'm older» y a las agudes, frase 8, decisiones de «Muntanya», jugar «Números hasta 1000» |
| QA | hoy 10:13 · bug alta en «Números hasta 1000» | hoy 21:13 | verificar B-20261224-01 y probar «Muntanya» en `staging` |
| Artista | 19 dic 12:06 · gafas, 44 capas | cuando abras AI-Studio | orejeras y mochila, tras tus dibujos |

## Trabas y lo que hice
- 🔴 **No quedan subidas hasta el 4 de enero**, ni para arreglos. Está previsto. Las 4 están en el registro, `main` sigue en eeb684f y no hay ninguna de más. Último aviso de Netlify: 75 % (9 dic), sin avisos nuevos.
- 🟡 **Tus dos dibujos esperan desde el 14.** No frenan nada más.
- 🟡 **Para desarrollo:** `produccion.md` sigue diciendo arriba «Queda 1» subida; el registro, más abajo, está bien (4 de 4). Sin corregir desde el 21.
- **Frase 8 de las agudes** («Jo ___ vull jugar» con *japonès*): el designer la marcó a las 16:08 y bloquea el OK de esa ficha hasta que el especialista la corrija en la nota. El especialista está en su ronda ahora mismo; no es traba todavía.
- **Bugs:** [B-20261224-01](qa/bugs/B-20261224-01-femenino-casillas-1000.md) (`alta`) está `arreglado-en-staging` desde las 13:44; lo verifica QA a las 21:13. Bloquea solo «Números hasta 1000». En la versión de Feli queda 1 bajo, el del [globo que tapa «Check»](qa/bugs/B-20261219-03-globo-tapa-check.md): verificado en `staging`, sale el 9 de enero.
- **Nada espera más de 12 h.** Las 2 fichas nuevas, desde las 16:13, con el especialista ahora; «Muntanya» en `staging` desde las 18:55, con el especialista y QA. Sin rondas extra: todos tienen ronda pronto o están corriendo.
- **Esperas a propósito:** «Gel i jardí» sale el 30 de enero; «Il y a un chat», el 6 de febrero; «Coger, cojo», el 13 de febrero; «Zero, cosí, dotze», el 20 de febrero; «Muntanya», detrás; «Fractions», en `staging` hasta marzo.
- **Sin ver todavía:** un envío real de «Quién juega».
- **Tablero:** al día, sin cambios.
- **Sin rondas extra ni cambios de horario.**

## Hecho en las últimas 24 h
- `staging` (hoy 18:55): «Muntanya, lluna, col·legi» (7553770).
- Fichas nuevas (hoy 16:13): «When I'm older» (inglés, póster, prioridad alta) y «Sofà, cafè, camió: l'accent de les agudes» (catalán).
- `staging` (hoy 13:44): arreglo del bug `alta` de «Números hasta 1000» (eaa1610).
- OK educativo (hoy 12:17): «Muntanya, lluna, col·legi»; aceptado el arreglo del femenino de «Números hasta 1000»; 2 notas nuevas para el designer.
- QA (hoy 10:13): bug `alta` en «Números hasta 1000»; retoque de «Nombres fins a 1000» probado sin bugs.
- `staging` (hoy 00:32): «Números hasta 1000» y retoque del femenino en «Nombres fins a 1000».
