# Evaluar un sistema a partir de sus resultados

- Identificador provisional: `AISEL-01-001`
- Área: Pensamiento sistémico
- Versión: 0.1.0 (borrador parcial)
- Fecha de revisión: 2026-12-08
- Alcance: fragmento recuperado de la primera lección y ampliación didáctica explícita. No reproduce la lección original íntegra.

## Objetivo de aprendizaje

Evaluar si un sistema satisface su propósito, identificar qué evidencias faltan y priorizar los fallos según su impacto. Requiere solo nociones básicas de porcentajes y procesos.

!!! info "Concepto esencial"
    Que los componentes de un sistema funcionen no demuestra que su resultado global sea aceptable. Hay que medir la salida final respecto a los objetivos y revisar qué se pierde en las etapas intermedias.

## Modelo mental

![Flujo: entrada, filtrado, validación documental y publicación. Las decisiones de descarte se registran para revisar posibles pérdidas; los resultados publicados se auditan.](../../assets/diagrams/aisel-01-001-flujo.svg)

Cada etapa transforma la entrada o decide si puede continuar. El control de calidad final no sustituye la evaluación de los descartes. La auditoría aporta evidencia para corregir el sistema.

## Caso recuperado: boletín automatizado de noticias

En el fragmento disponible del ejercicio se describía un sistema de selección y validación documental de noticias. Se identificaron dos errores factuales en noticias publicadas y se mencionó una tasa del 16,6 % de publicaciones con errores. Los datos completos de entrada, descartes y publicaciones no están disponibles en la fuente recuperada.

### Ejercicio recuperado

Como responsable del sistema, responde antes de abrir la guía:

1. ¿Consideras que el sistema está funcionando bien?
2. ¿Qué información adicional necesitarías para evaluarlo?
3. ¿En qué parte del sistema investigarías primero?
4. ¿Mantendrías activa la publicación automática mientras investigamos los dos errores?

??? note "Guía de evaluación y razonamiento"
    - No basta con conocer las tasas de paso de los primeros filtros. Hay que confirmar la calidad de sus decisiones y la exactitud de lo publicado.
    - Revisar muestras de elementos descartados y los casos publicados con errores. Reconstruir fuentes, decisión de validación y contenido final.
    - Priorizar los errores que llegan a la salida cuando su impacto reputacional es mayor. Empezar por localizar la causa del fallo de validación documental y comprobar si el error se introdujo después.
    - Ante errores factuales relevantes sin causa conocida, suspender la publicación automática o pasar a revisión humana. Reanudarla con criterios de aceptación y pruebas explícitas.
    - Los umbrales de tolerancia dependen del propósito, gravedad y evidencia estadística; no existe un porcentaje universal.

## Ampliación didáctica: cómo medir el sistema

Esta sección es material nuevo de apoyo, no una transcripción de la lección original.

| Pregunta | Medida o evidencia |
| --- | --- |
| ¿Qué calidad tiene la salida? | Publicaciones con al menos un error / publicaciones auditadas. |
| ¿Qué se pierde? | Muestra etiquetada de descartes y análisis de noticias válidas omitidas. |
| ¿Dónde nace el error? | Trazabilidad de decisiones, fuentes y transformaciones. |
| ¿Se puede reanudar? | Causa identificada, controles corregidos y validación independiente sobre casos representativos. |

Diferencia entre número de errores y número de publicaciones afectadas. Una publicación puede contener varios errores. No calcules una tasa si no conoces el denominador.

### Simulador: tasa de publicaciones con errores

Valores iniciales hipotéticos para practicar. No son datos recuperados del ejercicio.

<div class="aisel-simulator" data-aisel-simulator>
  <label>Publicaciones auditadas <input data-total type="number" min="1" max="1000000" step="1" value="100" inputmode="numeric"></label>
  <label>Publicaciones con al menos un error <input data-errors type="number" min="0" max="100" step="1" value="2" inputmode="numeric"></label>
  <p>Resultado: <output data-result aria-live="polite">2,00 %</output></p>
</div>

Fórmula: 100 × publicaciones con error / publicaciones auditadas. Si JavaScript no está disponible, utiliza la fórmula directamente.

Predice qué ocurre con dos publicaciones erróneas al pasar de 100 a 1.000 publicaciones auditadas. ¿Puede concluirse que el sistema es seguro solo con ese porcentaje?

??? note "Comprobación de la ampliación"
    La proporción pasa de 2 % a 0,2 %. Eso no determina por sí solo la seguridad: faltan la gravedad de los fallos, la calidad de la auditoría y la incertidumbre de la estimación.

## Errores frecuentes

- Confundir tasa de paso de un filtro con calidad de clasificación.
- Ignorar los descartes y los falsos negativos.
- Confundir una cifra de rendimiento con un criterio de aceptación.
- Corregir etapas al azar en lugar de investigar la causa y priorizar el impacto.
- Reanudar una automatización de riesgo sin verificar sus controles.

## Prueba observable de comprensión

Entregar un diagnóstico breve que separe hechos, información faltante y decisiones; proponer una investigación priorizada y una condición verificable de reanudación. Justificar por qué la calidad final y la revisión de descartes son medidas complementarias.

## Transferencia

Aplica las mismas preguntas a un agente que extrae estadísticas oficiales o a un sistema que clasifica documentos. Identifica el daño asociado a un falso positivo y un falso negativo en cada caso.

## Ficha de referencia

!!! tip "Para recordar"
    Propósito → salida → evidencia → prioridad → corrección → nueva validación. Mide tanto lo que pasa como lo que se descarta; nunca confundas actividad con calidad.

## Estado de recuperación

El enunciado cuantitativo completo y el segundo ejercicio original no se han recuperado. No se sustituyen por ejercicios inventados ni se publica la evaluación individual. El simulador y las explicaciones complementarias son propuestas nuevas de apoyo.

[Volver al área](index.md) · [Método de aprendizaje](../../metodo-de-aprendizaje.md)
