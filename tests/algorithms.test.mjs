import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as A from '../public/algorithms.mjs';

test('Heap extrae elementos en orden de prioridad mínima', () => {
    const heap = new A.Heap();
    heap.push('a', 9);
    heap.push('b', 1);
    heap.push('c', 4);
    assert.equal(heap.size, 3);
    assert.deepEqual([heap.pop().v, heap.pop().v, heap.pop().v], ['b', 'c', 'a']);
    assert.equal(heap.pop(), undefined);
});

test('Trie realiza búsqueda exacta y búsqueda por prefijo', () => {
    const trie = new A.Trie();
    trie.insert('casa');
    trie.insert('casco');
    assert.equal(trie.has('casa'), true);
    assert.equal(trie.has('cas'), false);
    assert.deepEqual(trie.prefix('cas').sort(), ['casa', 'casco']);
    assert.deepEqual(trie.prefix('xyz'), []);
});

test('BFS encuentra camino con menos aristas y Dijkstra menor costo', () => {
    const graph = [
        [[1, 9], [2, 1]],
        [[3, 9]],
        [[4, 1]],
        [],
        [[3, 1]]
    ];
    assert.deepEqual(A.bfs(graph, 0, 3), [0, 1, 3]);
    assert.deepEqual(A.dijkstra(graph, 0, 3), { path: [0, 2, 4, 3], cost: 3 });
    assert.ok(A.dfs(graph, 0, 3).length > 0);
    assert.equal(A.matrix(graph)[0][1], 9);
});

test('BFS y Dijkstra devuelven resultado vacío o infinito si no hay ruta', () => {
    const graph = [[], [[2, 1]], []];
    assert.deepEqual(A.bfs(graph, 0, 2), []);
    assert.deepEqual(A.dijkstra(graph, 0, 2), { path: [], cost: Infinity });
});

test('Dijkstra rechaza pesos negativos', () => {
    const graph = [[[1, -1]], []];
    assert.throws(() => A.dijkstra(graph, 0, 1), /pesos no negativos/);
});

test('Las Vegas entrega un mapa con ruta en 200 semillas', () => {
    for (let seed = 0; seed < 200; seed++) {
        const map = A.lasVegas(12, A.rng(seed));
        assert.ok(A.bfs(map.g, 0, 143).length > 0);
    }
});

test('Las Vegas activa el respaldo determinista cuando se agotan intentos', () => {
    const map = A.lasVegas(9, () => 0, 2);
    assert.equal(map.fallback, true);
    assert.ok(A.bfs(map.g, 0, 80).length > 0);
});

test('Backtracking cumple cuotas exactas y detecta imposibilidad', () => {
    const items = [{ level: 'a' }, { level: 'b' }, { level: 'a' }];
    assert.equal(A.backtracking(items, { a: 2, b: 1 }).length, 3);
    assert.equal(A.backtracking(items, { a: 3 }), null);
});

test('Monte Carlo es reproducible y respeta los casos extremos', () => {
    assert.deepEqual(A.monteCarlo(1, 0, 100, A.rng(1)), {
        win: 100, loss: 0, tie: 0, N: 100
    });
    assert.deepEqual(
        A.monteCarlo(0.6, 0.5, 100, A.rng(1)),
        A.monteCarlo(0.6, 0.5, 100, A.rng(1))
    );
});

test('Generador pseudoaleatorio produce secuencias reproducibles', () => {
    const first = A.rng(42);
    const second = A.rng(42);
    assert.deepEqual([first(), first(), first()], [second(), second(), second()]);
});

test('Autómata de partidas permite transiciones válidas y bloquea las demás', () => {
    assert.equal(A.transition('menu', 'pause'), 'menu');
    assert.equal(A.transition('menu', 'start'), 'playing');
    assert.equal(A.transition('playing', 'pause'), 'paused');
    assert.equal(A.transition('paused', 'resume'), 'playing');
    assert.equal(A.transition('playing', 'finish'), 'finished');
});

test('Euler aproxima el movimiento y limita el paso a la posición objetivo', () => {
    assert.equal(A.euler(0, 10, 0.125), 10);
    assert.equal(A.euler(0, 10, 1), 10);
    assert.equal(A.euler(5, 10, 0), 5);
});

test('El ecosistema conserva el tamaño y los tres estados válidos', () => {
    const next = A.ecosystem(Array(16).fill(1), 4, A.rng(2));
    assert.equal(next.length, 16);
    assert.ok(next.every((state) => [0, 1, 2].includes(state)));
});

test('Muestreo ponderado respeta pesos nulos y extremos', () => {
    assert.equal(A.weighted(['a', 'b'], [0, 1], () => 0.2), 'b');
    assert.equal(A.weighted(['a', 'b'], [1, 0], () => 0.1), 'a');
});

test('La matriz de adyacencia conserva el peso y usa cero para ausencia de arista', () => {
    const adjacency = [[[1, 4]], []];
    assert.deepEqual(A.matrix(adjacency), [[0, 4], [0, 0]]);
});
