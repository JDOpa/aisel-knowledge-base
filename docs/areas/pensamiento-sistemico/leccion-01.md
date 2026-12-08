# Lección 01 — De utilizar IA a diseñar sistemas inteligentes

- Identificador: `AISEL-PS-001`
- Área: [Pensamiento sistémico](index.md)
- Versión: 0.1.0
- Fecha de revisión: 2026-12-08
- Nivel de evidencia: principios consolidados y casos didácticos. El segundo ejercicio usa datos ficticios.
- Duración orientativa: 25–35 minutos de lectura y trabajo inicial.

## Objetivo de aprendizaje

Diseñar un sistema de IA con responsabilidades y controles explícitos. A partir de dos casos, justificar qué verifica cada etapa, cuándo bloquear la publicación y qué evidencia permite investigar un fallo.

## 1. Concepto fundamental

Un modelo de inteligencia artificial no es, por sí mismo, un sistema inteligente. Es un componente de ese sistema.

Cuando pedimos algo a un modelo, utilizamos una capacidad. Cuando diseñamos un proceso que obtiene información, la interpreta, la verifica, actúa y conserva los resultados, construimos un sistema.

La arquitectura comienza antes que la tecnología. Debemos definir el problema, las responsabilidades, las reglas de operación y los controles antes de elegir un proveedor, un modelo o una plataforma.

## 2. Modelo mental

Uso convencional:

```text
Usuario -> Modelo IA -> Respuesta
```

Sistema diseñado:

```text
                    Objetivo
                       |
                 Orquestación
                       |
        Datos y contexto / Modelo / Herramientas
                       |
                   Validación
                       |
                   Resultado
                       |
            Registro y retroalimentación
```

El modelo es una pieza sustituible. El sistema establece cómo se trabaja y cómo se comprueba el resultado. No todos los sistemas necesitan todos los componentes ni una arquitectura multiagente.

## 3. Ejemplo práctico: motor de investigación estadística

Consideremos un diseño ilustrativo de un motor de investigación basado en el INE:

| Componente | Ejemplo |
| --- | --- |
| Objetivo | Investigación estadística |
| Fuente | INE |
| Interfaz con los datos | MCP |
| Procedimiento especializado | Skill estadística |
| Capacidad de razonamiento | Modelos mediante OpenRouter |
| Control de calidad | Pruebas y validaciones |
| Persistencia | Informes, evidencias y registros |
| Versionado | Git y GitHub |

## 4. Principios operativos

1. ¿Qué problema debe resolver?
2. ¿Qué información necesita?
3. ¿Qué procedimiento debe seguir?
4. ¿Qué decisiones puede delegar en una IA?
5. ¿Qué decisiones no debería delegar?
6. ¿Cómo sabemos que el resultado es correcto?
7. ¿Qué ocurre cuando algo falla?

## 5. Ejercicio 01 — Diseñar un sistema de información autónomo

### Enunciado

Queremos construir un sistema autónomo que genere diariamente un boletín sobre tokenización de activos reales (RWA), con publicación en X y en una web.

El sistema encuentra una noticia que afirma que una empresa ha tokenizado 500 millones de dólares en activos inmobiliarios. La noticia aparece en tres medios especializados, pero ninguno aporta documentación primaria.

Responde a las siete preguntas anteriores aplicándolas al caso. Determina además qué debe comprobar el sistema, qué decisiones puede tomar autónomamente, cuándo debe bloquear la publicación y qué debe conservar para una auditoría posterior. No se requiere código.

### Guía de corrección

El problema es producir un boletín fiable, útil y de coste razonable, no procesar satisfactoriamente todas las noticias descubiertas.

Una arquitectura adecuada emplea filtros sucesivos, reserva el análisis costoso para candidatos relevantes y no publica afirmaciones insuficientemente respaldadas. Tres medios pueden depender de una misma fuente: no constituyen necesariamente tres confirmaciones independientes. Debe buscarse evidencia primaria pertinente y distinguir, por ejemplo, el valor de una cartera del importe efectivamente tokenizado. Si el dato no puede sustentarse, se bloquea la afirmación y, si es esencial para la noticia, se rechaza la publicación.

Es importante distinguir relevancia, completitud y respaldo factual. No todas las noticias necesitan incluir riesgos o rentabilidad potencial: los campos obligatorios dependen del tipo de noticia y la política editorial. Un boletín informativo no debe recomendar inversiones.

### Arquitectura de referencia

```text
Descubrimiento de noticias
    -> Filtro inicial determinista
    -> Clasificación temática (IA de bajo coste, si procede)
    -> Análisis profundo (IA + herramientas)
    -> Verificación de afirmaciones y evidencias
    -> Resumen y edición
    -> Auditoría editorial del texto final
    -> Publicación autorizada en X y web

Cualquier rechazo -> no publicar + registrar motivo
```

La automatización de la autorización no debe confundirse con delegar sin restricciones la política de publicación al modelo. Durante la fase de validación, una persona supervisa los resultados. El control de publicación debe bloquear resultados que no satisfagan los requisitos definidos.

### Código determinista frente a IA

Utilizar código cuando las reglas de una decisión pueden especificarse de forma verificable. Utilizar IA cuando se necesita interpretar significado dependiente del contexto. Combinar ambos cuando convenga.

| Tarea | Enfoque preferente |
| --- | --- |
| Detectar URL duplicadas, comprobar fechas y campos obligatorios | Código |
| Clasificar semánticamente una noticia | IA, si las reglas simples son insuficientes |
| Interpretar qué ha sucedido o identificar afirmaciones a verificar | IA |
| Verificar cálculos y condiciones explícitas | Código |
| Redactar | IA |
| Aplicar una política de autorización definida | Código, a partir de resultados de controles y evidencias |

Evitar filtros iniciales excesivamente restrictivos basados en palabras clave. Un artículo relevante puede usar vocabulario no previsto.

### Principios derivados

- **Pipeline:** etapas sucesivas con responsabilidades diferenciadas.
- **Early rejection:** descartar temprano entradas inválidas o irrelevantes para ahorrar recursos.
- **Model routing:** asignar modelos o mecanismos de procesamiento según las necesidades de cada tarea.
- **Human-in-the-loop:** incorporar revisión humana cuando los riesgos o la falta de validación lo exijan.
- **Evaluación iterativa:** medir resultados y ajustar los controles mediante pruebas.
- **Fail-closed:** impedir la publicación ante un fallo o incumplimiento del control crítico.

### Validación y trazabilidad

Superar los controles no demuestra que un resultado sea verdadero. Solo demuestra que ha satisfecho los controles diseñados. Incluso si los datos de entrada son correctos, el redactor puede introducir errores; por ello se valida también el contenido final.

Descartar no significa olvidar. Conservar, como mínimo:

- Identificador, fecha y fuente de la noticia.
- Etapa y motivo de rechazo o aceptación.
- Evidencias consultadas y resultados intermedios pertinentes.
- Versión de las reglas aplicadas.
- Coste del procesamiento.

Esta información facilita la observabilidad: entender el comportamiento del sistema y localizar patrones de error o descarte. Debe aplicarse una política de retención proporcional y evitar conservar secretos o información innecesaria.

## 6. Ejercicio 02 — Diseñar para el fallo

### Enunciado

Supongamos que el sistema lleva una semana funcionando autónomamente. Los siguientes datos son ficticios:

| Etapa | Noticias |
| --- | ---: |
| Descubiertas | 1.000 |
| Superan filtro inicial | 300 |
| Superan clasificación temática | 120 |
| Superan análisis profundo | 45 |
| Superan verificación documental | 15 |
| Publicadas | 12 |

- Coste total semanal: 4,80 €.
- Coste por noticia publicada: 0,40 €.
- Tasa de publicación: 1,2 %.
- Noticias publicadas con errores factuales detectados: 2.

Como responsable del sistema, responde:

1. ¿Consideras que el sistema está funcionando bien?
2. ¿Qué información adicional necesitarías para evaluarlo?
3. ¿En qué parte del sistema investigarías primero?
4. ¿Mantendrías activa la publicación automática mientras investigamos los dos errores?

### Guía de corrección

El coste es bajo, pero no basta para considerar satisfactorio el funcionamiento. La tasa observada de noticias publicadas con errores es 2/12 = 16,67 %. No puede afirmarse que los primeros filtros funcionen correctamente sin auditar una muestra de aceptadas y rechazadas. Las tasas de paso no son métricas de precisión por sí mismas.

Es necesario conocer los errores concretos, su gravedad, las evidencias disponibles, las decisiones de los filtros y sus resultados intermedios. Investigar prioritariamente los falsos positivos críticos: noticias publicadas con afirmaciones erróneas. Después, medir pérdidas de noticias válidas en los filtros anteriores.

Suspender la publicación externa hasta investigar y corregir el problema y verificar los controles mediante pruebas. Mantener las etapas internas operativas sin efectos externos cuando sea seguro, para obtener evidencia diagnóstica (modo sombra o *shadow mode* en este contexto).

### Asimetría del error

Si la clase positiva se define como «noticia apta para publicar»:

| Tipo | Definición | Consecuencia típica |
| --- | --- | --- |
| Falso positivo | Aceptar una noticia no apta | Desinformación y daño reputacional |
| Falso negativo | Rechazar una noticia apta | Pérdida de una oportunidad editorial |

Priorizar la precisión sobre la exhaustividad cuando el coste de publicar un error es muy superior al de omitir una noticia válida. Esta es una decisión humana de política del sistema.

### Objetivo de calidad y evidencia estadística

En el ejercicio se planteó una tasa objetivo inferior al 1 %, idealmente inferior al 0,1 %. No es un umbral universal ni una garantía ya demostrada.

Con cero errores observados en n publicaciones independientes y representativas, y una auditoría capaz de detectarlos, el límite superior unilateral aproximado al 95 % es 3/n (regla de tres).

| Publicaciones auditadas sin errores | Límite superior aproximado |
| ---: | ---: |
| 30 | 10 % |
| 100 | 3 % |
| 300 | 1 % |
| 1.000 | 0,3 % |
| 3.000 | 0,1 % |
| 30.000 | 0,01 % |

A doce publicaciones semanales, auditar 3.000 llevaría unas 250 semanas. Las pruebas históricas, adversariales y simuladas ayudan a detectar fallos, pero no demuestran por sí solas la tasa de error en producción. La dependencia entre publicaciones y los errores de auditoría limitan la inferencia.

### Análisis de causa raíz (RCA)

Distinguir dónde se manifiesta un error de dónde se origina.

| Etapa de origen posible | Ejemplo |
| --- | --- |
| Fuente | Documento original incorrecto |
| Extracción | Confusión entre millones y miles de millones |
| Interpretación | Intención de tokenizar confundida con ejecución |
| Verificación | Evidencia insuficiente considerada válida |
| Redacción | Afirmación añadida sin respaldo |
| Publicación | Se publica una versión anterior a la validada |

No basta con corregir el texto publicado: hay que identificar el mecanismo que originó el error y aquel que permitió que llegara al público. Conservar resultados intermedios y vincular cada publicación a la versión exacta que se validó facilita el diagnóstico.

## Errores frecuentes

- Confundir la repetición de una noticia en varios medios con confirmaciones independientes. Comprueba el origen de cada afirmación.
- Evaluar la calidad de un filtro solo por cuántos elementos deja pasar. Audita muestras de noticias aceptadas y rechazadas.
- Validar los datos de entrada y omitir la revisión del texto final. Comprueba la versión exacta que se publicará.

## 7. Prueba observable de comprensión

Criterios de evaluación formativa de los dos ejercicios:

- Distinguir modelo, herramientas, datos, orquestación y controles.
- Descomponer el objetivo en etapas con responsabilidades claras.
- Justificar cuándo utilizar código y cuándo IA, sin confundir clasificación con verificación factual.
- Explicar por qué pasar los filtros no equivale a demostrar la verdad.
- Identificar falsos positivos y negativos y priorizarlos según sus consecuencias.
- Justificar la suspensión de efectos externos ante errores críticos.
- Proponer registros que permitan auditar decisiones y localizar causas.

La resolución razonada de los casos demuestra comprensión conceptual. La implementación, las pruebas técnicas reproducibles y la eficacia real de los controles requieren una evaluación posterior independiente. No se debe inferir la adquisición de todas las competencias técnicas por superar los ejercicios conceptuales.

## 8. Transferencia a otros proyectos

Los mismos principios sirven para motores de investigación estadística, análisis cuantitativo, automatizaciones y agentes que acceden a herramientas externas. Cambian los objetivos, las fuentes y los riesgos, no la necesidad de delimitar responsabilidades, validar resultados, conservar evidencia y controlar los efectos externos.

También existe un paralelismo con la prevención de riesgos laborales: identificación de peligros, evaluación de riesgos, jerarquía de controles, investigación de incidentes y evaluación de la eficacia de las medidas preventivas.

## Conceptos relacionados

- [Itinerario formativo](../../itinerario.md)
- [Evaluación y auditoría](../evaluacion-y-auditoria/index.md)

## Referencias

- Hanley, J. A. y Lippman-Hand, A. (1983). *If Nothing Goes Wrong, Is Everything All Right? Interpreting Zero Numerators*. JAMA, 249(13), 1743–1745. Fuente de la regla de tres empleada en el segundo ejercicio. [Artículo](https://doi.org/10.1001/jama.1983.03330370053031)
