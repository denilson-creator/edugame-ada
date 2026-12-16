/**
 * EduGame — motor algorítmico.
 *
 * Este módulo reúne las implementaciones utilizadas por los videojuegos y
 * por el Laboratorio algorítmico. Se mantiene en JavaScript ES Modules (.mjs).
 */

/**
 * Crea un generador pseudoaleatorio reproducible mediante un LCG.
 * El mismo valor inicial (seed) produce la misma secuencia.
 * @param {number} seed Semilla entera.
 * @returns {() => number} Función que devuelve valores en [0, 1).
 * Complejidad: O(1) por valor; O(1) de memoria.
 */
export function rng(seed = 1) {
    let state = seed >>> 0;
    return () => {
        state = (Math.imul(1664525, state) + 1013904223) >>> 0;
        return state / 4294967296;
    };
}

/**
 * Cola de prioridad mínima implementada con un heap binario.
 * Se utiliza en Dijkstra para extraer primero el vértice de menor distancia.
 * @complexity push O(log n), pop O(log n), memoria O(n).
 */
export class Heap {
    constructor() {
        this.a = [];
    }

    /** Cantidad de elementos almacenados. */
    get size() {
        return this.a.length;
    }

    /** Inserta un valor con su prioridad. */
    push(value, priority) {
        const heap = this.a;
        let index = heap.length;
        heap.push({ v: value, p: priority });

        // Reestablece la propiedad del min-heap ascendiendo el nuevo elemento.
        while (index > 0) {
            const parent = (index - 1) >> 1;
            if (heap[parent].p <= priority) break;
            [heap[index], heap[parent]] = [heap[parent], heap[index]];
            index = parent;
        }
    }

    /** Extrae el elemento de menor prioridad; devuelve undefined si está vacío. */
    pop() {
        const heap = this.a;
        if (heap.length === 0) return undefined;

        const minimum = heap[0];
        const last = heap.pop();

        if (heap.length > 0) {
            heap[0] = last;
            let index = 0;

            // Reestablece la propiedad del min-heap descendiendo el elemento raíz.
            while (true) {
                let child = index * 2 + 1;
                if (child >= heap.length) break;
                if (child + 1 < heap.length && heap[child + 1].p < heap[child].p) {
                    child++;
                }
                if (heap[index].p <= heap[child].p) break;
                [heap[index], heap[child]] = [heap[child], heap[index]];
                index = child;
            }
        }

        return minimum;
    }
}

/**
 * Árbol de prefijos para almacenar y consultar palabras.
 * La búsqueda exacta cuesta O(m); la enumeración de prefijos depende
 * además del tamaño del subárbol que se recorre.
 */
export class Trie {
    constructor() {
        this.root = {};
    }

    /** Inserta una palabra carácter por carácter. Complejidad: O(m). */
    insert(word) {
        let node = this.root;
        for (const character of word) {
            node[character] ??= {};
            node = node[character];
        }
        node.$ = true;
    }

    /** Comprueba si existe exactamente la palabra. Complejidad: O(m). */
    has(word) {
        let node = this.root;
        for (const character of word) {
            node = node[character];
            if (!node) return false;
        }
        return Boolean(node.$);
    }

    /**
     * Devuelve las palabras que comienzan con el prefijo indicado.
     * Complejidad: O(m + S), donde S es el número de nodos visitados
     * en el subárbol del prefijo.
     */
    prefix(prefix) {
        let node = this.root;
        for (const character of prefix) {
            node = node[character];
            if (!node) return [];
        }

        const results = [];
        function visit(current, word) {
            if (current.$) results.push(word);
            for (const character of Object.keys(current)) {
                if (character !== '$') {
                    visit(current[character], word + character);
                }
            }
        }

        visit(node, prefix);
        return results;
    }
}

/**
 * Convierte una cuadrícula (0 = libre, distinto de 0 = pared) en una lista
 * de adyacencia. Cada movimiento ortogonal tiene costo 1 o 2; algunas celdas
 * reciben costo 2 para que Dijkstra tenga pesos que optimizar.
 * Complejidad: O(V + E); en esta cuadrícula cada vértice tiene como máximo 4 vecinos.
 */
export function graph(grid, width) {
    return grid.map((cell, index) => {
        if (cell) return [];

        const neighbors = [index - width, index + width, index - 1, index + 1]
            .filter((next) =>
                next >= 0 &&
                next < grid.length &&
                !grid[next] &&
                (Math.abs(next - index) === width ||
                    Math.floor(next / width) === Math.floor(index / width))
            );

        return neighbors.map((next) => [next, 1 + (next % 3 === 0 ? 1 : 0)]);
    });
}

/**
 * Convierte una lista de adyacencia ponderada en una matriz de adyacencia.
 * Un cero representa ausencia de arista. Complejidad: O(V² + E) tiempo y O(V²) espacio.
 */
export function matrix(adjacencyList) {
    return adjacencyList.map((edges) => {
        const row = Array(adjacencyList.length).fill(0);
        for (const [neighbor, weight] of edges) {
            row[neighbor] = weight;
        }
        return row;
    });
}

/**
 * Búsqueda en anchura (Breadth-First Search).
 * Explora primero todos los vértices de una misma distancia en número de aristas.
 * En grafos no ponderados encuentra un camino con el menor número de aristas.
 * @param {Array<Array<[number, number]>>} adjacencyList Grafo como lista de adyacencia.
 * @param {number} start Vértice inicial.
 * @param {number} target Vértice destino.
 * @returns {number[]} Camino desde start hasta target; [] si no existe.
 * Complejidad: O(V + E) tiempo y O(V) espacio auxiliar.
 */
export function bfs(adjacencyList, start, target) {
    const queue = [start];
    const previous = new Map([[start, -1]]);

    for (let index = 0; index < queue.length; index++) {
        const vertex = queue[index];
        if (vertex === target) break;

        for (const [neighbor] of adjacencyList[vertex]) {
            if (!previous.has(neighbor)) {
                previous.set(neighbor, vertex);
                queue.push(neighbor);
            }
        }
    }

    return reconstructPath(previous, target);
}

/**
 * Búsqueda en profundidad (Depth-First Search).
 * Explora una rama antes de retroceder a otra. No garantiza el camino más corto.
 * Complejidad: O(V + E) tiempo y O(V) espacio auxiliar.
 */
export function dfs(adjacencyList, start, target) {
    const stack = [start];
    const previous = new Map([[start, -1]]);

    while (stack.length > 0) {
        const vertex = stack.pop();
        if (vertex === target) break;

        for (const [neighbor] of adjacencyList[vertex]) {
            if (!previous.has(neighbor)) {
                previous.set(neighbor, vertex);
                stack.push(neighbor);
            }
        }
    }

    return reconstructPath(previous, target);
}

/** Reconstruye un camino a partir del mapa de predecesores. O(L), siendo L la longitud del camino. */
function reconstructPath(previous, target) {
    if (!previous.has(target)) return [];

    const result = [];
    for (let vertex = target; vertex !== -1; vertex = previous.get(vertex)) {
        result.push(vertex);
    }
    return result.reverse();
}

/**
 * Dijkstra con min-heap para encontrar el camino de menor costo en un grafo
 * con pesos no negativos. El heap puede contener entradas antiguas; se descartan
 * cuando su prioridad ya no coincide con la distancia vigente.
 * @returns {{path: number[], cost: number}} Camino y costo total; Infinity si no hay ruta.
 * Complejidad: O((V + E) log V) tiempo para grafos simples; O(V + E) espacio
 * por las distancias, predecesores y posibles entradas duplicadas del heap.
 */
export function dijkstra(adjacencyList, start, target) {
    const distances = Array(adjacencyList.length).fill(Infinity);
    const previous = new Map([[start, -1]]);
    const heap = new Heap();
    distances[start] = 0;
    heap.push(start, 0);

    while (heap.size > 0) {
        const { v: vertex, p: currentCost } = heap.pop();

        // Descarta una entrada antigua que quedó en la cola tras una mejora.
        if (currentCost !== distances[vertex]) continue;
        if (vertex === target) break;

        for (const [neighbor, weight] of adjacencyList[vertex]) {
            if (weight < 0) {
                throw new RangeError('Dijkstra requiere pesos no negativos.');
            }

            const candidate = currentCost + weight;
            if (candidate < distances[neighbor]) {
                distances[neighbor] = candidate;
                previous.set(neighbor, vertex);
                heap.push(neighbor, candidate);
            }
        }
    }

    return {
        path: reconstructPath(previous, target),
        cost: distances[target]
    };
}

/**
 * Generación Las Vegas de un laberinto: se genera un mapa aleatorio y se acepta
 * únicamente si BFS verifica que existe un camino entre inicio y meta.
 * Si se alcanza el límite de intentos, devuelve una cuadrícula abierta válida.
 * Complejidad: O(L(V + E)) en el peor caso, con L intentos máximos.
 */
export function lasVegas(size, random = Math.random, limit = 500) {
    for (let attempts = 1; attempts <= limit; attempts++) {
        const grid = Array.from(
            { length: size * size },
            (_, index) => index !== 0 && index !== size * size - 1 && random() < 0.27 ? 1 : 0
        );
        const adjacencyList = graph(grid, size);

        // La solución no se acepta hasta comprobar que el objetivo es alcanzable.
        if (bfs(adjacencyList, 0, size * size - 1).length > 0) {
            return { grid, g: adjacencyList, attempts, fallback: false };
        }
    }

    // Respaldo determinista: todas las celdas quedan libres y existe una ruta.
    const grid = Array(size * size).fill(0);
    return {
        grid,
        g: graph(grid, size),
        attempts: limit,
        fallback: true
    };
}

/**
 * Selección por backtracking que busca cumplir exactamente las cuotas por nivel.
 * Prueba incluir un elemento y retrocede si esa decisión impide completar la cuota.
 * Complejidad: O(2^n) en el peor caso; O(n) para la pila y el resultado.
 */
export function backtracking(items, quota) {
    const result = [];

    function search(index, remaining) {
        if (Object.values(remaining).every((value) => value === 0)) return true;
        if (index === items.length) return false;

        const level = items[index].level;
        if (remaining[level] > 0) {
            result.push(items[index]);
            remaining[level]--;

            if (search(index + 1, remaining)) return true;

            // Retroceso: restaura la cuota y retira el elemento elegido.
            remaining[level]++;
            result.pop();
        }

        return search(index + 1, remaining);
    }

    return search(0, { ...quota }) ? result : null;
}

/**
 * Simulación Monte Carlo de N partidas sintéticas de diez rondas.
 * Compara las probabilidades de acierto p y q y cuenta victorias, derrotas y empates.
 * No reproduce exactamente las partidas reales a cinco puntos de los videojuegos.
 * Complejidad: O(N) tiempo (diez rondas por simulación) y O(1) espacio auxiliar.
 */
export function monteCarlo(p, q, simulations, random = Math.random) {
    let win = 0;
    let loss = 0;
    let tie = 0;

    for (let simulation = 0; simulation < simulations; simulation++) {
        let scoreA = 0;
        let scoreB = 0;

        for (let round = 0; round < 10; round++) {
            scoreA += random() < p ? 1 : 0;
            scoreB += random() < q ? 1 : 0;
        }

        if (scoreA > scoreB) win++;
        else if (scoreB > scoreA) loss++;
        else tie++;
    }

    return { win, loss, tie, N: simulations };
}

/**
 * Muestreo aleatorio ponderado. Los pesos mayores aumentan la probabilidad
 * de seleccionar el elemento correspondiente.
 * Complejidad: O(k) tiempo y O(1) espacio auxiliar para k elementos.
 */
export function weighted(items, weights, random = Math.random) {
    const totalWeight = weights.reduce((sum, weight) => sum + weight, 0);
    let threshold = random() * totalWeight;

    for (let index = 0; index < items.length; index++) {
        threshold -= weights[index];
        if (threshold < 0) return items[index];
    }

    return items.at(-1);
}

/**
 * Tabla de transición de un autómata finito determinista para las partidas.
 * Estados: menu, playing, paused y finished. Un evento no definido conserva el estado.
 * Complejidad: O(1) por transición porque el conjunto de estados es finito y fijo.
 */
export function transition(state, event) {
    const transitions = {
        menu: { start: 'playing' },
        playing: { pause: 'paused', finish: 'finished' },
        paused: { resume: 'playing', finish: 'finished' },
        finished: { reset: 'menu' }
    };

    return transitions[state]?.[event] ?? state;
}

/**
 * Paso de Euler explícito para aproximar dx/dt = 8(target - x).
 * El factor se limita a 1 para evitar un salto mayor que la distancia restante.
 * En EduGame suaviza el desplazamiento visual de los jugadores hacia su puntuación.
 * Complejidad: O(1) por actualización.
 */
export function euler(position, target, deltaTime) {
    const step = Math.min(1, 8 * deltaTime);
    return position + (target - position) * step;
}

/**
 * Autómata celular estocástico didáctico de tres estados:
 * 0 = tierra, 1 = vegetación y 2 = animal.
 * Cada generación se calcula a partir de la generación anterior.
 * Complejidad: O(V) tiempo y O(V) espacio para V celdas (vecindad de 4 fija).
 */
export function ecosystem(cells, width, random = Math.random) {
    return cells.map((state, index) => {
        const neighbors = [index - width, index + width, index - 1, index + 1]
            .filter((next) =>
                next >= 0 &&
                next < cells.length &&
                (Math.abs(next - index) === width ||
                    Math.floor(next / width) === Math.floor(index / width))
            )
            .map((next) => cells[next]);

        if (state === 0) {
            return neighbors.includes(1) && random() < 0.25 ? 1 : 0;
        }
        if (state === 1) {
            return neighbors.includes(2) && random() < 0.35 ? 2 : 1;
        }
        return random() < 0.18 ? 0 : 2;
    });
}
