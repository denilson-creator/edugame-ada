# Cambios incluidos en EduGame v2.0

## Código fuente

- Se conservó JavaScript ES Modules y la extensión `.mjs`; no se migró de lenguaje ni se cambiaron las rutas de importación.
- Se amplió el formato del código para facilitar lectura, edición y exposición.
- Se añadieron comentarios JSDoc a las funciones algorítmicas y comentarios en los puntos de integración de `app.mjs`.
- Se incorporó `Heap.size` para consultar el tamaño del heap sin acceder a su arreglo interno desde Dijkstra.
- Dijkstra ahora rechaza pesos negativos, condición necesaria para que el algoritmo sea correcto.
- Se conservaron las mecánicas de los seis juegos y el Laboratorio algorítmico.

## Pruebas

- Las 10 pruebas originales se ampliaron a 15.
- Se añadieron verificaciones de rutas inexistentes, rechazo de pesos negativos, reproducibilidad del generador pseudoaleatorio y otros casos límite.
- En la verificación de esta versión: 15 pruebas aprobadas y 0 fallidas.
- Se comprobó que el servidor entrega `index.html`, `app.mjs` y `algorithms.mjs` con HTTP 200.
- El benchmark se comprobó en una copia aislada y generó 65 registros. No se sobrescribió el conjunto inicial.

## Documentación académica

- `Fichas_tecnicas_algoritmos.md`: explicación, entrada, salida, complejidad, uso real y preguntas de defensa de cada algoritmo.
- `Fichas_tecnicas_algoritmos.docx`: versión Word editable de las fichas.
- `Mapa_trazabilidad.md`: algoritmo → función → archivo/línea → videojuego o laboratorio.
- `guia-academica.md`: arquitectura y alcance técnico real, sin atribuir tecnologías no implementadas.
- `protocolo_validacion.md`: pasos para repetir pruebas en el equipo de exposición.

## Resultados experimentales

- Se conservó el CSV recibido en `resultados_iniciales.csv`.
- `resultados.csv` quedó ordenado por algoritmo, tamaño y repetición.
- `EduGame_Resultados_Experimentales.xlsx` contiene siete hojas: datos completos, resumen, Monte Carlo, comparación BFS-Dijkstra, Las Vegas, gráficos y notas metodológicas.
- Los gráficos y promedios se calcularon a partir de los 65 registros originales; no se añadieron mediciones inventadas.

## Alcance que sigue pendiente

- Las escenas continúan en Canvas 2D. Babylon.js y gráficos 3D no se han integrado todavía.
- No hay multijugador entre dispositivos ni almacenamiento persistente de usuarios.
- Los bancos de preguntas deben revisarse y ampliarse según el currículo y el nivel educativo.
- La validación técnica no demuestra por sí sola una mejora del aprendizaje.
