# EduGame v2.0 — Fichas técnicas de algoritmos

**Documento de estudio y defensa oral ante el ingeniero**

> Estas fichas se elaboraron inspeccionando el código de EduGame v2.0. Distinguen las funciones que se usan en los videojuegos de las que se demuestran solamente en el Laboratorio algorítmico. Las líneas corresponden a esta versión del ZIP; pueden cambiar si se edita el código.

## Mapa rápido de archivos

| Archivo | Responsabilidad |
|---|---|
| `public/algorithms.mjs` | Implementaciones algorítmicas y estructuras de datos. |
| `public/app.mjs` | Interfaz, preguntas, juegos y llamadas a los algoritmos. |
| `public/style.css` | Presentación visual y adaptación a pantallas. |
| `public/index.html` | Estructura HTML y carga de módulos. |
| `server.mjs` | Servidor HTTP local con Node.js. |
| `benchmark.mjs` | Mediciones experimentales y exportación CSV. |
| `tests/algorithms.test.mjs` | Pruebas automatizadas de los algoritmos. |

## Resumen de trazabilidad

| Algoritmo / estructura | Declaración en `algorithms.mjs` | Uso real en la aplicación |
|---|---:|---|
| AFD / transition | 392 | app.mjs: start(), pausa y finalización |
| Lista de adyacencia / graph | 145 | lasVegas() → maze() y laboratorio |
| Matriz de adyacencia | 166 | Laboratorio; demostración de representación |
| BFS | 186 | lasVegas() valida que exista salida; laboratorio |
| DFS | 210 | Laboratorio algorítmico |
| Dijkstra | 248 | maze(): pista de ruta y movimiento del rival; laboratorio |
| Min-Heap | 28 | Estructura auxiliar de Dijkstra |
| Las Vegas | 288 | Laberinto del saber y Búsqueda del tesoro |
| Backtracking | 317 | Laboratorio: cuestionario con cuotas |
| Trie | 87 | Laboratorio: búsqueda de vocabulario por prefijo |
| Monte Carlo | 348 | Laboratorio: simulación de resultados |
| Muestreo ponderado | 375 | question(): dificultad de Matemática |
| Euler explícito | 409 | start()/tick(): animación de personajes |
| Autómata celular / sistema complejo | 420 | Guardianes de la naturaleza |

## Fichas técnicas y preguntas de defensa

### 1. Autómata finito determinista (AFD)

- **Función / estructura:** `transition(state, event)`
- **Archivo y línea:** `public/algorithms.mjs`, línea 392.
- **Uso en la aplicación:** public/app.mjs, inicio de start(), botón de pausa y finalización al alcanzar la meta.
- **Problema que resuelve:** Evita que la partida acepte eventos incompatibles con el estado actual.
- **Entrada:** Estado actual y evento recibido.
- **Salida:** Nuevo estado; si la transición no está definida, conserva el estado actual.
- **Complejidad:** O(1) por transición, porque la tabla contiene un conjunto fijo de estados y eventos.

**¿Por qué se utiliza?**

Una partida tiene etapas y no todos los eventos son válidos en todas ellas. El AFD hace explícitas las reglas y evita transiciones arbitrarias.

**Posible pregunta del ingeniero:**

¿Por qué utilizar un autómata y no varias condiciones sueltas?

**Respuesta que debes aprender y explicar:**

Porque el autómata centraliza los estados permitidos y sus transiciones. Así se controla de forma consistente cuándo se puede iniciar, pausar, continuar o finalizar una partida.

**Precisión para la exposición:** La función define también finished → menu mediante reset, aunque el botón de volver a jugar inicia una nueva partida llamando a start(). No afirmar que la transición reset sea la ruta usada por el botón actual.

### 2. Representación de grafos: lista de adyacencia

- **Función / estructura:** `graph(grid, width)`
- **Archivo y línea:** `public/algorithms.mjs`, línea 145.
- **Uso en la aplicación:** public/algorithms.mjs, llamada desde lasVegas(); se consume en maze() y en el laboratorio.
- **Problema que resuelve:** Representar formalmente las conexiones y costos entre posiciones del mapa.
- **Entrada:** Arreglo grid (0 libre, 1 pared) y ancho de la cuadrícula.
- **Salida:** Lista de adyacencia: por cada vértice, una lista de pares [vecino, costo].
- **Complejidad:** O(V + E) para construir la lista; espacio O(V + E). En la cuadrícula el grado máximo es 4.

**¿Por qué se utiliza?**

Un grafo permite aplicar BFS, DFS y Dijkstra sobre el laberinto sin depender directamente de la apariencia visual de la cuadrícula.

**Posible pregunta del ingeniero:**

¿Qué representa un vértice y qué representa una arista en tu laberinto?

**Respuesta que debes aprender y explicar:**

Cada celda transitable es un vértice. Cada movimiento permitido hacia una celda vecina es una arista. Su peso representa el costo de atravesar ese movimiento.

**Precisión para la exposición:** Las paredes se representan con listas vacías; las celdas inicial y final se generan libres.

### 3. Matriz de adyacencia

- **Función / estructura:** `matrix(adjacencyList)`
- **Archivo y línea:** `public/algorithms.mjs`, línea 166.
- **Uso en la aplicación:** public/app.mjs, sección de laboratorio; se calcula el tamaño de la matriz para mostrar el número de celdas.
- **Problema que resuelve:** Mostrar cómo consultar y almacenar conexiones mediante filas y columnas.
- **Entrada:** Lista de adyacencia ponderada.
- **Salida:** Matriz donde 0 indica ausencia de arista y un valor positivo indica el peso.
- **Complejidad:** O(V² + E) tiempo de construcción y O(V²) espacio.

**¿Por qué se utiliza?**

Permite comparar dos formas clásicas de representar grafos. La matriz facilita consultar si existe una arista, pero consume más memoria en grafos dispersos.

**Posible pregunta del ingeniero:**

¿Por qué no utilizaste matriz de adyacencia para todo el laberinto?

**Respuesta que debes aprender y explicar:**

Porque el laberinto es disperso: cada celda tiene como máximo cuatro vecinos. La lista de adyacencia almacena solamente las conexiones existentes y evita reservar V² posiciones.

**Precisión para la exposición:** En la versión actual se demuestra en el laboratorio; el recorrido del videojuego utiliza la lista de adyacencia.

### 4. Búsqueda en anchura (BFS)

- **Función / estructura:** `bfs(adjacencyList, start, target)`
- **Archivo y línea:** `public/algorithms.mjs`, línea 186.
- **Uso en la aplicación:** public/algorithms.mjs, lasVegas(); public/app.mjs, juego maze() indirectamente mediante lasVegas() y sección lab().
- **Problema que resuelve:** Determinar si existe una ruta y encontrar un camino con la menor cantidad de aristas en grafos no ponderados.
- **Entrada:** Grafo, vértice inicial y vértice destino.
- **Salida:** Arreglo con la secuencia de vértices del camino; arreglo vacío si no hay ruta.
- **Complejidad:** O(V + E) tiempo y O(V) espacio auxiliar.

**¿Por qué se utiliza?**

BFS explora por niveles y permite verificar conectividad de forma sistemática. Para el verificador del generador basta saber si la meta es alcanzable.

**Posible pregunta del ingeniero:**

¿BFS encuentra siempre el camino de menor costo?

**Respuesta que debes aprender y explicar:**

No necesariamente. BFS encuentra el camino con menor cantidad de aristas cuando todas las aristas se consideran equivalentes. Si hay pesos distintos, puede existir un camino con más aristas pero menor costo; para eso usamos Dijkstra.

**Precisión para la exposición:** En el código de generación, BFS verifica existencia de camino; Dijkstra se utiliza para el costo mínimo.

### 5. Búsqueda en profundidad (DFS)

- **Función / estructura:** `dfs(adjacencyList, start, target)`
- **Archivo y línea:** `public/algorithms.mjs`, línea 210.
- **Uso en la aplicación:** public/app.mjs, sección lab(), botón “Generar grafo y comparar”.
- **Problema que resuelve:** Explorar sistemáticamente los vértices de un grafo profundizando por una rama antes de retroceder.
- **Entrada:** Grafo, vértice inicial y vértice destino.
- **Salida:** Camino encontrado o arreglo vacío si no existe.
- **Complejidad:** O(V + E) tiempo y O(V) espacio auxiliar.

**¿Por qué se utiliza?**

Es una estrategia clásica de exploración y permite comparar el comportamiento de una búsqueda en profundidad con BFS.

**Posible pregunta del ingeniero:**

¿Cuál es la diferencia principal entre BFS y DFS?

**Respuesta que debes aprender y explicar:**

BFS utiliza una cola y explora por niveles; DFS utiliza una pila y profundiza por una rama antes de retroceder. DFS no garantiza el camino con menor número de aristas.

**Precisión para la exposición:** DFS no controla el movimiento principal del jugador en el laberinto; se demuestra en el laboratorio.

### 6. Dijkstra

- **Función / estructura:** `dijkstra(adjacencyList, start, target)`
- **Archivo y línea:** `public/algorithms.mjs`, línea 248.
- **Uso en la aplicación:** public/app.mjs, función maze(), cálculo inicial de route, render() y movimiento del rival virtual; también sección lab().
- **Problema que resuelve:** Encontrar un camino de costo mínimo cuando las conexiones tienen pesos no negativos.
- **Entrada:** Grafo ponderado, vértice inicial y vértice destino.
- **Salida:** Objeto { path, cost } con el camino y el costo total; Infinity si no hay ruta.
- **Complejidad:** O((V + E) log V) tiempo en grafos simples con heap binario; O(V + E) espacio en esta implementación que admite entradas duplicadas en el heap.

**¿Por qué se utiliza?**

En el laberinto algunas conexiones cuestan 1 y otras 2. Dijkstra considera esos pesos y encuentra el menor costo acumulado.

**Posible pregunta del ingeniero:**

¿Por qué utilizaste Dijkstra en lugar de BFS?

**Respuesta que debes aprender y explicar:**

Porque en nuestro laberinto existen caminos con diferentes costos. BFS encuentra un camino con menor cantidad de aristas, pero no necesariamente el de menor costo. Dijkstra considera los pesos de las conexiones para encontrar la ruta de menor costo.

**Precisión para la exposición:** Dijkstra requiere pesos no negativos; el código ahora rechaza un peso negativo cuando lo examina.

### 7. Min-Heap (cola de prioridad mínima)

- **Función / estructura:** `Heap.push(value, priority) y Heap.pop()`
- **Archivo y línea:** `public/algorithms.mjs`, línea 28.
- **Uso en la aplicación:** public/algorithms.mjs, dentro de dijkstra(); no se invoca directamente desde la interfaz.
- **Problema que resuelve:** Seleccionar eficientemente el siguiente vértice de menor costo sin ordenar toda la colección en cada iteración.
- **Entrada:** Pares valor-prioridad que se insertan en el heap.
- **Salida:** pop() devuelve el par de menor prioridad; size indica cuántos elementos quedan.
- **Complejidad:** push O(log n), pop O(log n), consulta de size O(1), espacio O(n).

**¿Por qué se utiliza?**

Dijkstra necesita extraer repetidamente la distancia provisional mínima. El heap reduce el costo de esa operación.

**Posible pregunta del ingeniero:**

¿Qué ventaja tiene un Min-Heap frente a ordenar un arreglo en cada paso?

**Respuesta que debes aprender y explicar:**

El Min-Heap mantiene la prioridad mínima en la raíz y permite insertar o extraer en O(log n), sin ordenar toda la colección cada vez.

**Precisión para la exposición:** El heap puede contener entradas antiguas; Dijkstra las descarta cuando su prioridad no coincide con la distancia vigente.

### 8. Generación Las Vegas

- **Función / estructura:** `lasVegas(size, random, limit)`
- **Archivo y línea:** `public/algorithms.mjs`, línea 288.
- **Uso en la aplicación:** public/app.mjs, maze() para Laberinto del saber y Búsqueda del tesoro; también sección lab().
- **Problema que resuelve:** Crear escenarios aleatorios que no sean imposibles de completar.
- **Entrada:** Ancho del mapa, función aleatoria y límite máximo de intentos.
- **Salida:** Grid, grafo, cantidad de intentos y bandera fallback.
- **Complejidad:** O(L(V + E)) en peor caso, con L intentos máximos; memoria O(V + E).

**¿Por qué se utiliza?**

La aleatoriedad genera variedad, pero el verificador garantiza que el mapa aceptado tenga solución. El respaldo evita quedarse sin mapa válido.

**Posible pregunta del ingeniero:**

¿Por qué este procedimiento es Las Vegas y no Monte Carlo?

**Respuesta que debes aprender y explicar:**

Porque el resultado que devuelve cumple la condición de validez: el laberinto aceptado tiene una ruta. El tiempo o número de intentos puede variar. Monte Carlo, en cambio, mantiene un costo de simulación definido y estima resultados probabilísticos.

**Precisión para la exposición:** Tiene un límite de intentos y un respaldo determinista; por eso el peor caso está acotado por L.

### 9. Backtracking

- **Función / estructura:** `backtracking(items, quota)`
- **Archivo y línea:** `public/algorithms.mjs`, línea 317.
- **Uso en la aplicación:** public/app.mjs, sección lab(), botón “Construir cuestionario”.
- **Problema que resuelve:** Seleccionar elementos respetando una cantidad requerida por cada nivel, detectando si la combinación no es posible.
- **Entrada:** Lista de preguntas con propiedad level y objeto de cuotas por nivel.
- **Salida:** Lista seleccionada que satisface las cuotas o null si no existe solución.
- **Complejidad:** O(2^n) en el peor caso; O(n) para pila recursiva y resultado.

**¿Por qué se utiliza?**

El algoritmo prueba una selección, comprueba si puede completar las cuotas y retrocede cuando una decisión no permite llegar a una solución.

**Posible pregunta del ingeniero:**

¿Qué significa retroceder en backtracking?

**Respuesta que debes aprender y explicar:**

Significa deshacer una elección anterior —restaurando la cuota y quitando el elemento— para probar otra alternativa cuando la rama actual no conduce a una solución.

**Precisión para la exposición:** Actualmente se demuestra en el laboratorio; no es el generador de todas las preguntas que aparecen durante los juegos.

### 10. Trie (árbol de prefijos)

- **Función / estructura:** `Trie.insert(word), Trie.has(word), Trie.prefix(prefix)`
- **Archivo y línea:** `public/algorithms.mjs`, línea 87.
- **Uso en la aplicación:** public/app.mjs, Trie se carga con el banco vocab y se consulta en la sección lab() mediante el campo de prefijo.
- **Problema que resuelve:** Buscar palabras por coincidencia exacta o por prefijo sin recorrer linealmente todas las palabras.
- **Entrada:** Palabras para insertar y palabra o prefijo para consultar.
- **Salida:** Booleano para búsqueda exacta y lista de palabras para búsqueda por prefijo.
- **Complejidad:** insert y has O(m), siendo m la longitud de la palabra; prefix O(m + S), siendo S los nodos visitados en el subárbol.

**¿Por qué se utiliza?**

Es adecuado para vocabulario porque comparte los prefijos comunes entre palabras y permite sugerir coincidencias a partir de las primeras letras.

**Posible pregunta del ingeniero:**

¿Qué diferencia hay entre buscar una palabra exacta y buscar un prefijo?

**Respuesta que debes aprender y explicar:**

La búsqueda exacta confirma que la secuencia completa corresponde a una palabra almacenada. La búsqueda por prefijo localiza el nodo del prefijo y recorre su subárbol para recuperar todas las palabras que comienzan igual.

**Precisión para la exposición:** La selección de preguntas de Comunicación sigue siendo aleatoria desde el banco de ejemplo; Trie se demuestra en el laboratorio, no selecciona preguntas en el juego.

### 11. Monte Carlo

- **Función / estructura:** `monteCarlo(p, q, simulations, random)`
- **Archivo y línea:** `public/algorithms.mjs`, línea 348.
- **Uso en la aplicación:** public/app.mjs, sección lab(), controles de probabilidad y número de simulaciones.
- **Problema que resuelve:** Estimar probabilidades de resultado mediante repetición de experimentos aleatorios.
- **Entrada:** Probabilidades p y q, número N de simulaciones y generador aleatorio.
- **Salida:** Contadores win, loss, tie y N.
- **Complejidad:** O(N) tiempo porque cada simulación ejecuta diez rondas; O(1) espacio auxiliar.

**¿Por qué se utiliza?**

Permite observar cómo cambian las estimaciones al aumentar el número de simulaciones y comparar escenarios de habilidad.

**Posible pregunta del ingeniero:**

¿Qué ocurre si aumentamos N de 100 a 100 000?

**Respuesta que debes aprender y explicar:**

Aumenta el trabajo de cómputo, pero normalmente la estimación se vuelve más estable y reduce la variación aleatoria. No garantiza que cada ejecución produzca exactamente el mismo valor si se usa una fuente aleatoria distinta.

**Precisión para la exposición:** Esta simulación es experimental y no reproduce exactamente la mecánica real de los juegos a cinco aciertos. No adapta automáticamente la dificultad en esta versión.

### 12. Muestreo ponderado

- **Función / estructura:** `weighted(items, weights, random)`
- **Archivo y línea:** `public/algorithms.mjs`, línea 375.
- **Uso en la aplicación:** public/app.mjs, función question(); se calcula skill a partir de aciertos y preguntas respondidas.
- **Problema que resuelve:** Elegir desafíos con probabilidades diferentes para adaptar gradualmente la práctica.
- **Entrada:** Elementos candidatos, pesos asociados y función aleatoria.
- **Salida:** Uno de los elementos, con probabilidad proporcional a su peso.
- **Complejidad:** O(k) tiempo y O(1) espacio auxiliar para k opciones.

**¿Por qué se utiliza?**

Permite que los niveles de dificultad tengan probabilidades distintas según el desempeño, en lugar de seleccionar siempre de forma uniforme.

**Posible pregunta del ingeniero:**

¿Cómo influye el desempeño del estudiante en la selección?

**Respuesta que debes aprender y explicar:**

El código calcula una habilidad aproximada a partir de aciertos y respuestas intentadas. Ese valor modifica los pesos de los niveles fácil, medio y difícil; luego weighted selecciona uno según esos pesos.

**Precisión para la exposición:** Esta adaptación está implementada para Matemática. Comunicación y Ciencia usan selección aleatoria de sus bancos de ejemplo.

### 13. Método de Euler explícito

- **Función / estructura:** `euler(position, target, deltaTime)`
- **Archivo y línea:** `public/algorithms.mjs`, línea 409.
- **Uso en la aplicación:** public/app.mjs, función start(), bucle tick() de animación en los juegos de tira y afloja, carrera y escalada.
- **Problema que resuelve:** Actualizar una posición visual en pequeños pasos temporales para producir movimiento fluido.
- **Entrada:** Posición actual, posición objetivo y tiempo transcurrido deltaTime.
- **Salida:** Nueva posición aproximada.
- **Complejidad:** O(1) por actualización; O(k) para k fotogramas.

**¿Por qué se utiliza?**

El movimiento no salta directamente al puntaje final: se aproxima en cada fotograma y genera una transición visual más suave.

**Posible pregunta del ingeniero:**

¿Qué ecuación diferencial estás aproximando?

**Respuesta que debes aprender y explicar:**

La actualización corresponde a un paso de Euler explícito para dx/dt = 8(target − x), con el factor de paso limitado a 1 para no sobrepasar el objetivo.

**Precisión para la exposición:** Es una aproximación numérica usada para animación, no una simulación física realista de fuerzas o aceleración.

### 14. Sistemas complejos: autómata celular estocástico

- **Función / estructura:** `ecosystem(cells, width, random)`
- **Archivo y línea:** `public/algorithms.mjs`, línea 420.
- **Uso en la aplicación:** public/app.mjs, función eco(), botón “Siguiente generación”.
- **Problema que resuelve:** Mostrar cómo reglas sencillas aplicadas localmente pueden producir cambios colectivos en una cuadrícula.
- **Entrada:** Estado de cada celda, ancho de la cuadrícula y generador aleatorio.
- **Salida:** Nuevo arreglo de estados para la siguiente generación.
- **Complejidad:** O(V) tiempo y O(V) espacio, porque cada celda revisa como máximo cuatro vecinos.

**¿Por qué se utiliza?**

Permite observar interacciones locales y evolución de un sistema con múltiples elementos, sin programar cada resultado global de manera manual.

**Posible pregunta del ingeniero:**

¿Por qué lo consideras un sistema complejo?

**Respuesta que debes aprender y explicar:**

Porque muchas celdas interactúan mediante reglas locales y la evolución global emerge de esas interacciones. El comportamiento conjunto no se define como una sola instrucción global, sino por las actualizaciones repetidas de cada celda.

**Precisión para la exposición:** Es un modelo didáctico simplificado de autómata celular; no está calibrado como modelo ecológico científico ni predice un ecosistema real.

## Preguntas transversales para practicar

**1. ¿Cuál es la diferencia entre algoritmo y estructura de datos?**

Un algoritmo es un procedimiento para resolver un problema. Una estructura de datos organiza la información para que las operaciones sean eficientes. Por ejemplo, Dijkstra es un algoritmo y el Min-Heap es una estructura que ayuda a ejecutarlo eficientemente.

**2. ¿Qué significa complejidad temporal?**

Es una forma de describir cómo crece el trabajo de un algoritmo a medida que aumenta el tamaño de la entrada. No es exactamente el tiempo en segundos de una computadora concreta.

**3. ¿Qué significa complejidad espacial?**

Describe la memoria adicional que necesita el algoritmo para trabajar, según el tamaño de la entrada.

**4. ¿Qué diferencia hay entre validar técnicamente y demostrar impacto educativo?**

Las pruebas técnicas comprueban que las funciones y juegos se comporten como fueron programados. Para afirmar que EduGame mejora el aprendizaje se necesitaría una evaluación educativa con participantes, instrumentos y permisos adecuados. El proyecto actual no ha realizado ese estudio.

**5. ¿Qué tecnologías utiliza realmente la versión actual?**

HTML, CSS, JavaScript con módulos `.mjs`, Canvas 2D para las escenas, Node.js para servir los archivos localmente y CSV/Excel para analizar mediciones. Esta versión todavía no utiliza React, TypeScript ni Babylon.js; la incorporación de 3D queda como siguiente etapa.

## Reglas para una defensa honesta

- No digas que un algoritmo se usa en un videojuego si solamente aparece en el laboratorio.
- No presentes Monte Carlo como el mecanismo que adapta automáticamente la dificultad: esa selección matemática se realiza con `weighted()`.
- No afirmes que Trie selecciona las preguntas de Comunicación: se usa para la búsqueda por prefijo en el laboratorio.
- No llames “camino más corto” a cualquier resultado de BFS cuando hay pesos distintos; especifica si hablas de cantidad de aristas o costo.
- Presenta el ecosistema como un autómata celular didáctico, no como una predicción ecológica real.
- Las cifras de rendimiento dependen del equipo. Repite los benchmarks en la computadora de exposición y registra sus condiciones.

## Cómo localizar una función en VS Code

1. Abre la carpeta `EduGame` en Visual Studio Code.
2. Presiona `Ctrl + Shift + F` para buscar en todos los archivos.
3. Escribe el nombre de la función, por ejemplo `dijkstra(`.
4. Abre `public/algorithms.mjs` para estudiar la implementación.
5. Busca `A.dijkstra` en `public/app.mjs` para ver dónde se llama desde la aplicación.
6. Ejecuta `pruebas.bat` o `npm.cmd test` para verificar que los cambios no rompan las pruebas.
