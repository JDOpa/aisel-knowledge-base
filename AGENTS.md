# Reglas para agentes

## Crear

- Escribe en español y utiliza `docs/` como fuente Markdown del manual.
- Para nuevas lecciones, aplica `docs/plantillas.md`. Usa un identificador único y estable, registra versión y fecha de revisión y define una prueba con evidencia observable.
- Distingue conocimiento consolidado, hipótesis y tecnología experimental. Comprueba las referencias y vincúlalas con las afirmaciones que respaldan.
- Marca las áreas vacías como pendientes. Evita contenido de relleno, lecciones o ejercicios declarados como completados sin evidencia y resultados de aprendizaje inventados.

## Revisar

- Comprueba que el objetivo, el ejercicio y la prueba de comprensión se corresponden. Distingue resultados observados de salidas esperadas.
- Usa enlaces relativos a archivos Markdown y comprueba los fragmentos. Revisa los cambios de navegación en `zensical.toml`.
- Audita archivos y diffs preparados para Git. Excluye datos personales, secretos, configuraciones locales, salidas generadas y documentación confidencial. El progreso personal y las evaluaciones individuales se registran en Notion.

## Validar y actualizar

- Compila con `.venv/bin/zensical build --clean --strict`. Comprueba navegación, enlaces y las páginas afectadas en la salida. Registra las comprobaciones realizadas y sus límites.
- Conserva el identificador de cada lección al revisarla. Actualiza su versión y fecha de revisión, y registra cambios relevantes del manual en `CHANGELOG.md`.
- Mantén las dependencias fijadas en `requirements.txt`. Al cambiar una versión, valida la compilación con un entorno limpio.
- Tras publicar, comprueba el resultado de GitHub Actions y la respuesta HTTP del sitio. Registra un despliegue como verificado solo cuando ambas comprobaciones aporten evidencia.

## Diseño didáctico

- Aplica `docs/metodo-de-aprendizaje.md`: objetivo observable, recuperación activa, ejemplo razonado y transferencia.
- Mantén los recursos visuales en `docs/assets/`, estilos en `docs/stylesheets/` y JavaScript local en `docs/javascripts/`. No agregues dependencias, APIs ni seguimiento de usuarios sin justificación y aprobación.
- Distingue los casos recuperados de los ejemplos nuevos. Nunca rellenes lagunas de una fuente de forma silenciosa.
- Comprueba funcionamiento por teclado, móvil, ambos temas, y entradas límite de simuladores.
