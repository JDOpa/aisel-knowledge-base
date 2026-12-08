# Contribuir a AISEL

1. Elige un área del [itinerario](docs/itinerario.md). Usa la [plantilla de lección](docs/plantillas.md) para contenido nuevo y conserva los identificadores al editar.
2. Comprueba referencias, enlaces internos y el criterio de comprensión. Usa ejemplos sintéticos libres de información personal o confidencial.
3. Actualiza la navegación en `zensical.toml` si añades una página y anota los cambios relevantes en `CHANGELOG.md`.
4. Instala las [dependencias fijadas](requirements.txt) y ejecuta `.venv/bin/zensical build --clean --strict`. Abre la vista local para recorrer las páginas afectadas.
5. Revisa `git diff --cached` y la lista de archivos preparados antes de subir cambios. Describe en la solicitud de cambios el alcance y las comprobaciones realizadas.

Consulta las [reglas de revisión](AGENTS.md) y la [licencia](LICENSE).
