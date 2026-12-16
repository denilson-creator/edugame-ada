# EduGame v2.0 — Guía académica para informe y exposición

## 1. Título de trabajo

**Diseño e implementación de una plataforma web de aprendizaje gamificado y competitivo mediante algoritmos de grafos, búsqueda, métodos probabilísticos y sistemas complejos para estudiantes de educación inicial y primaria.**

El título puede ajustarse a los temas exactos exigidos por el docente y a las funcionalidades finales demostradas.

## 2. Problema y alcance

La propuesta aborda la necesidad de ofrecer actividades de práctica académica más interactivas y con distintos niveles de desafío. EduGame presenta minijuegos competitivos y un laboratorio donde se visualizan algoritmos relacionados con los escenarios.

No se ha realizado un diagnóstico en una institución educativa concreta ni una evaluación experimental de aprendizaje con estudiantes. Por ello, el proyecto puede demostrar funcionamiento técnico y potencial de aplicación, pero no afirmar una mejora educativa comprobada.

## 3. Objetivo técnico

Desarrollar un prototipo web local de videojuegos educativos que integre algoritmos de estados, grafos, búsqueda, caminos mínimos, generación aleatoria verificada, selección ponderada, simulación probabilística y un autómata celular didáctico; validar su funcionamiento mediante pruebas y mediciones reproducibles.

## 4. Tecnologías efectivamente utilizadas

- HTML: estructura.
- CSS: estilos.
- JavaScript ES Modules (`.mjs`): lógica y algoritmos.
- Canvas 2D: escenas y animaciones.
- Node.js: servidor HTTP local.
- CSV y XLSX: datos experimentales.

React, TypeScript, Babylon.js, Socket.IO y SQLite no forman parte de la versión v2.0 actual. Pueden ser evaluados como tecnologías futuras, pero no deben aparecer como tecnologías implementadas hasta integrarlas y probarlas.

## 5. Arquitectura real

Navegador → `index.html` → `app.mjs` (interfaz y lógica de juegos) → `algorithms.mjs` (algoritmos). `style.css` define la presentación. Node.js ejecuta `server.mjs` y entrega los recursos de la carpeta `public/`.

## 6. Implementación algorítmica

Consultar `Fichas_tecnicas_algoritmos.md` y `Mapa_trazabilidad.md`. Las fichas incluyen función, archivo, línea, entrada, salida, complejidad, aplicación y preguntas de defensa.

### Algoritmos directamente vinculados a videojuegos

- AFD (`transition`): estados de las partidas competitivas.
- Grafos (`graph`): conexiones y costos de las celdas del laberinto.
- BFS (`bfs`): verificación de conectividad durante la generación Las Vegas.
- Dijkstra y Min-Heap: ruta de costo mínimo y ruta del rival virtual.
- Las Vegas (`lasVegas`): generación de mapas válidos con respaldo.
- Muestreo ponderado (`weighted`): selección de dificultad en preguntas de Matemática.
- Euler (`euler`): suavizado del movimiento de personajes.
- Autómata celular (`ecosystem`): evolución del ecosistema didáctico.

### Algoritmos demostrados en el laboratorio

- DFS: exploración en profundidad.
- Matriz de adyacencia: representación alternativa de grafos.
- Backtracking: selección de preguntas de ejemplo por cuotas.
- Trie: búsqueda de palabras por prefijo.
- Monte Carlo: simulación de partidas sintéticas de diez rondas.

Estas distinciones deben mantenerse en el informe y la exposición.

## 7. Complejidad: referencia resumida

| Algoritmo / operación | Complejidad temporal | Memoria auxiliar | Observación |
|---|---|---|---|
| AFD `transition` | O(1) | O(1) | Conjunto fijo de estados. |
| Lista de adyacencia | O(V + E) | O(V + E) | En cuadrícula, grado máximo 4. |
| Matriz de adyacencia | O(V² + E) construcción | O(V²) | Conveniente para grafos densos. |
| BFS | O(V + E) | O(V) | Camino con menor número de aristas en no ponderados. |
| DFS | O(V + E) | O(V) | No garantiza camino mínimo. |
| Dijkstra + Heap | O((V + E) log V) | O(V + E) | Pesos no negativos; heap con entradas duplicadas. |
| Heap push/pop | O(log n) | O(n) estructura | Min-Heap binario. |
| Backtracking | O(2^n) peor caso | O(n) | Cuotas y poda según niveles disponibles. |
| Trie `insert` / `has` | O(m) | Depende del vocabulario | m = longitud de palabra. |
| Trie `prefix` | O(m + S) | Depende del subárbol | S = nodos visitados al enumerar prefijos. |
| Monte Carlo | O(N) | O(1) | Diez rondas fijas por simulación. |
| Las Vegas | O(L(V + E)) peor caso | O(V + E) | L = límite de intentos; fallback válido. |
| Muestreo ponderado | O(k) | O(1) | k = cantidad de opciones. |
| Euler | O(1) por paso | O(1) | O(k) en k actualizaciones. |
| Autómata celular | O(V) por generación | O(V) | Vecindad de cuatro celdas. |

## 8. Validación experimental

El conjunto inicial contiene 65 registros: 20 de Monte Carlo, 15 de Las Vegas, 15 de BFS y 15 de Dijkstra. Se conservan en `docs/resultados_iniciales.csv` y se organizan en `docs/EduGame_Resultados_Experimentales.xlsx`.

La columna `resultado` no significa lo mismo en todos los algoritmos: Monte Carlo registra proporción de victorias; Las Vegas, intentos; BFS, número de aristas del camino; Dijkstra, costo acumulado. No se deben comparar esos resultados como una sola métrica.

Los tiempos iniciales se generaron en el entorno de creación y no deben presentarse como mediciones del equipo del usuario. Ejecutar `pruebas.bat` en el equipo final y registrar la fecha, Node.js, sistema operativo y condiciones de ejecución.

## 9. Estructura sugerida para el informe

1. Introducción y justificación.
2. Planteamiento del problema y delimitación.
3. Objetivos.
4. Marco teórico: gamificación, algoritmos, grafos, probabilidad y sistemas complejos.
5. Metodología y tecnologías.
6. Análisis y diseño del sistema.
7. Implementación algorítmica.
8. Desarrollo de videojuegos y laboratorio.
9. Validación técnica y resultados experimentales.
10. Aplicación práctica, innovación y limitaciones.
11. Conclusiones y recomendaciones.
12. Referencias y anexos.

## 10. Guion preliminar de exposición

1. Presentar EduGame y el público objetivo.
2. Explicar el problema y la propuesta.
3. Mostrar la arquitectura real y tecnologías utilizadas.
4. Demostrar un juego competitivo y el control de estados.
5. Explicar el laberinto: grafo, BFS, Las Vegas, Dijkstra y Heap.
6. Mostrar cómo se selecciona la dificultad matemática.
7. Demostrar el laboratorio: DFS, matriz, Backtracking, Trie y Monte Carlo.
8. Mostrar Guardianes de la naturaleza y explicar el autómata celular.
9. Presentar pruebas, mediciones y limitaciones.
10. Concluir relacionando resultados con objetivos.

## 11. Limitaciones y trabajo futuro

- Migrar escenas 2D a un motor 3D como Babylon.js después de validar compatibilidad y rendimiento.
- Ampliar y validar curricularmente los bancos de preguntas.
- Mejorar accesibilidad para niños de inicial mediante audio e instrucciones visuales.
- Implementar multijugador entre dispositivos si el alcance y tiempo lo permiten.
- Realizar una evaluación educativa con autorización institucional si se desea medir impacto en aprendizaje.
