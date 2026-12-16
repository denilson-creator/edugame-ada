/**
 * Genera mediciones de los algoritmos con semillas reproducibles.
 * Los tiempos varían según la computadora y la carga del sistema.
 * Ejecutar con: node benchmark.mjs
 */
import * as A from './public/algorithms.mjs';
import { mkdirSync, writeFileSync } from 'node:fs';
import { performance } from 'node:perf_hooks';

const rows = ['algoritmo,tamano,repeticion,ms,resultado'];

function record(algorithm, size, repetition, elapsedMs, result) {
    rows.push([
        algorithm,
        size,
        repetition,
        elapsedMs.toFixed(5),
        result
    ].join(','));
}

// Monte Carlo: cinco repeticiones para cada número de simulaciones.
for (const simulations of [100, 1000, 10000, 100000]) {
    for (let repetition = 0; repetition < 5; repetition++) {
        const random = A.rng(repetition + 1);
        const start = performance.now();
        const result = A.monteCarlo(0.6, 0.5, simulations, random);
        const elapsed = performance.now() - start;
        record('MonteCarlo', simulations, repetition, elapsed, result.win / simulations);
    }
}

// Las Vegas, BFS y Dijkstra: se prueban sobre el mismo mapa por repetición.
for (const width of [10, 20, 40]) {
    for (let repetition = 0; repetition < 5; repetition++) {
        const startGeneration = performance.now();
        const map = A.lasVegas(width, A.rng(repetition));
        const generationTime = performance.now() - startGeneration;
        record('LasVegas', width * width, repetition, generationTime, map.attempts);

        const startBfs = performance.now();
        const bfsPath = A.bfs(map.g, 0, width * width - 1);
        const bfsTime = performance.now() - startBfs;
        record('BFS', width * width, repetition, bfsTime, bfsPath.length - 1);

        const startDijkstra = performance.now();
        const dijkstraResult = A.dijkstra(map.g, 0, width * width - 1);
        const dijkstraTime = performance.now() - startDijkstra;
        record('Dijkstra', width * width, repetition, dijkstraTime, dijkstraResult.cost);
    }
}

mkdirSync('docs', { recursive: true });
writeFileSync('docs/resultados.csv', `${rows.join('\n')}\n`, 'utf8');
console.log(`Se guardaron ${rows.length - 1} mediciones en docs/resultados.csv`);
