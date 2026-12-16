# EduGame v2.0 — Mapa de trazabilidad algoritmo–función–juego

Este mapa responde a la pregunta: **¿en qué archivo y función está implementado el algoritmo y en qué parte del sitio se utiliza?**

| Tema | Implementación | Línea de implementación | Integración en `app.mjs` | Juego / demostración |
|---|---|---:|---|---|
| Autómata finito determinista | `transition(state, event)` | 392 | start(), answer() y botón pausa | Juegos competitivos |
| Grafo / lista de adyacencia | `graph(grid, width)` | 145 | maze() recibe el grafo desde lasVegas() | Laberinto y búsqueda del tesoro |
| Matriz de adyacencia | `matrix(adjacencyList)` | 166 | lab() calcula la dimensión de la matriz | Laboratorio |
| BFS | `bfs(adjacencyList, start, target)` | 186 | lasVegas() valida conectividad; lab() mide pasos | Generación de laberintos y laboratorio |
| DFS | `dfs(adjacencyList, start, target)` | 210 | lab() muestra longitud del recorrido | Laboratorio |
| Dijkstra | `dijkstra(adjacencyList, start, target)` | 248 | maze() calcula pista y ruta del rival | Laberinto y búsqueda del tesoro |
| Min-Heap | `class Heap` | 28 | Utilizado internamente por dijkstra() | Laberinto y laboratorio indirectamente |
| Las Vegas | `lasVegas(size, random, limit)` | 288 | maze() solicita un mapa | Laberinto y búsqueda del tesoro |
| Backtracking | `backtracking(items, quota)` | 317 | lab() construye cuestionario de ejemplo | Laboratorio |
| Trie | `class Trie` | 87 | lab() consulta prefijos del vocabulario | Laboratorio |
| Monte Carlo | `monteCarlo(p, q, simulations, random)` | 348 | lab() ejecuta simulaciones configurables | Laboratorio |
| Muestreo ponderado | `weighted(items, weights, random)` | 375 | question() selecciona nivel de Matemática | Juegos competitivos |
| Euler explícito | `euler(position, target, deltaTime)` | 409 | start()/tick() actualiza posiciones | Tira y afloja, carrera y escalada |
| Sistema complejo / autómata celular | `ecosystem(cells, width, random)` | 420 | eco() calcula siguiente generación | Guardianes de la naturaleza |

## Funciones de integración de la interfaz

| Función en `app.mjs` | Línea | Responsabilidad |
|---|---:|---|
| `question()` | 76 | Construye preguntas y aplica weighted() a la dificultad matemática. |
| `start(id)` | 132 | Inicia el juego, configura el AFD y activa el ciclo de animación. |
| `answer(value)` | 166 | Comprueba respuestas, actualiza puntajes y estima desempeño. |
| `tick(time)` | 187 | Actualiza movimiento visual mediante Euler. |
| `maze(id)` | 327 | Integra Las Vegas, BFS indirectamente, Dijkstra y movimientos del rival. |
| `eco()` | 385 | Integra el autómata celular de Guardianes de la naturaleza. |
| `lab()` | 411 | Expone algoritmos complementarios y mediciones experimentales. |

> Las líneas son referencias de esta versión v2.0. Si se modifica el código, vuelve a buscar la función en VS Code porque los números pueden cambiar.
