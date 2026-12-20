# Módulo Explainer (`oscaremeh/modulo-explainer`) — Guía para agentes

Este repositorio es un estudio de código abierto (MIT) para hacer videos explicativos animados solo con código. Está pensado para agentes de programación como **Claude Code** (también funciona con Codex, Cursor y Google Antigravity).

## Por dónde empezar
- **Flujo principal de la skill**: [`skills/modulo-explainer/SKILL.md`](skills/modulo-explainer/SKILL.md)
- **Guía de dirección y retención**: [`skills/modulo-explainer/references/director-playbook.md`](skills/modulo-explainer/references/director-playbook.md)
- **Cómo está hecho el motor y la CLI**: [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md)
- **Más de 100 estilos de animación y 3D, y lanzamientos en 3D** (132 plantillas): [`styles/INDEX.md`](styles/INDEX.md)
- **Servidor MCP del estudio interactivo**: [`core/mcp/server.mjs`](core/mcp/server.mjs)

## Reglas de oro
1. **Cada cuadro depende solo del tiempo**: lo que se ve en la escena debe depender solo de `t` (segundos). Nunca uses `Math.random()` ni la hora real (`Date.now()`).
2. **Dos formatos siempre**: cada escena debe verse bien en `16:9` (`1920×1080`) y en `9:16` (`1080×1920`) usando `st.isPortrait` y `st.safe`.
3. **Revisión obligatoria**: corre `node core/render/readcheck.mjs <estilo-o-html> --aspect both` y `npm test` después de cambiar el motor o los demos de los estilos.
4. **Todo local**: no instales nada global ni uses servicios de pago. Las dependencias de Node van en `node_modules` y las de Python en `.venv` dentro del proyecto.
