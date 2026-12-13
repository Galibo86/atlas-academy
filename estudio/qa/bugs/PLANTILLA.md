---
id: B-AAAAMMDD-NN
estado: abierto
severidad: media          # bloqueante | alta | media | baja
entorno: staging          # staging | prod | ambos
firma: ""                 # la del informe de run_qa.py, si salió en la batería
ficha: ""                 # D-… relacionada, si la hay
bloquea: ""               # D-… en lista-para-main que no debe salir hasta arreglarlo
para: desarrollo          # desarrollo | especialista | designer (si hay que decidir qué es lo correcto)
abierto: AAAA-MM-DD HH:MM
commit-probado: ""        # staging abc1234 / main def5678
---

# Título corto: qué falla, dónde

## Pasos para reproducirlo
1. Entorno y URL (p. ej. staging, `?dev`), jugador, idioma, nivel, etapa, lección.
2. …

## Qué se esperaba
(cita la ficha, la decisión o el comportamiento de prod)

## Qué pasa
(y con qué frecuencia: siempre / a veces, con semilla)

## Evidencia
- captura: `estudio/qa/evidencia/…png`
- consola / pila:

## Causa probable
`js/archivo.js:línea` — por qué.

## Arreglo sugerido
(lo mínimo; desarrollo decide)

## Prueba de regresión
`BUG_TESTS['B-…']` en `estudio/qa/run_qa.py` (falla con el bug, pasa sin él).

## Hilo
- AAAA-MM-DD QA: abierto.
