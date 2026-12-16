import * as A from './algorithms.mjs';
/** Interfaz principal, estado global de la sesión y catálogo de minijuegos. */
const app = document.querySelector('#app');
let settings = {
    grade: '1',
    subject: 'math',
    mode: 'local'
};
let session = 0;
let raf = 0;
const r = Math.random;
const games = [
    ['rope', '🪢', 'Tira y afloja', 'Cada acierto acerca la cuerda a tu equipo.'],
    ['race', '🏁', 'Carrera de sacos', 'Salta hasta la meta con tus respuestas.'],
    ['climb', '🏔️', 'Escalada del saber', 'Alcanza la cima superando desafíos.'],
    ['maze', '🧭', 'Laberinto del saber', 'Abre caminos y encuentra la salida.'],
    ['treasure', '🏝️', 'Búsqueda del tesoro', 'Explora rutas y encuentra el cofre.'],
    ['eco', '🌱', 'Guardianes de la naturaleza', 'Experimenta con un ecosistema dinámico.']
];
const $ = s => document.querySelector(s);
function stop() {
    session++;
    cancelAnimationFrame(raf);
}
/** Construye las opciones HTML de un selector. */
function options(items, selectedValue) {
    return items
        .map(([key, text]) => `<option value="${key}" ${key === selectedValue ? 'selected' : ''}>${text}</option>`)
        .join('');
}
/** Renderiza la pantalla inicial y permite elegir nivel, área, modalidad y juego. */
function home() {
    stop();
    app.innerHTML = `<section class="hero"><div class="eyebrow">APRENDE · COMPITE · DESCUBRE</div><h1>¡La aventura comienza aquí!</h1><p>Elige tu nivel y reta a un compañero. Cada desafío es una oportunidad para aprender.</p></section><section class="setup"><label>Nivel<select id="grade">${options([['i','Inicial · 4–5 años'],...Array.from({length:6},(_,i)=>[String(i+1),`${i+1}.º de primaria`])],settings.grade)}</select></label><label>Área<select id="subject">${options([['math','Matemática'],['words','Comunicación'],['science','Ciencia y Tecnología']],settings.subject)}</select></label><label>Modalidad<select id="mode">${options([['local','Dos jugadores · por turnos'],['solo','Práctica individual'],['bot','Contra rival virtual']],settings.mode)}</select></label></section><h2>Elige tu aventura</h2><div class="cards">${games.map(([id,icon,name,desc])=>`<article class="card"><div class="art">${icon}</div><div><h3>${name}</h3><p>${desc}</p><button data-game="${id}">Jugar →</button></div></article>`).join('')}</div>`;
    for (const key of ['grade', 'subject', 'mode']) {
        $('#' + key).onchange = event => {
            settings[key] = event.target.value;
        };
    }
    document.querySelectorAll('[data-game]').forEach(b => b.onclick = () => start(b.dataset.game))
}
const vocab = [
    ['¿Cuál es un animal?', 'gato', 'mesa', 'lápiz', 'vaso'],
    ['¿Cuál empieza con M?', 'mano', 'sol', 'luna', 'perro'],
    ['¿Cuál es una fruta?', 'pera', 'silla', 'casa', 'tren'],
    ['¿Cuál es lo contrario de frío?', 'caliente', 'pequeño', 'lento', 'azul'],
    ['¿Cuál es el plural de flor?', 'flores', 'flor', 'florar', 'florido']
];

const science = [
    ['¿Qué necesita una planta para vivir?', 'agua', 'plástico', 'vidrio', 'metal'],
    ['¿Qué animal vive en el agua?', 'pez', 'gallina', 'gato', 'caballo'],
    ['¿Qué ilumina la Tierra durante el día?', 'Sol', 'Luna', 'nube', 'árbol'],
    ['¿Qué debemos hacer antes de comer?', 'lavarnos las manos', 'ensuciar las manos', 'correr', 'dormir']
];
/** Trie cargado con el vocabulario; se consulta en el laboratorio por prefijo,
 * no interviene en la selección aleatoria de preguntas de Comunicación.
 */
const trie = new A.Trie();
for (const questionItem of vocab) {
    for (const word of questionItem.slice(1)) {
        trie.insert(word);
    }
}
/** Mezcla un arreglo in situ mediante Fisher–Yates. */
function shuffle(items) {
    for (let index = items.length - 1; index > 0; index--) {
        const swapIndex = Math.floor(r() * (index + 1));
        [items[index], items[swapIndex]] = [items[swapIndex], items[index]];
    }
    return items;
}
/** Genera preguntas: Matemática usa muestreo ponderado según desempeño;
 * Comunicación y Ciencia usan sus bancos de preguntas de ejemplo.
 */
function question(skill = 0.5) {
    // Comunicación y Ciencia seleccionan una pregunta del banco de ejemplos.
    if (settings.subject !== 'math') {
        const bank = settings.subject === 'words' ? vocab : science;
        const [text, answer, ...otherChoices] = bank[Math.floor(r() * bank.length)];
        return {
            text,
            ans: answer,
            choices: shuffle([answer, ...otherChoices])
        };
    }

    // Matemática selecciona el nivel con los pesos calculados según el desempeño.
    const grade = settings.grade === 'i' ? 0 : Number(settings.grade);
    const level = A.weighted(
        [0, 1, 2],
        [Math.max(0.1, 1 - skill), 0.6, Math.max(0.1, skill)]
    );
    const maximum = grade === 0 ? 5 : grade === 1 ? 10 : grade * 8;

    let a = 1 + Math.floor(r() * maximum);
    let b = 1 + Math.floor(r() * maximum);
    const operator = grade >= 3 && level === 2
        ? '×'
        : grade >= 2 && level === 1
            ? '−'
            : '+';

    if (operator === '−' && b > a) {
        [a, b] = [b, a];
    }

    const answer = grade === 0
        ? a
        : operator === '+'
            ? a + b
            : operator === '−'
                ? a - b
                : a * b;
    const text = grade === 0
        ? `¿Cuántas hay? ${'● '.repeat(a)}`
        : `${a} ${operator} ${b} = ?`;

    const choices = new Set([answer]);
    while (choices.size < 4) {
        choices.add(Math.max(0, answer + Math.floor(r() * 11) - 5));
    }

    return {
        text,
        ans: answer,
        choices: shuffle([...choices])
    };
}

/** Inicia los juegos competitivos y gestiona sus estados mediante el AFD transition(). */
function start(id) {
    stop();
    if (id === 'eco') return eco();
    if (id === 'maze' || id === 'treasure') return maze(id);
    let state = A.transition('menu', 'start');
    const scores = [0, 0];
    let turn = 0;
    const tries = [0, 0];
    const correct = [0, 0];
    const target = 5;
    let skill = 0.5;
    let q = question();
    let display = [0, 0];
    let last = performance.now();
    const sid = session;
    app.innerHTML = `<div class="topline"><button id="back">← Juegos</button><h2>${games.find(g=>g[0]===id)[2]}</h2><button id="pause">Pausa</button></div><div class="scores"><div class="score" id="s0"></div><div class="score red" id="s1"></div></div><canvas class="scene" id="scene" width="1000" height="380"></canvas><section class="panel"><div id="turn" class="muted"></div><div class="question" id="q"></div><div class="choices" id="choices"></div><p id="feedback" aria-live="polite"></p></section>`;
    $('#back').onclick = home;
    $('#pause').onclick = () => {
        state = A.transition(state, state === 'paused' ? 'resume': 'pause');
        render()
    };
    function render() {
        let done = state === 'finished';
        $('#s0').textContent = `🔵 Jugador 1 · ${scores[0]}`;
        $('#s1').textContent = settings.mode === 'solo' ? 'Meta: 5 aciertos': `${settings.mode==='bot'?'🤖 Rival':'🟠 Jugador 2'} · ${scores[1]}`;
        $('#turn').textContent = done ? 'Partida terminada': state === 'paused' ? 'En pausa': `Turno del jugador ${turn+1}`;
        $('#q').textContent = done ? (settings.mode === 'solo' ? '¡Meta alcanzada!': `¡Ganó el jugador ${scores[0]>=target?1:2}!`): q.text;
        $('#choices').innerHTML = done ? '<button id="again">Volver a jugar</button>': q.choices.map((c, i) => `<button data-choice="${i}" ${state==='paused'?'disabled':''}>${c}</button>`).join('');
        if (done) $('#again').onclick = () => start(id);
        else document.querySelectorAll('[data-choice]').forEach(b => b.onclick = () => answer(q.choices[ + b.dataset.choice]));
        $('#pause').disabled = done;
        $('#pause').textContent = state === 'paused' ? 'Continuar': 'Pausa'
    }
    /** Evalúa respuestas, actualiza puntajes y calcula la habilidad estimada del turno. */
    function answer(v) {
        if (state !== 'playing') return;
        tries[turn]++;
        let ok = v === q.ans;
        if (ok) {
            scores[turn]++;
            correct[turn]++
        }
        $('#feedback').textContent = ok ? '¡Muy bien!': 'Sigue practicando. Respuesta: ' + q.ans;
        if (settings.mode === 'bot' && scores[0] < target) {
            let prob = Math.max(.3, Math.min(.8, (correct[0] + 1) / (tries[0] + 2)));
            if (r() < prob) scores[1]++
        }
        if (scores.some(x => x >= target)) state = A.transition(state, 'finish');
        else if (settings.mode === 'local') turn = 1 - turn;
        skill = (correct[turn] + 1) / (tries[turn] + 2);
        q = question(skill);
        render()
    }
    render();
    /** Bucle de animación: Euler suaviza la posición visual hacia el puntaje alcanzado. */
    function tick(t) {
        if (sid !== session) return;
        let dt = Math.min(.05, (t - last) / 1000);
        last = t;
        display = display.map((v, i) => A.euler(v, scores[i], dt));
        draw($('#scene'), id, display, t);
        raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
}
/** Dibuja los escenarios 2D y los personajes mediante Canvas. */
function draw(canvas, id, s, t) {
    let c = canvas.getContext('2d'),
    w = canvas.width,
    h = canvas.height;
    let sky = c.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, '#68b8ee');
    sky.addColorStop(.62, '#dcf6ff');
    sky.addColorStop(.63, '#77bf65');
    sky.addColorStop(1, '#337b49');
    c.fillStyle = sky;
    c.fillRect(0, 0, w, h);
    c.fillStyle = '#fff3bc';
    c.beginPath();
    c.arc(865, 65, 36, 0, 7);
    c.fill();
    for (let i = 0; i < 9; i++) {
        let x = i * 143 - 20;
        c.fillStyle = '#7cb19b';
        c.beginPath();
        c.moveTo(x - 130, 240);
        c.lineTo(x, 75 + (i % 3) * 32);
        c.lineTo(x + 145, 240);
        c.fill()
    }
    for (let i = 0; i < 12; i++) {
        let x = i * 95 + 15;
        c.fillStyle = '#765b42';
        c.fillRect(x, 164, 9, 72);
        c.fillStyle = '#408b59';
        c.beginPath();
        c.ellipse(x + 5, 151, 25, 42, 0, 0, 7);
        c.fill()
    }
    function person(x, y, color, hop = 0, sack = false) {
        c.save();
        c.translate(x, y - hop);
        c.fillStyle = '#0002';
        c.beginPath();
        c.ellipse(0, 57 + hop, 25, 8, 0, 0, 7);
        c.fill();
        c.strokeStyle = '#34435c';
        c.lineWidth = 11;
        c.lineCap = 'round';
        c.beginPath();
        c.moveTo( - 8, 25);
        c.lineTo( - 14, 52);
        c.moveTo(8, 25);
        c.lineTo(14, 52);
        c.stroke();
        let g = c.createLinearGradient( - 20, 0, 20, 30);
        g.addColorStop(0, color);
        g.addColorStop(1, '#253858');
        c.fillStyle = g;
        c.beginPath();
        c.roundRect( - 19, - 8, 38, 43, 12);
        c.fill();
        c.fillStyle = '#f1ba92';
        c.beginPath();
        c.arc(0, - 24, 19, 0, 7);
        c.fill();
        c.fillStyle = '#453127';
        c.beginPath();
        c.arc(0, - 29, 19, Math.PI, Math.PI * 2);
        c.fill();
        c.fillStyle = '#283242';
        c.fillRect( - 7, - 23, 3, 4);
        c.fillRect(6, - 23, 3, 4);
        if (sack) {
            c.fillStyle = '#c89455';
            c.beginPath();
            c.roundRect( - 24, 15, 48, 40, 9);
            c.fill();
            c.strokeStyle = '#e5bd7b';
            c.lineWidth = 3;
            c.stroke()
        }
        c.restore()
    }
    if (id === 'rope') {
        let off = (s[1] - s[0]) * 46;
        c.fillStyle = '#e8d6a3';
        c.fillRect(494, 233, 12, 147);
        c.strokeStyle = '#916131';
        c.lineWidth = 9;
        c.beginPath();
        c.moveTo(190 + off, 278);
        c.lineTo(810 + off, 278);
        c.stroke();
        c.fillStyle = '#ffcf44';
        c.fillRect(495 + off, 254, 10, 25);
        for (let i = 0; i < 3; i++) {
            person(235 + i * 75 + off, 270, '#3b82f6');
            person(615 + i * 75 + off, 270, '#ef7842')
        }
    }
    else if (id === 'race') {
        for (let i = 0; i < 2; i++) {
            c.fillStyle = i ? '#dfac81': '#d3b693';
            c.fillRect(50, 232 + i * 67, 900, 62);
            c.strokeStyle = 'white';
            c.setLineDash([15, 12]);
            c.beginPath();
            c.moveTo(50, 293 + i * 67);
            c.lineTo(950, 293 + i * 67);
            c.stroke();
            c.setLineDash([]);
            person(85 + s[i] * 155, 245 + i * 67, i ? '#ef7842': '#3b82f6', Math.abs(Math.sin(t / 140)) * 5, true)
        }
        for (let i = 0; i < 8; i++) {
            c.fillStyle = i % 2 ? 'white': '#263348';
            c.fillRect(900, 228 + i * 17, 18, 17)
        }
    }
    else {
        for (let i = 0; i < 2; i++) {
            let x = 335 + i * 330;
            c.fillStyle = '#a27a49';
            c.fillRect(x - 24, 50, 48, 300);
            for (let j = 0; j < 8; j++) {
                c.fillStyle = '#dec08a';
                c.fillRect(x - 50, 65 + j * 37, 100, 8)
            }
            person(x, 295 - s[i] * 47, i ? '#ef7842': '#3b82f6')
        }
    }
}
/** Laberinto y búsqueda del tesoro: Las Vegas genera el mapa, BFS valida conectividad,
 * Dijkstra calcula la ruta de menor costo y el rival virtual sigue esa ruta.
 */
function maze(id) {
    const n = 9;
    const { grid, g, attempts, fallback } = A.lasVegas(n);
    const goal = n * n - 1;
    const players = [0, 0];
    let turn = 0;
    let q = question();
    let unlocked = false;
    let over = false;
    let show = false;
    let route = A.dijkstra(g, 0, goal);
    app.innerHTML = `<div class="topline"><button id="back">← Juegos</button><h2>${id==='maze'?'Laberinto del saber':'Búsqueda del tesoro'}</h2><button id="hint">Ruta óptima</button></div><section class="panel"><p id="info"></p><div id="grid" class="maze" style="grid-template-columns:repeat(${n},1fr)"></div><div class="controls">${[['↑',-n],['←',-1],['↓',n],['→',1]].map(([s,d])=>`<button data-dir="${d}">${s}</button>`).join('')}</div><p class="small muted">Casillas claras: costo 1. Casillas con punto: costo 2. Generación: ${attempts} intento(s)${fallback?' · respaldo determinista':''}.</p></section><section class="panel"><div id="q" class="question"></div><div id="choices" class="choices"></div><p id="feedback" aria-live="polite"></p></section>`;
    $('#back').onclick = home;
    $('#hint').onclick = () => {
        show = !show;
        render()
    };
    function render() {
        route = A.dijkstra(g, players[turn], goal);
        $('#info').textContent = over ? `¡Jugador ${turn+1} llegó a la meta!`: `Jugador ${turn+1} · ${unlocked?'Elige un camino':'Responde para avanzar'}${show?' · costo óptimo: '+route.cost:''}`;
        $('#grid').innerHTML = grid.map((wall, i) => `<div class="cell ${wall?'wall':show&&route.path.includes(i)?'route':''}">${players[0]===i&&players[1]===i&&settings.mode==='local'?'🔵🟠':players[0]===i?'🔵':players[1]===i&&settings.mode!=='solo'?'🟠':i===goal?'🏆':!wall&&i%3===0?'·':''}</div>`).join('');
        $('#q').textContent = over ? '¡Desafío completado!': q.text;
        $('#choices').innerHTML = over ? '<button id="again">Nuevo mapa</button>': q.choices.map((v, i) => `<button data-c="${i}" ${unlocked?'disabled':''}>${v}</button>`).join('');
        if (over) $('#again').onclick = () => start(id);
        else document.querySelectorAll('[data-c]').forEach(b => b.onclick = () => {
            if (q.choices[ + b.dataset.c] === q.ans) {
                unlocked = true;
                $('#feedback').textContent = '¡Correcto! Elige una dirección.'
            }
            else {
                $('#feedback').textContent = 'Respuesta correcta: ' + q.ans;
                q = question()
            }
            render()
        });
        document.querySelectorAll('[data-dir]').forEach(b => b.disabled = !unlocked || over)
    }
    document.querySelectorAll('[data-dir]').forEach(b => b.onclick = () => {
        let next = players[turn] + Number(b.dataset.dir);
        if (!unlocked || over || !g[players[turn]].some(([v]) => v === next)) return;
        players[turn] = next;
        unlocked = false;
        if (next === goal) over = true;
        else if (settings.mode === 'local') turn = 1 - turn;
        else if (settings.mode === 'bot') {
            let p = A.dijkstra(g, players[1], goal).path;
            if (r() < .55 && p.length > 1) players[1] = p[1];
            if (players[1] === goal) {
                turn = 1;
                over = true
            }
        }
        q = question();
        render()
    });
    render()
}
/** Guardianes de la naturaleza: cada botón calcula una nueva generación del autómata celular. */
function eco() {
    const n = 16;
    let cells = Array.from({ length: n * n }, () => Math.floor(r() * 3));
    let step = 0;
    app.innerHTML = `<div class="topline"><button id="back">← Juegos</button><h2>Guardianes de la naturaleza</h2></div><section class="panel"><p>Observa cómo las reglas locales producen cambios colectivos. La vegetación crece cerca de otras plantas; los animales se expanden cerca de vegetación y algunos desaparecen.</p><div id="eco" class="maze" style="grid-template-columns:repeat(${n},1fr)"></div><div class="controls"><button id="next">Siguiente generación</button><button id="plant">Plantar 10 semillas</button><button id="reset">Reiniciar</button></div><p id="counts"></p><p class="muted">Modelo didáctico de autómata celular estocástico, no un modelo ecológico calibrado. Modalidad individual.</p></section>`;
    $('#back').onclick = home;
    function render() {
        $('#eco').innerHTML = cells.map(v => `<div class="cell" style="background:${['#d7b98c','#75b95b','#c9e6ff'][v]}">${['','🌿','🐇'][v]}</div>`).join('');
        $('#counts').textContent = `Generación ${step} · Tierra: ${cells.filter(v=>v===0).length} · Plantas: ${cells.filter(v=>v===1).length} · Animales: ${cells.filter(v=>v===2).length}`
    }
    $('#next').onclick = () => {
        cells = A.ecosystem(cells, n);
        step++;
        render()
    };
    $('#plant').onclick = () => {
        let empty = shuffle(cells.map((v, i) => v === 0 ? i: - 1).filter(i => i >= 0));
        for (let i of empty.slice(0, 10)) cells[i] = 1;
        render()
    };
    $('#reset').onclick = eco;
    render()
}
/** Laboratorio: demuestra Monte Carlo, grafos, BFS/DFS, Dijkstra, Las Vegas,
 * matriz de adyacencia, backtracking y Trie con controles independientes.
 */
function lab() {
    stop();
    app.innerHTML = `<div class="hero"><h1>Laboratorio algorítmico</h1><p>Experimenta con los algoritmos que sostienen EduGame.</p></div><section class="panel"><h2>Monte Carlo · equilibrio de partidas</h2><label>Probabilidad jugador 1 <input id="p" type="range" min="10" max="90" value="60"></label><label>Probabilidad jugador 2 <input id="b" type="range" min="10" max="90" value="50"></label><label>Simulaciones<select id="N">${[100,1000,10000,100000].map(n=>`<option>${n}</option>`).join('')}</select></label><button id="sim">Simular</button><pre id="mc"></pre></section><section class="panel"><h2>Grafos, Las Vegas y Dijkstra</h2><button id="gen">Generar grafo y comparar</button><pre id="gr"></pre></section><section class="panel"><h2>Backtracking · cuestionario equilibrado</h2><button id="bt">Construir cuestionario</button><pre id="btout"></pre></section><section class="panel"><h2>Trie · búsqueda de vocabulario</h2><input id="prefix" placeholder="Escribe un prefijo"><pre id="words"></pre></section><section class="panel"><h2>Autómata de partidas</h2><pre>menú → jugando ↔ pausa → finalizado</pre><p>Los eventos no permitidos conservan el estado actual. El movimiento visual usa Euler; el ecosistema usa reglas locales probabilísticas.</p></section>`;
    $('#sim').onclick = () => {
        let p = + $('#p').value / 100,
        b = + $('#b').value / 100,
        N = + $('#N').value,
        t = performance.now(),
        v = A.monteCarlo(p, b, N, A.rng(42));
        $('#mc').textContent = JSON.stringify({
            ...v, p, b, probabilidad: v.win / N, ms: performance.now() - t
        }, null, 2)
    };
    $('#gen').onclick = () => {
        let m = A.lasVegas(12),
        goal = 143,
        t = performance.now(),
        b = A.bfs(m.g, 0, goal),
        tb = performance.now() - t;
        t = performance.now();
        let d = A.dijkstra(m.g, 0, goal),
        td = performance.now() - t;
        $('#gr').textContent = JSON.stringify({
            intentos: m.attempts, respaldo: m.fallback, BFS: {
                pasos: b.length - 1, ms: tb, costo: b.slice(1).reduce((sum, v, i) => sum + m.g[b[i]].find(e => e[0] === v)[1], 0)
            }, DFS: {
                pasos: A.dfs(m.g, 0, goal).length - 1
            }, Dijkstra: {
                pasos: d.path.length - 1, costo: d.cost, ms: td
            }, matriz_celdas: A.matrix(m.g).length ** 2, aristas_dirigidas: m.g.flat().length
        }, null, 2)
    };
    $('#bt').onclick = () => {
        $('#btout').textContent = JSON.stringify(A.backtracking(Array.from({
            length: 12
        }, (_, i) => ({
            id: i + 1, level: ['facil', 'medio', 'dificil'][i % 3]
        })), {
            facil: 3, medio: 2, dificil: 1
        }), null, 2)
    };
    $('#prefix').oninput = e => $('#words').textContent = trie.prefix(e.target.value.toLowerCase()).join(', ');
    $('#sim').click();
    $('#gen').click();
    $('#bt').click()
}
$('#home').onclick = home;
$('#lab').onclick = lab;
home();
