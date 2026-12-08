# AISEL Knowledge Base

Manual abierto de ingeniería de sistemas de inteligencia artificial aplicada. Versión 0.1.0.

El [inicio del manual](docs/index.md) y el [itinerario formativo](docs/itinerario.md) dan acceso a las nueve áreas. Las fuentes Markdown se conservan en `docs/`. El progreso personal y las evaluaciones individuales se registran en Notion.

## Compilación local

Con Python 3.12 y el entorno virtual del proyecto:

```bash
python3.12 -m venv .venv
.venv/bin/python -m pip install -r requirements.txt
.venv/bin/zensical build --clean --strict
.venv/bin/zensical serve
```

Si `.venv` ya existe, reutilízalo. Abre la dirección que indique Zensical. La carpeta `site/` contiene la salida generada.

## Publicación

Cloudflare Pages se encargará de compilar y publicar el manual desde la rama `main`. GitHub Actions realizará una validación independiente de la compilación.

- [Repositorio previsto](https://github.com/JDOpa/aisel-knowledge-base)
- Dirección pública del manual: pendiente de configuración en Cloudflare Pages.

## Contribución y licencia

Consulta la [guía de contribución](CONTRIBUTING.md) y la [licencia](LICENSE). Los contenidos formativos se publican bajo CC BY 4.0 y el código auxiliar propio bajo MIT.
