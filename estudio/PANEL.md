# Panel del estudio

Actualizado: 2026-12-20 09:30 (Madrid) · 🟡 algo espera: cuatro fichas al especialista, que corre hoy a las 12:17

Netlify: 4 de 4 subidas usadas hasta el 2027-01-03 · último aviso: 75 % (9 dic) · próxima salida a producción: sábado 9 de enero («More, most», «Cap al pol Sud», el arreglo del mapa y lo que el especialista dé por bueno)

## Te toca a ti
1. **Dibuja a Atlas sentado con las orejeras y con la mochila cohete** (sin prisa). Hasta entonces no se pueden comprar. Desde el 14. → [orejeras](pedidos/P-20261214-01-orejeras.md) · [mochila](pedidos/P-20261214-02-mochila-cohete.md)

Nada más: el bloque ya está publicado y la pregunta 21, contestada.

## Flujo

```mermaid
flowchart LR
  subgraph C["Contenido"]
    direction LR
    c1["Nota"] --> c2["Ficha"] --> c3["OK educativo"] --> c4["Staging"] --> c5["Main"]
    ay["Ayer, ahora y mañana, espera OK educativo"]:::traba -.- c2
    gj["Gel i jardí, a desarrollo, unas semanas tras El so S"]:::avanza -.- c3
    ce["Cómo es, por jugar el especialista"]:::avanza -.- c4
    es["El so S, por jugar el especialista"]:::avanza -.- c4
    ra["El reto de Atlas, por jugar el especialista"]:::avanza -.- c4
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
| Designer | hoy 06:08 · sin novedades | hoy 11:08 | 4 decisiones de «El reto de Atlas» y si su tarjeta se ve bastante |
| Desarrollo | hoy 08:40 · «El reto de Atlas» en `staging` | hoy 13:40 | «Gel i jardí», sin prisa |
| Especialista | ayer 19:17 · 1 OK, 2 fichas listas | hoy 12:17 | OK a «Ayer, ahora y mañana»; jugar «¿Cómo es?», «El so S» y «El reto de Atlas» |
| QA | ayer 21:13 · batería completa, 2 bugs nuevos | hoy 10:13 | probar la versión publicada y lo nuevo de `staging` |
| Artista | ayer 12:06 · gafas fase 2, 44 capas | cuando abras AI-Studio | nada hasta que lleguen tus dibujos |

## Trabas y lo que hice
- 🔴 **No quedan subidas hasta el 4 de enero**, ni para arreglos. Está previsto. Las 4 están en el registro; la última salió hoy a las 00:08, por orden tuya.
- 🟡 **«Ayer, ahora y mañana» espera el OK educativo desde ayer a las 21:12**, algo más de 12 h. No lancé una ronda extra: el especialista corre a las 12:17, en menos de 3 h.
- 🟡 **«El reto de Atlas» puede pasar desapercibido.** «Let’s play!» lleva directo al último idioma y se salta la pantalla donde está la tarjeta. Lo avisó desarrollo; le toca al designer a las 11:08.
- 🟡 **QA aún no ha probado la versión ya publicada** (sí el bloque, antes de salir). Le toca a las 10:13. También falta ver el primer envío real de «Quién juega».
- 🟡 **Para el 9 de enero, tres arreglos van sin ficha en `lista-para-main`** y hay que acordarse de incluirlos: el mapa (0255626), las pistas de «My hobbies» (756937c) y [el globo que tapa «Check»](qa/bugs/B-20261219-03-globo-tapa-check.md) (16b2abb), si QA lo verifica.
- 🟡 **Para desarrollo:** `produccion.md` todavía dice arriba «queda 1 subida»; el registro, más abajo, está bien.
- **Bugs:** ninguno bloquea. En la versión de Feli queda 1 conocido, bajo: el del globo. Los otros 4 tienen su arreglo publicado; falta que QA los cierre.
- **Tablero corregido:** la pregunta 21 salía aún como pendiente tuya, las gafas fase 2 como pendientes y el bloque como sin publicar.
- **Sin rondas extra ni cambios de horario.**

## Hecho en las últimas 24 h
- `main` (hoy 00:08): el bloque entero, con 9 niveles nuevos, ayudas en Francés e Italiano, «Quién juega», armario nuevo, rockero y gafas en todas las poses.
- `staging` (hoy 08:40): «El reto de Atlas», el repaso diario.
- `staging` (hoy 03:40): «El so S» y el arreglo del mapa.
- `staging` (ayer): «More, most», «Cap al pol Sud», «¿Cómo es?» y el arreglo del globo.
- OK educativo (ayer): 5 fichas a las 12:17 y «Gel i jardí» a las 19:17.
- `lista-para-main` (ayer 19:17): «More, most» y «Cap al pol Sud».
