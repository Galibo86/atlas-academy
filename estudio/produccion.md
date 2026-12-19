# Subidas a producción (`main`) y créditos de Netlify

Cada `git push origin main` es una subida a producción en Netlify y gasta **15 créditos** de los 300 del mes (plan Free; las ramas `staging` y `assets` no gastan). Si se llega a 300, Netlify **para todos los proyectos de la cuenta** (también brickandclick.biz) hasta el ciclo siguiente.

## Reglas (Gabriel, 2026-12-10)
- **Solo los sábados por la mañana**: lo que esté en `lista-para-main` se publica todo junto, en **un solo push**, en la primera ronda de desarrollo del sábado (08:40) o la siguiente de esa mañana si falla (Gabriel, 2026-12-10: así entran los deberes que pega el viernes). Ningún otro día.
- **Excepción**: lo que Gabriel pida en el chat. También cuenta para el tope.
- **Tope del ciclo actual (hasta 2027-01-03): 4 subidas** desde el 2026-12-10 (Gabriel, 2026-12-13: bajado de 5 a 4 para dejar margen; con 5 se llegaba justo a 300 y se pararía también brickandclick.biz). Queda 1 (la 4.ª, de reserva), desde el 2026-12-19:
  - **Subida 3 = la salida del sábado 19** (la última normal del ciclo): **usada** el 2026-12-19.
  - **Subida 4 = la salida extra del sábado 19 por la tarde**, pedida por Gabriel en el chat (2026-12-19 10:57: «todo hoy»): todo lo `lista-para-main` + «Quién juega» + armario nuevo y rockero + el nivel de aficiones si llega, en **un solo push**. Es la última del ciclo: después, nada a `main` hasta el 2027-01-04, ni arreglos, salvo que Gabriel lo pida sabiendo que la 5.ª llega a 300 y para también brickandclick.biz.
  - **Los sábados 26 de diciembre y 2 de enero no hay salida.** La siguiente salida normal es el **sábado 9 de enero** (ciclo nuevo desde el 4). Con el tope gastado no se sube nada, ni los sábados: se apunta en el tablero y espera al ciclo nuevo (2027-01-04), salvo que Gabriel diga lo contrario en el chat.
- Ciclos de facturación: del día 4 al día 3 del mes siguiente.
- Quien hace un `git push origin main` añade una línea abajo **antes** de subir y comprueba que no pasa del tope.

## Registro
Formato: `- AAAA-MM-DD HH:MM · quién · qué (fichas/commits) · subida N de 5`

### Ciclo 2026-12-04 → 2027-01-03 (300 créditos; ~225 gastados a 2026-12-09 según el aviso del 75 % de Netlify)
- 2026-12-12 08:50 · desarrollo (ronda del sábado 08:40) · 6 fichas `lista-para-main`: D-20261208-acentuacion, D-20261208-nombres-100-ca, D-20261209-parole-gemelle, D-20261209-c-qu-z-g-gu, D-20261209-fr-j-aime, D-20261210-apostrof-ca (cherry-pick de e93264e, 37190d2, 9d4cd03, f4a7440, bb6d921, e105707, 26e25f2, 1c5b865, 46402f8, d6a1314, 5bdc69f); D-20261210-zero-exchange y D-20261210-a-an se quedan fuera (sin el arreglo de la pantalla de niveles, pregunta 12, dejarían «Times tables» y «Prefixes» fuera de la pantalla) · subida 1 de 5
- 2026-12-12 10:52 · Claude (chat, pedido de Gabriel: «Pregunta 12: sí y súbelo hoy») · arreglo de la pantalla de niveles (8e07b7a) + D-20261210-zero-exchange (cab0491) + D-20261210-a-an (f48888b), que estaban `lista-para-main` y solo esperaban el arreglo · subida 2 de 5
- 2026-12-19 08:49 · desarrollo (ronda del sábado 08:40) · sin respuesta a las preguntas 16 y 17, solo lo que entra sin conflictos: D-20261210-dies-mesos-ca (1340cc1, 2ea159c), D-20261208-premios-italiano (2a4f2bf, 63413d0, b8fe4e1), la parte de D-20261203-ropa que no depende del armario nuevo (f459bb1, c3fcef7, 9583429, 41b7247, 398a25f) y los arreglos B-20261213-01 (a7b7c46) y B-20261214-02 (489dd27); más un commit con las huellas de los dibujos · subida 3 de 4
- 2026-12-20 00:08 · Claude (chat; Gabriel: «sí, manda TODO a producción») · el bloque de `release` (eeb684f): todas las fichas `lista-para-main` del bloque + B24 fase 1 + gafas fase 2 + arreglos B-20261215-01, B-20261215-02, B-20261219-01 y B-20261219-02; batería completa de QA en verde (solo B-20261219-03, baja y ya en prod) · **subida 4 de 4: tope del ciclo gastado; no hay más subidas hasta el 4 de enero**
