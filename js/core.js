/**
 * QuickClip - Núcleo de la aplicación (lógica principal)
 * @module core
 * @version 26
 * @description Contiene toda la lógica del editor: render, timeline, efectos, audio, etc.
 */

import * as State from './state.js';
import * as Utils from './utils.js';

// ============================================
// CONSTANTES Y CONFIGURACIÓN
// ============================================

/** @const {Object} Relaciones de aspecto y resoluciones */
const ASP = {
    '16:9': [1280, 720],
    '9:16': [720, 1280],
    '1:1': [720, 720],
    '21:9': [1680, 720]
};

/** @const {Object} Resoluciones de exportación */
const EXP = {
    '16:9': { 720: [1280, 720], 1080: [1920, 1080], 2160: [3840, 2160] },
    '9:16': { 720: [720, 1280], 1080: [1080, 1920], 2160: [2160, 3840] },
    '1:1': { 720: [720, 720], 1080: [1080, 1080], 2160: [2160, 2160] },
    '21:9': { 720: [1680, 720], 1080: [2560, 1080], 2160: [5120, 2160] }
};

/** @const {Array<string>} Tipos de pista */
const TR = ['Video 2', 'Video 1', 'Subtítulos', 'Audio', 'Texto', 'Formas'];

/** @const {Array<string>} Colores por tipo de pista */
const COL = ['#0984e3', '#6c5ce7', '#e17055', '#00b894', '#e84393', '#fdcb6e'];

/** @const {Array<Object>} Estado de pistas (lock, mute, hide) */
const TS = TR.map(() => ({ lock: false, mute: false, hide: false }));

/** @const {Array<string>} Tipo de medio por pista: v=video, s=sub, a=audio, t=texto, g=formas */
const TT = ['v', 'v', 's', 'a', 't', 'g'];

/** @const {Array<number>} Orden Z (capas) */
const ZO = [2, 1, 30, 1, 20, 10];

/** @const {Object} Colores por tipo de clip */
const CLCOL = {
    video: '#0984e3',
    image: '#00a8c6',
    gif: '#8e7cf0',
    audio: '#00b894',
    text: '#e84393',
    shape: '#c99700',
    sub: '#e17055'
};

/** @const {Array<Array<string>>} Transiciones disponibles */
const TRN = [
    ['none', 'Ninguna'], ['fadeb', 'Fundido a negro'], ['fadew', 'Fundido a blanco'], ['diss', 'Disolución'],
    ['wipeh', 'Cortinilla horizontal'], ['wipev', 'Cortinilla vertical'], ['wiper', 'Cortinilla radial'],
    ['wiped', 'Cortinilla diagonal'], ['zoom', 'Zoom'], ['spin', 'Giro'], ['flash', 'Destello'],
    ['blur', 'Desenfoque'], ['slide', 'Deslizar'], ['glitch', 'Glitch'], ['leak', 'Fuga de luz'],
    ['lens', 'Zoom de lente'], ['tear', 'Desgarro de papel'], ['inv', 'Inversión de color'],
    ['wipel', 'Cortinilla ← derecha'], ['wipeu', 'Cortinilla ↑ abajo'], ['door', 'Puertas (horizontal)'],
    ['doorv', 'Puertas (vertical)'], ['iris', 'Iris rombo'], ['star', 'Iris estrella'],
    ['barsh', 'Persianas horizontales'], ['barsv', 'Persianas verticales'], ['checker', 'Tablero de ajedrez'],
    ['blocks', 'Bloques aleatorios'], ['clock', 'Reloj (barrido)'], ['slider', 'Deslizar desde la derecha'],
    ['slideu', 'Deslizar desde abajo'], ['slided', 'Deslizar desde arriba'], ['flip', 'Volteo'],
    ['zoomin', 'Acercar'], ['whip', 'Latigazo (whip pan)'], ['bounce', 'Rebote'], ['shake', 'Sacudida'],
    ['tvon', 'Encendido de TV'], ['film', 'Quemado de película'], ['wedges', 'Abanico'],
    ['pinwheel', 'Molinillo'], ['slicesv', 'Tiras verticales alternas'], ['slicesh', 'Tiras horizontales alternas'],
    ['slicesr', 'Tiras al azar'], ['circleout', 'Círculo que se abre'], ['irisclose', 'Iris que se cierra'],
    ['diamondclose', 'Rombo que se cierra'], ['heart', 'Iris corazón'], ['zoomrot', 'Zoom con giro'],
    ['flipv', 'Volteo vertical'], ['cube', 'Cubo lateral'], ['bandwipe', 'Barrido de color'],
    ['zoomblurout', 'Alejar desenfocado'], ['dipcolor', 'Fundido a rosa'], ['tiltup', 'Caída con giro'],
    ['stairs', 'Escalera'], ['zigzag', 'Zigzag'], ['wavewipe', 'Ola']
];

/** @const {Object} Mapa transición -> nombre */
const TRNN = Object.fromEntries(TRN);

/** @const {Object} Glifos para transiciones */
const TRG = {
    none: '∅', fadeb: '◼', fadew: '◻', diss: '◍', wipeh: '⇥', wipev: '⇩', wiper: '◎', wiped: '◢',
    zoom: '⤢', spin: '↻', flash: '✺', blur: '≋', slide: '⇤', glitch: '▚', leak: '✹', lens: '◉',
    tear: '✂', inv: '◐', wipel: '⇠', wipeu: '⇡', door: '⟺', doorv: '⇕', iris: '◆', star: '★',
    barsh: '☰', barsv: '⫴', checker: '▦', blocks: '▩', clock: '◔', slider: '↦', slideu: '↥',
    slided: '↧', flip: '⇋', zoomin: '⊕', whip: '⤳', bounce: '⊙', shake: '〰', tvon: '▭',
    film: '✦', wedges: '✺', pinwheel: '✢', slicesv: '⫼', slicesh: '≡', slicesr: '⋮',
    circleout: '●', irisclose: '◉', diamondclose: '◈', heart: '♥', zoomrot: '↻', flipv: '⇅',
    cube: '▣', bandwipe: '▰', zoomblurout: '⊖', dipcolor: '◐', tiltup: '⤵', stairs: '◣',
    zigzag: 'ϟ', wavewipe: '∿'
};

/** @const {Array<string>} Categorías de efectos */
const CATS = [
    '1 · Color y estilo', '2 · Iluminación', '3 · Color y tono', '4 · Desenfoque',
    '5 · Cámara y analógico', '6 · Distorsión', '7 · Luz y brillo', '8 · Movimiento',
    '9 · Artístico', '10 · Superposiciones y máscaras', '11 · Sci-fi / interferencia',
    '12 · Corrección de color pro', '13 · Óptica y lentes', '14 · Tiempo avanzado',
    '15 · Estilos de ilustración', '16 · HUD y realidad aumentada', '17 · Artísticos y retro',
    '18 · ASCII', '19 · Rotoscopia y stop motion', '20 · Persona (IA)', '21 · Ajustes y estilo',
    '22 · Humo y atmósfera'
];

// ============================================
// ESTADO GLOBAL (acceso via State.*)
// ============================================

// Inicializar arrays en State
State.clips = [];
State.assets = [];
State.markers = [];
State.HIST = [];
State.REDO = [];

// ============================================
// FUNCIONES DE UTILIDAD PARA CLIPS
// ============================================

/**
 * Obtiene el tiempo relativo dentro de un clip
 * @param {Object} c - Clip
 * @returns {number} Tiempo relativo (0 a dur)
 */
function uOf(c) {
    return Math.min(c.dur, Math.max(0, State.t - c.start));
}

/**
 * Obtiene valor con fotogramas clave
 * @param {Object} c - Clip
 * @param {string} k - Propiedad
 * @param {number} u - Tiempo relativo
 * @returns {number} Valor interpolado
 */
function kv(c, k, u) {
    const a = c.kf && c.kf[k];
    if (!a || !a.length) return c[k];
    if (u <= a[0].t) return a[0].v;
    const L = a[a.length - 1];
    if (u >= L.t) return L.v;
    for (let i = 1; i < a.length; i++) {
        if (u < a[i].t) {
            const p = a[i - 1], q = a[i];
            let f = (u - p.t) / (q.t - p.t);
            if (p.e === 'hold') f = 0;
            else if (p.e !== 'lin') f = f * f * (3 - 2 * f);
            return p.v + (q.v - p.v) * f;
        }
    }
    return L.v;
}

/**
 * Pone un fotograma clave
 * @param {Object} c - Clip
 * @param {string} k - Propiedad
 * @param {number} u - Tiempo
 * @param {number} v - Valor
 * @param {string} e - Easing
 */
function putKf(c, k, u, v, e) {
    c.kf = c.kf || {};
    const a = c.kf[k] || (c.kf[k] = []);
    u = +u.toFixed(3);
    const f = a.find(x => Math.abs(x.t - u) < 0.02);
    if (f) f.v = v;
    else {
        a.push({ t: u, v, e: e || 'ease' });
        a.sort((x, y) => x.t - y.t);
    }
}

/**
 * Verifica si existe fotograma clave
 * @param {Object} c - Clip
 * @param {string} k - Propiedad
 * @param {number} u - Tiempo
 * @returns {boolean}
 */
function hasKf(c, k, u) {
    const a = c.kf && c.kf[k];
    return !!(a && a.some(x => Math.abs(x.t - u) < 0.02));
}

/**
 * Establece propiedad (con keyframe si hay animación)
 * @param {Object} c - Clip
 * @param {string} k - Propiedad
 * @param {number} v - Valor
 */
function setP(c, k, v) {
    const a = c.kf && c.kf[k];
    if (a && a.length) putKf(c, k, uOf(c), v);
    else c[k] = v;
}

/**
 * Divide fotogramas clave en punto de corte
 * @param {Object} c - Clip
 * @param {number} off - Offset
 * @returns {Object} Fotogramas divididos
 */
function splitKf(c, off) {
    const o = {};
    for (const k in c.kf || {}) {
        const a = c.kf[k];
        if (!a.length) continue;
        o[k] = [{ t: 0, v: kv(c, k, off), e: 'ease' },
            ...a.filter(x => x.t > off + 0.001).map(x => ({ ...x, t: +(x.t - off).toFixed(3) }))];
    }
    return o;
}

/**
 * Formato tiempo mm:ss.d
 * @param {number} s - Segundos
 * @returns {string}
 */
function fmt(s) {
    return Math.floor(s / 60) + ':' + (s % 60).toFixed(1).padStart(4, '0');
}

/**
 * Duración total del proyecto
 * @returns {number}
 */
function total() {
    return State.clips.reduce((m, c) => Math.max(m, c.start + c.dur), 0);
}

/**
 * Verifica si clip es media (video/imagen)
 * @param {Object} c - Clip
 * @returns {boolean}
 */
function isMed(c) {
    return c.type === 'video' || c.type === 'image';
}

/**
 * Verifica si clip es visible en preview
 * @param {Object} c - Clip
 * @returns {boolean}
 */
function isVis(c) {
    return isMed(c) || c.type === 'text';
}

/**
 * Orden de dibujo (capas)
 * @returns {Array<number>}
 */
function DRAWO() {
    return [...State.TR.keys()].filter(i => State.TT[i] !== 'a').sort((a, b) => State.ZO[b] - State.ZO[a]);
}

/**
 * Orden para render (audios al final)
 * @returns {Array<number>}
 */
function ORD() {
    const ix = [...State.TR.keys()];
    return [...ix.filter(i => State.TT[i] !== 'a').sort((a, b) => State.ZO[b] - State.ZO[a]),
        ...ix.filter(i => State.TT[i] === 'a').sort((a, b) => State.ZO[a] - State.ZO[b])];
}

/**
 * Marca proyecto como sucio (necesita render)
 */
function mark() {
    State.dirty = true;
}

/**
 * Toast notification
 * @param {string} m - Mensaje
 * @param {number} ms - Duración
 */
function toast(m, ms) {
    const e = Utils.$('#toast');
    if (!e) return;
    e.textContent = m;
    e.classList.add('on');
    clearTimeout(toast.h);
    toast.h = setTimeout(() => e.classList.remove('on'), ms || 2600);
}

/**
 * Snap para historial (deshacer/rehacer)
 * @param {boolean} f - Forzar
 */
function snap(f) {
    State.PDIRTY = true;
    const n = performance.now();
    if (!f && n - State.hT < 500 && State.HIST.length) return;
    State.hT = n;

    const cl = () => ({
        c: State.clips.map(c => ({
            ...c,
            fxl: JSON.parse(JSON.stringify(c.fxl || [])),
            kf: JSON.parse(JSON.stringify(c.kf || {}))
        })),
        m: State.markers.map(m => ({ ...m }))
    });

    State.HIST.push(cl());
    if (State.HIST.length > 80) State.HIST.shift();
    State.REDO = [];
}

/**
 * Restaura estado del historial
 * @param {Object} a - Estado
 */
function restore(a) {
    State.PDIRTY = true;
    const old = State.clips;
    State.clips = a.c;
    State.markers = a.m;

    old.forEach(c => {
        if (c.el && c.el.pause && !State.clips.some(x => x.el === c.el)) c.el.pause();
    });

    const id = State.sel && State.sel.id;
    State.sel = State.clips.find(c => c.id === id) || null;
    rTL();
    rIns();
}

/**
 * Deshacer
 */
function undo() {
    if (State.HIST.length) {
        State.REDO.push(cl());
        restore(State.HIST.pop());
    }
}

/**
 * Rehacer
 */
function redo() {
    if (State.REDO.length) {
        State.HIST.push(cl());
        restore(State.REDO.pop());
    }
}

/**
 * Clips vinculados (audio-video)
 * @param {Object} c - Clip
 * @returns {Array<Object>}
 */
function linked(c) {
    return c && c.lk ? State.clips.filter(x => x !== c && x.lk === c.lk) : [];
}

/**
 * Elige pista disponible
 * @param {string} y - Tipo
 * @param {number} st - Inicio
 * @param {number} d - Duración
 * @returns {number} Índice de pista
 */
function pickTrack(y, st, d) {
    const ids = [...State.TR.keys()].filter(i => State.TT[i] === y && !State.TS[i].lock)
        .sort((a, b) => State.ZO[a] - State.ZO[b]);
    for (const i of ids) {
        if (!State.clips.some(c => c.track === i && c.start < st + d && c.start + c.dur > st)) return i;
    }
    return addTrack(y);
}

/**
 * Añade nueva pista
 * @param {string} y - Tipo
 * @returns {number} Índice
 */
function addTrack(y) {
    const n = State.TT.filter(x => x === y).length + 1;
    const z = Math.max(0, ...State.TT.map((x, i) => x === y ? State.ZO[i] : 0)) + 1;
    State.TR.push((y === 'v' ? 'Video ' : y === 't' ? 'Texto ' : y === 'g' ? 'Formas ' : y === 's' ? 'Subtítulos ' : 'Audio ') + n);
    State.TT.push(y);
    State.ZO.push(z);
    State.TS.push({ lock: false, mute: false, hide: false });
    State.COL.push(y === 'v' ? '#0984e3' : y === 't' ? '#e84393' : y === 'g' ? '#fdcb6e' : y === 's' ? '#e17055' : '#00b894');
    rTL();
    return State.TR.length - 1;
}

// ============================================
// AUDIO PROFESIONAL
// ============================================

/** @type {Object} Estado monitor */
const MON = { vol: 1, mute: false };

/** Inicializa AudioContext y cadena de audio */
function actx() {
    if (!State.ac) {
        const AC = window.AudioContext || window.webkitAudioContext;
        State.ac = new AC();
        State.master = State.ac.createGain();
        State.comp = State.ac.createDynamicsCompressor();
        State.comp.threshold.value = -4;
        State.comp.knee.value = 8;
        State.comp.ratio.value = 14;
        State.comp.attack.value = 0.003;
        State.comp.release.value = 0.12;
        State.mon = State.ac.createGain();
        State.an = State.ac.createAnalyser();
        State.an.fftSize = 512;
        State.dest = State.ac.createMediaStreamDestination();
        State.gin = State.ac.createGain();
        State.gout = State.ac.createGain();
        State.master.connect(State.gin);
        State.GCH = mkChain(State.gin, State.gout);
        State.gout.connect(State.comp);
        State.comp.connect(State.dest);
        State.comp.connect(State.mon);
        State.mon.connect(State.ac.destination);
        State.comp.connect(State.an);
        setMon();
    }
    if (State.ac.state === 'suspended') State.ac.resume();
}

/** Configura volumen monitor */
function setMon() {
    if (State.mon) State.mon.gain.setTargetAtTime(State.MON.mute ? 0 : State.MON.vol, State.ac.currentTime, 0.02);
}

/** Crea cadena de efectos para un clip */
function mkChain(g, dst) {
    const A = State.ac;
    const N = {};

    const bq = (ty, f, q) => {
        const b = A.createBiquadFilter();
        b.type = ty;
        b.frequency.value = f;
        b.Q.value = q;
        return b;
    };

    N.eq = State.EQF.map(f => {
        const b = bq('peaking', f, 1.2);
        b.gain.value = 0;
        return b;
    });
    N.hp = bq('highpass', 10, 0.7);
    N.lp = bq('lowpass', 20000, 0.7);
    N.ds = A.createWaveShaper();
    N.cp = A.createDynamicsCompressor();
    N.cp.threshold.value = 0;
    N.cp.ratio.value = 1;
    N.pn = A.createStereoPanner();

    const lf = A.createOscillator();
    N.lg = A.createGain();
    lf.frequency.value = 0.6;
    N.lg.gain.value = 0;
    lf.connect(N.lg);
    N.lg.connect(N.pn.pan);
    lf.start();

    N.dry = A.createGain();
    N.wet = A.createGain();
    N.wet.gain.value = 0;
    N.cv = A.createConvolver();

    const nz = A.createBufferSource();
    nz.buffer = noiseBuf();
    nz.loop = true;
    N.ng = A.createGain();
    N.ng.gain.value = 0;
    nz.connect(N.ng);
    nz.start();

    N.out = A.createGain();

    N.rm = A.createGain();
    N.ro = A.createOscillator();
    N.rd = A.createGain();
    N.ro.frequency.value = 5;
    N.rd.gain.value = 0;
    N.ro.connect(N.rd);
    N.rd.connect(N.rm.gain);
    N.ro.start();

    N.dl = A.createDelay(1);
    N.dl.delayTime.value = 0.001;
    N.dlw = A.createGain();
    N.dlw.gain.value = 0;
    N.dlf = A.createGain();
    N.dlf.gain.value = 0;
    N.lo = A.createOscillator();
    N.lm = A.createGain();
    N.lm.gain.value = 0;
    N.lo.frequency.value = 0.3;
    N.lo.connect(N.lm);
    N.lm.connect(N.dl.delayTime);
    N.lo.start();

    N.nrIn = A.createGain();
    N.nrOut = A.createGain();
    g.connect(N.nrIn);
    N.nrIn.connect(N.nrOut);

    let p = N.nrOut;
    [...N.eq, N.hp, N.lp, N.ds, N.rm, N.cp, N.pn].forEach(n => {
        p.connect(n);
        p = n;
    });
    p.connect(N.dl);
    N.dl.connect(N.dlw);
    N.dlw.connect(N.out);
    N.dl.connect(N.dlf);
    N.dlf.connect(N.dl);
    p.connect(N.dry);
    N.dry.connect(N.out);
    p.connect(N.cv);
    N.cv.connect(N.wet);
    N.wet.connect(N.out);
    N.ng.connect(N.out);
    N.out.connect(dst || State.master);

    return N;
}

/** Buffer de ruido para efectos */
let noiseBuffer = null;
function noiseBuf() {
    if (!noiseBuffer) {
        noiseBuffer = State.ac.createBuffer(1, State.ac.sampleRate * 2, State.ac.sampleRate);
        const d = noiseBuffer.getChannelData(0);
        for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    return noiseBuffer;
}

/** Buffers de respuesta impulsiva para reverbs */
const IRS = {};
function irBuf(k) {
    if (IRS[k]) return IRS[k];
    const P = {
        revcat: [4.2, 1.6, 0.4], revstu: [0.35, 3, 0.1], revbath: [1.3, 1.8, 0.9],
        revsub: [2.4, 2.2, 0.6], revhall: [2.8, 1.8, 0.5], revcar: [0.25, 3, 0.05],
        revcave: [5, 1.2, 0.3], revplate: [1.6, 2, 0.95]
    }[k];
    const n = Math.floor(State.ac.sampleRate * P[0]);
    const b = State.ac.createBuffer(2, n, State.ac.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
        const d = b.getChannelData(ch);
        let lp = 0;
        for (let i = 0; i < n; i++) {
            lp += (Math.random() * 2 - 1 - lp) * (0.15 + 0.77 * P[2]);
            d[i] = lp * Math.pow(1 - i / n, P[1] * 2);
        }
    }
    return IRS[k] = b;
}

/** Curva de distorsión */
const dsc = a => {
    const n = 256;
    const c = new Float32Array(n);
    for (let i = 0; i < n; i++) {
        const x = i * 2 / (n - 1) - 1;
        c[i] = (1 + a) * x / (1 + a * Math.abs(x));
    }
    return c;
};

/** Curva crusher (bitcrusher) */
const crush = n => {
    const m = 512;
    const c = new Float32Array(m);
    for (let i = 0; i < m; i++) {
        const x = i * 2 / (m - 1) - 1;
        c[i] = Math.round(x * n) / n;
    }
    return c;
};

/** Aplica efectos de audio a un clip */
function applyAu(c) {
    const e = c.el;
    const N = e && e._ch;
    if (!N) return;

    const L = (c.fxl || []).filter(q => !q.off && State.EFF[q.k] && State.EFF[q.k].au && c.type === 'audio');
    const sg = JSON.stringify(L);
    if (e._asg === sg) return;
    e._asg = sg;

    const T0 = State.ac.currentTime;
    const acc = new Array(10).fill(0);
    const add = (arr, m) => arr.forEach((v, i) => acc[i] += v * m);

    N.hp.frequency.value = 10;
    N.lp.frequency.value = 20000;
    N.ds.curve = null;
    N.cp.threshold.value = 0;
    N.cp.ratio.value = 1;
    N.cp.knee.value = 30;
    N.cp.attack.value = 0.003;
    N.cp.release.value = 0.25;
    N.lg.gain.value = 0;
    N.pn.pan.value = 0;
    N.wet.gain.value = 0;
    N.ng.gain.value = 0;
    N.rm.gain.value = 1;
    N.rd.gain.value = 0;
    N.ro.frequency.value = 5;
    N.dl.delayTime.value = 0.001;
    N.dlw.gain.value = 0;
    N.dlf.gain.value = 0;
    N.lm.gain.value = 0;
    N.lo.frequency.value = 0.3;
    N.out.gain.value = 1;

    N._nr = null;

    const HP = f => N.hp.frequency.value = Math.max(N.hp.frequency.value, f);
    const LP = f => N.lp.frequency.value = Math.min(N.lp.frequency.value, f);

    for (const q of L) {
        const a = q.a / 100;
        const k = q.k;

        if (k === 'eq10') (q.g || []).forEach((v, i) => acc[i] += (v || 0) * a / 0.7);
        else if (k === 'dnrt') { N._nr = a; HP(70); }
        else if (k === 'abass') add([9, 8, 5, 2, 0, 0, 0, 0, 0, 0], a / 0.7);
        else if (k === 'atreb') add([0, 0, 0, 0, 0, 0, 2, 5, 8, 9], a / 0.7);
        else if (k === 'voice') { add([-12, -9, -5, -2, 0, 2, 4, 3, 0, -3], a / 0.7); HP(80); }
        else if (k === 'hum') { HP(90); LP(14000); add([-15, -15, -6, 0, 0, 0, 0, 0, 0, 0], a / 0.7); }
        else if (k === 'lowp') LP(300 + (1 - a) * 3500);
        else if (k === 'highp') HP(150 + a * 1800);
        else if (k === 'aphone') { HP(400 + 200 * a); LP(3200 - 800 * a); N.ds.curve = dsc(8 + a * 25); N.ng.gain.value = 0.01 + 0.02 * a; }
        else if (k === 'acomp') { N.cp.threshold.value = -12 - a * 30; N.cp.ratio.value = 3 + a * 9; N.cp.knee.value = 20; }
        else if (k === 'alim') { N.cp.threshold.value = -2 - (1 - a) * 8; N.cp.ratio.value = 20; N.cp.knee.value = 0; N.cp.attack.value = 0.001; N.cp.release.value = 0.08; }
        else if (k === 'gain') N.out.gain.value = Math.pow(10, (a - 0.5) * 2 * 18 / 20);
        else if (k === 'apan') N.lg.gain.value = Math.min(1, a);
        else if (k === 'trem') { N.rm.gain.value = 1 - a * 0.5; N.rd.gain.value = a * 0.5; N.ro.frequency.value = 6; }
        else if (k === 'robot') { N.rm.gain.value = 0; N.rd.gain.value = 1; N.ro.frequency.value = 30 + a * 100; }
        else if (k === 'echo') { N.dl.delayTime.value = 0.35; N.dlw.gain.value = 0.7; N.dlf.gain.value = 0.2 + 0.5 * a; }
        else if (k === 'flang') { N.dl.delayTime.value = 0.004; N.lm.gain.value = 0.003; N.lo.frequency.value = 0.25; N.dlw.gain.value = 0.9 * a; N.dlf.gain.value = 0.5 * a; }
        else if (k === 'chorus') { N.dl.delayTime.value = 0.022; N.lm.gain.value = 0.006; N.lo.frequency.value = 0.8; N.dlw.gain.value = 0.7 * a; }
        else if (k === 'dist') { N.ds.curve = dsc(10 + a * 190); N.out.gain.value = 0.7; }
        else if (k === 'crush') { N.ds.curve = crush(Math.round(4 + (1 - a) * 28)); LP(7000); }
        else if (k === 'walkie') { HP(300 + 300 * a); LP(3400 - 1200 * a); N.ds.curve = dsc(20 + a * 60); N.ng.gain.value = 0.02 + 0.08 * a; }
        else if (k === 'mega') { HP(450); LP(3800); N.ds.curve = dsc(30 + a * 120); N.ng.gain.value = 0.01; }
        else if (k.startsWith('rev')) { N.cv.buffer = irBuf(k); N.wet.gain.value = 0.9 * a; }
    }

    N.eq.forEach((b, i) => b.gain.setTargetAtTime(Math.max(-24, Math.min(24, acc[i])), T0, 0.02));
    nrApply(N, e);
}

/** Aplica reducción de ruido en tiempo real */
function nrApply(N, e) {
    const on = N._nr != null && N._nr !== false && !N.nrDead;
    if (on) {
        nrLoad().then(() => {
            if (N._nr == null) return;
            if (!N.nrNode) N.nrNode = new AudioWorkletNode(State.ac, 'qc-nr', { numberOfInputs: 1, numberOfOutputs: 1, outputChannelCount: [2] });
            N.nrNode.parameters.get('amt').value = Math.min(1, N._nr);
            if (!N.nrOn) {
                try { N.nrIn.disconnect(N.nrOut); } catch (x) { }
                N.nrIn.connect(N.nrNode);
                N.nrNode.connect(N.nrOut);
                N.nrOn = true;
            }
        }).catch(() => { N.nrDead = true; });
    } else if (N.nrOn) {
        try { N.nrIn.disconnect(N.nrNode); N.nrNode.disconnect(N.nrOut); } catch (x) { }
        try { N.nrIn.connect(N.nrOut); } catch (x) { }
        N.nrOn = false;
    }
}

/** Carga AudioWorklet para reducción de ruido */
let NRP = null;
function nrLoad() {
    if (NRP) return NRP;
    actx();
    if (!State.ac.audioWorklet) {
        NRP = Promise.reject(new Error('AudioWorklet no disponible'));
        NRP.catch(() => { });
        return NRP;
    }
    NRP = State.ac.audioWorklet.addModule(URL.createObjectURL(new Blob([NR_CODE], { type: 'text/javascript' }))).then(() => true);
    NRP.catch(() => { });
    return NRP;
}

/** Código del AudioWorklet para reducción de ruido */
const NR_CODE = `
class QCNR extends AudioWorkletProcessor {
  static get parameterDescriptors() { return [{ name: 'amt', defaultValue: 0.6, minValue: 0, maxValue: 1, automationRate: 'k-rate' }]; }
  constructor() {
    super();
    const N = 512, H = 256;
    this.N = N; this.H = H;
    this.win = new Float32Array(N);
    for (let i = 0; i < N; i++) this.win[i] = Math.sin(Math.PI * (i + 0.5) / N);
    this.cos = new Float64Array(N / 2); this.sin = new Float64Array(N / 2);
    for (let i = 0; i < N / 2; i++) { this.cos[i] = Math.cos(2 * Math.PI * i / N); this.sin[i] = Math.sin(2 * Math.PI * i / N); }
    this.rev = new Uint32Array(N);
    for (let i = 0; i < N; i++) { let r = 0, x = i; for (let b = 0; b < 9; b++) { r = (r << 1) | (x & 1); x >>= 1 } this.rev[i] = r; }
    this.ch = []; this.re = new Float64Array(N); this.im = new Float64Array(N);
  }
  mk() { const N = this.N, K = N / 2 + 1; return { x: new Float32Array(N), y: new Float32Array(N), o: new Float32Array(this.H), cnt: 0, nz: new Float64Array(K), sm: new Float64Array(K), g: new Float64Array(K).fill(1), n: 0 }; }
  fft(inv) { const N = this.N, re = this.re, im = this.im; for (let i = 0; i < N; i++) { const j = this.rev[i]; if (j > i) { let q = re[i]; re[i] = re[j]; re[j] = q; q = im[i]; im[i] = im[j]; im[j] = q } } for (let len = 2; len <= N; len <<= 1) { const half = len >> 1, step = N / len; for (let i = 0; i < N; i += len) { for (let j = 0, k = 0; j < half; j++, k += step) { const wr = this.cos[k], wi = inv ? this.sin[k] : -this.sin[k], a = i + j, b = a + half, xr = re[b] * wr - im[b] * wi, xi = re[b] * wi + im[b] * wr; re[b] = re[a] - xr; im[b] = im[a] - xi; re[a] += xr; im[a] += xi } } } if (inv) for (let i = 0; i < N; i++) { re[i] /= N; im[i] /= N } }
  frame(s, amt) { const N = this.N, H = this.H, K = N / 2 + 1, re = this.re, im = this.im; for (let i = 0; i < N; i++) { re[i] = s.x[i] * this.win[i]; im[i] = 0 } this.fft(false); const alpha = 1 + 2.5 * amt, floor = Math.pow(10, -(8 + 27 * amt) / 20); for (let k = 0; k < K; k++) { const m = Math.hypot(re[k], im[k]); s.sm[k] = s.n < 3 ? m : 0.6 * s.sm[k] + 0.4 * m; if (s.n < 10 || s.sm[k] < s.nz[k]) s.nz[k] = s.n < 10 ? (s.nz[k] * s.n + s.sm[k]) / (s.n + 1) : 0.8 * s.nz[k] + 0.2 * s.sm[k]; else s.nz[k] *= 1.0006; let G = 1 - alpha * s.nz[k] / (m + 1e-12); if (G < floor) G = floor; s.g[k] = 0.6 * s.g[k] + 0.4 * G; re[k] *= s.g[k]; im[k] *= s.g[k]; if (k > 0 && k < N / 2) { re[N - k] *= s.g[k]; im[N - k] *= s.g[k]; } } s.n++; this.fft(true); for (let i = 0; i < N; i++) s.y[i] += re[i] * this.win[i]; for (let i = 0; i < H; i++) s.o[i] = s.y[i]; s.y.copyWithin(0, H); s.y.fill(0, N - H); s.x.copyWithin(0, H); }
  process(inp, out, pars) { const amt = pars.amt[0], H = this.H, N = this.N, I = inp[0], O = out[0]; if (!O) return true; for (let c = 0; c < O.length; c++) { const i = I && I.length ? (I[c] || I[0]) : null; if (!this.ch[c]) this.ch[c] = this.mk(); const s = this.ch[c], o = O[c]; for (let n = 0; n < o.length; n++) { const v = i ? i[n] : 0; s.x[N - H + s.cnt] = v; o[n] = s.o[s.cnt]; s.cnt++; if (s.cnt == H) { this.frame(s, amt); s.cnt = 0 } } } return true; }
}
registerProcessor('qc-nr', QCNR);
`;

/** Conecta elemento media a cadena de audio */
function wire(c) {
    const e = c.el;
    if (!e || !(c.type === 'video' || c.type === 'audio')) return null;
    if (!e._gn) {
        actx();
        const s = State.ac.createMediaElementSource(e);
        const g = State.ac.createGain();
        g.gain.value = 0;
        e._gv = 0;
        s.connect(g);
        e._ch = mkChain(g);
        e._gn = g;
        e._src = s;
    }
    return e._gn;
}

/** Establece ganancia con rampa suave */
function setG(c, v) {
    const e = c.el;
    const g = e && e._gn;
    if (!g) return;
    if (Math.abs((e._gv == null ? -1 : e._gv) - v) < 1e-4) return;
    e._gv = v;
    g.gain.setTargetAtTime(v, State.ac.currentTime, 0.02);
}

/** Calcula ganancia final para un clip */
function gainFor(c) {
    if (State.TS[c.track].mute || c.mute || c.vm || hasFx(c, 'freeze')) return 0;
    let v = c.vol / 100;
    const u = State.t - c.start;
    const fi = c.fi || 0, fo = c.fo || 0;
    if (fi > 0 && u < fi) v *= Math.sin(Math.max(0, u / fi) * Math.PI / 2);
    if (fo > 0 && c.dur - u < fo) v *= Math.sin(Math.max(0, (c.dur - u) / fo) * Math.PI / 2);
    return v;
}

/** Detiene elemento suavemente */
function stopEl(c) {
    const e = c.el;
    if (e.paused) return;
    if (!e._gn) { e.pause(); return }
    setG(c, 0);
    if (!e._pt) e._pt = setTimeout(() => { e._pt = 0; if ((e._gv || 0) <= 1e-4) e.pause(); }, 70);
}

/** Visualizador de audio (VU meter) */
let vuL = 0, vuB = null;
function vu() {
    if (!State.an) return;
    if (!vuB) vuB = new Uint8Array(State.an.fftSize);
    State.an.getByteTimeDomainData(vuB);
    let p = 0;
    for (const v of vuB) { const a = Math.abs(v - 128); if (a > p) p = a; }
    vuL = Math.max(Math.min(1, p / 128 * 1.15), vuL * 0.88);
    const vui = Utils.$('#vui');
    if (vui) vui.style.width = vuL * 100 + '%';
}

/** Crea elemento media (video/audio) */
function mkEl(a) {
    const e = document.createElement(a.type === 'video' ? 'video' : 'audio');
    e.src = a.url;
    e.preload = 'auto';
    e.playsInline = true;
    ['seeked', 'loadeddata', 'canplay'].forEach(n => e.addEventListener(n, mark));
    return e;
}

// ============================================
// EXPORTAR FUNCIONES GLOBALES
// ============================================

// Audio
window.actx = actx;
window.setMon = setMon;
window.mkChain = mkChain;
window.noiseBuf = noiseBuf;
window.irBuf = irBuf;
window.dsc = dsc;
window.crush = crush;
window.applyAu = applyAu;
window.nrApply = nrApply;
window.nrLoad = nrLoad;
window.wire = wire;
window.setG = setG;
window.gainFor = gainFor;
window.stopEl = stopEl;
window.vu = vu;
window.mkEl = mkEl;
window.MON = MON;

// Clip utils
window.uOf = uOf;
window.kv = kv;
window.putKf = putKf;
window.hasKf = hasKf;
window.setP = setP;
window.splitKf = splitKf;
window.fmt = fmt;
window.total = total;
window.isMed = isMed;
window.isVis = isVis;
window.DRAWO = DRAWO;
window.ORD = ORD;
window.mark = mark;
window.snap = snap;
window.restore = restore;
window.undo = undo;
window.redo = redo;
window.linked = linked;
window.pickTrack = pickTrack;
window.addTrack = addTrack;

// Toast
window.toast = toast;

export {
    // Audio
    actx, setMon, mkChain, noiseBuf, irBuf, dsc, crush,
    applyAu, nrApply, nrLoad, wire, setG, gainFor, stopEl, vu, mkEl, MON,
    // Clip utils
    uOf, kv, putKf, hasKf, setP, splitKf, fmt, total, isMed, isVis,
    DRAWO, ORD, mark, snap, restore, undo, redo, linked, pickTrack, addTrack,
    // Toast
    toast
};