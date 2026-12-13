# Estudio de Atlas Academy: cómo trabajamos

Esta carpeta es el **buzón compartido** entre las partes del equipo. Vive en la rama `assets`, que es la que ya usa el artista.
Nadie se habla en directo: cada parte lee y escribe aquí, y el historial de git deja constancia de todo.

| Parte | Quién es | Qué escribe aquí |
|---|---|---|
| **Gabriel** | Dueño del producto | Deberes de Feli, aprobaciones, respuestas a preguntas |
| **Game designer** | Agente `.claude/agents/game-designer.md`, corre solo cada 5 horas | Fichas de nivel, pedidos de assets, revisiones, tablero |
| **Artista** | Agente AI-Studio (Claude Code en el ordenador de Gabriel) | Estado y notas de sus pedidos; los assets van a `assets/` |
| **Especialista educativo** | Agente `.claude/agents/especialista-educativo.md`, corre solo una vez al día (y Claude en el chat del Proyecto) | Mapa curricular y notas de contenido en `curriculo/`; OK educativo de las fichas de contenido; decide qué nivel de contenido pasa a `main` |
| **QA** | Agente `.claude/agents/qa.md`, corre solo dos veces al día (10:13 y 21:13) | Pruebas de staging y prod, bugs en `qa/bugs/`, `qa/ESTADO.md`, sección «QA» del tablero |
| **Desarrollo** | Agente `.claude/agents/desarrollo.md`, corre solo cada 5 horas (y Claude en el chat del Proyecto) | Estado de las fichas que programa; código solo en `staging` |

## Carpetas

```
estudio/
  LEEME.md            este protocolo
  decisiones.md       todo lo decidido por Gabriel y dónde está cada cosa (contexto fijo)
  backlog.md          ideas futuras y pendientes sin decidir, con los assets que pedirían
  tablero.md          lo que está en marcha y preguntas para Gabriel (empieza por aquí)
  ARTISTA.md          instrucciones para el agente artista
  revisar_assets.py   comprobación técnica de imágenes y videos
  deberes/AAAA-MM-DD/ fotos o notas de los deberes de Feli (las sube Gabriel)
  curriculo/mapa.md   temario de Feli por idioma y cola de prioridades (especialista)
  curriculo/contenido/ notas de contenido: qué se aprende, con todas sus palabras (especialista → designer)
  diseno/             fichas de nivel (una por nivel o cambio)
  pedidos/            pedidos de assets (uno por tanda)
  qa/                 QA: run_qa.py (la batería), ESTADO.md, bugs/ (uno por fallo), informes/ (los 14 últimos)
devolver/             assets que no pasan la revisión (convención que ya existía)
```

## Estados

**Fichas de diseño** (`estudio/diseno/*.md`, campo `estado:`)

`propuesta` → `aprobada` o `cambios` (el designer la rehace y la vuelve a poner en `propuesta`) → `en-desarrollo` (desarrollo) → `en-staging` → `lista-para-main` (solo fichas de contenido, la pone el especialista tras jugarla) → `publicada` (está en la versión de Feli).

**Quién aprueba qué (desde el 2026-12-05):**
- **Contenido educativo** (qué se aprende, palabras, frases, cuentas, pistas, progresión): el **especialista educativo**, por delegación de Gabriel. Él revisa después, en producción.
- **Arte, gorros, ropa, galletas, economía de premios**: **Gabriel**, como siempre.
- Una ficha con las dos cosas: el especialista aprueba el contenido y la parte de premios o assets espera a Gabriel en el tablero.

**Preguntas a Gabriel**: en «Preguntas para Gabriel» del tablero, y además **copiadas enteras** en el resumen de quien la hace, con el enlace https://github.com/Galibo86/atlas-academy/blob/assets/estudio/tablero.md. Cada pregunta dice qué se hará si no contesta.

**Pedidos de assets** (`estudio/pedidos/*.md`, campo `estado:`)

| estado | lo pone | significa |
|---|---|---|
| `borrador` | designer | la ficha aún no está aprobada; el artista **no** lo hace todavía |
| `pendiente` | designer | listo para que el artista lo haga |
| `en-curso` | artista | el artista lo está haciendo |
| `entregado` | artista | los archivos ya están en sus rutas de `assets/` |
| `revisado` | designer | (ya no se usa desde 2026-12-13: lo que pasa el filtro va directo a `aprobado`) |
| `devuelto` | designer o Gabriel | algo no vale: los archivos están en `devolver/` con el motivo; el artista lo rehace |
| `aprobado` | designer (OK de arte delegado por Gabriel, 2026-12-13) | OK artístico final; desarrollo ya puede usarlo |
| `descartado` | Gabriel | ya no hace falta |

## Cómo aprueba Gabriel (cualquiera de estas vale)

- Cambiar el `estado:` del archivo en GitHub (por ejemplo, `revisado` → `aprobado`, `propuesta` → `aprobada`).
- Añadir una línea al **Hilo** del archivo: `- AAAA-MM-DD Gabriel: OK` o `- AAAA-MM-DD Gabriel: devolver, el gorro sale torcido`.
- Contestar debajo de una pregunta en `tablero.md`.
- Decírselo a Claude en el chat del Proyecto, que lo apunta aquí.

## Reglas para todos

- En cada archivo, el **Hilo** es la conversación: una línea por mensaje, con fecha y quién habla. No se borra lo de otros.
- Commits con prefijo de quien los hace: `[designer]`, `[artista]`, `[gabriel]`, `[dev]`, `[educacion]`, `[qa]`.
- Siempre `git pull --rebase` antes de empezar y antes de hacer push. Commits pequeños.
- Los assets aprobados no se sobrescriben sin un pedido nuevo.
- El código de la app (`js/`, `css/`, `index.html`) y las ramas `main`/`staging` son solo de desarrollo. A `main` desarrollo solo sube lo que Gabriel pide o las fichas en `lista-para-main`.


## Visualizador (desde 2026-12-09)
Un agente programado (`.claude/agents/visualizador.md`) lee el estado de todo después de las rondas y reescribe `estudio/PANEL.md`: qué le toca a Gabriel, el flujo por etapas y las trabas. Por delegación de Gabriel puede lanzar una ronda extra de un agente que tiene algo parado, ajustar los horarios de las tareas del estudio dentro de unos márgenes y corregir líneas del tablero que contradicen los estados. No cambia estados de fichas, pedidos ni notas, ni toca código. Commits `[visualizador]`.


## QA (desde 2026-12-13)
Un agente programado (`.claude/agents/qa.md`) prueba **staging y prod** dos veces al día: unitarias y estáticas, contenido de todos los niveles, partidas completas, perfiles, armario y regresión (que lo de prod no se pierda al pasar a staging). Lo que falla va a `estudio/qa/bugs/B-….md` para desarrollo, con pasos, causa y arreglo sugerido; QA verifica el arreglo y deja una prueba para que no vuelva.

**Bugs** (`estudio/qa/bugs/*.md`, campo `estado:`): `abierto` (QA) → `en-arreglo` (dev) → `arreglado-en-staging` (dev) → `verificado` (QA) → `cerrado` (QA, cuando está bien en prod). También `reabierto` (QA), `no-es-bug` (QA) y `descartado` (Gabriel). Severidad: `bloqueante`, `alta`, `media`, `baja`. Un bug `bloqueante`/`alta` con `bloquea: D-…` impide publicar esa ficha el sábado. Un `bloqueante` en prod se le pregunta a Gabriel (la subida de reserva solo la pide él).
