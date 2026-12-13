/**
 * QuickClip - Gestión de estado central
 * @module state
 * @version 26
 */

/**
 * @typedef {Object} Clip
 * @property {number} id - Identificador único
 * @property {string} type - Tipo: 'video'|'image'|'audio'|'text'|'sub'|'gif'
 * @property {number} track - Índice de pista
 * @property {number} start - Inicio en segundos
 * @property {number} dur - Duración en segundos
 * @property {number} in - Punto de entrada en el medio original
 * @property {number} speed - Velocidad de reproducción
 * @property {number} b - Brillo %
 * @property {number} c - Contraste %
 * @property {number} s - Saturación %
 * @property {number} o - Opacidad %
 * @property {number} vol - Volumen %
 * @property {boolean} mute - Silenciado
 * @property {number} fi - Fundido entrada (s)
 * @property {number} fo - Fundido salida (s)
 * @property {number} scale - Escala %
 * @property {number} x - Posición X
 * @property {number} y - Posición Y
 * @property {number} rot - Rotación °
 * @property {number} sx2 - Ancho libre %
 * @property {number} sy2 - Alto libre %
 * @property {Object} kf - Fotogramas clave
 * @property {Array} fxl - Efectos aplicados
 * @property {string} fx - Filtro simple
 * @property {boolean} fxOff - Filtro desactivado
 * @property {string} fit - 'fit'|'fill'
 * @property {boolean} flip - Volteo horizontal
 * @property {string} tin - Transición entrada
 * @property {string} tout - Transición salida
 * @property {number} tdi - Duración transición entrada
 * @property {number} tdo - Duración transición salida
 * @property {string} font - Fuente
 * @property {number} size - Tamaño fuente
 * @property {string} color - Color texto
 * @property {string} stroke - Color borde
 * @property {number} sw - Grosor borde
 * @property {string} bg - Color caja
 * @property {number} bgo - Opacidad caja %
 * @property {string} pos - Posición vertical
 * @property {string} text - Texto
 * @property {string} tstyle - Estilo texto animado
 * @property {string} ain - Animación entrada
 * @property {string} aloop - Animación continua
 * @property {string} aout - Animación salida
 * @property {number} adur - Duración animación
 * @property {Object} a - Referencia al asset
 * @property {HTMLVideoElement|HTMLAudioElement|HTMLImageElement} el - Elemento media
 * @property {boolean} vm - Vídeo silenciado (audio separado)
 * @property {number} lk - ID de vínculo audio-vídeo
 * @property {Object} rev - Datos de inversión
 * @property {Object} orig - Original para restaurar (reducción ruido)
 * @property {string} shk - Tipo de forma
 * @property {number} shw - Ancho forma
 * @property {number} shh - Alto forma
 * @property {string} shf - Relleno forma
 * @property {number} shfa - Opacidad relleno
 * @property {boolean} shg - Degradado
 * @property {string} shf2 - Segundo color degradado
 * @property {string} shs - Color borde forma
 * @property {number} shsw - Grosor borde forma
 * @property {number} shr - Esquinas redondeadas
 * @property {number} shn - Lados/puntas
 * @property {number} shi - Radio interior/grueso
 * @property {boolean} shcl - Cerrada
 * @property {boolean} shsm - Suave
 * @property {Array} shpts - Puntos forma libre
 * @property {Object} fol - Seguimiento de objeto
 * @property {Array} trks - Seguimientos de movimiento
 */

/**
 * @typedef {Object} Asset
 * @property {number} id
 * @property {File} file
 * @property {string} name
 * @property {string} type - 'video'|'image'|'audio'
 * @property {string} url - ObjectURL
 * @property {number} dur - Duración
 * @property {HTMLVideoElement|HTMLAudioElement|HTMLImageElement} el
 * @property {Object} gif - Datos GIF animado
 * @property {string} th - Thumbnail dataURL
 * @property {boolean} missing
 * @property {string} credit - Créditos licencia
 * @property {string} src - URL origen
 */

/**
 * @typedef {Object} Marker
 * @property {number} id
 * @property {number} t - Tiempo
 * @property {string} l - Etiqueta
 * @property {string} col - Color
 */

/** @type {Asset[]} */
export let assets = [];

/** @type {Clip[]} */
export let clips = [];

/** @type {Marker[]} */
export let markers = [];

/** @type {Clip|null} */
export let sel = null;

/** @type {number} */
export let t = 0;

/** @type {boolean} */
export let playing = false;

/** @type {number} */
export let last = 0;

/** @type {number} */
export let pps = 60;

/** @type {number} */
export let uid = 1;

/** @type {number} */
export let mkid = 1;

/** @type {[number, number]} */
export let R = [1280, 720];

/** @type {MediaRecorder|null} */
export let rec = null;

/** @type {Object|null} */
export let drag = null;

/** @type {Object|null} */
export let mdrag = null;

/** @type {string} */
export let tab = 'm';

/** @type {boolean} */
export let scrub = false;

/** @type {number} */
export let CW = 1280;

/** @type {number} */
export let CH = 720;

/** @type {number} */
export let K = 1;

/** @type {boolean} */
export let busy = false;

/** @type {boolean} */
export let dirty = true;

/** @type {boolean} */
export let MAG = true;

/** @type {boolean} */
export let curAlt = false;

/** @type {boolean} */
export let pendTL = false;

/** @type {AudioContext|null} */
export let ac = null;

/** @type {AudioNode|null} */
export let master = null;

/** @type {DynamicsCompressorNode|null} */
export let comp = null;

/** @type {GainNode|null} */
export let mon = null;

/** @type {AnalyserNode|null} */
export let an = null;

/** @type {MediaStreamAudioDestinationNode|null} */
export let dest = null;

/** @type {GainNode|null} */
export let gin = null;

/** @type {GainNode|null} */
export let gout = null;

/** @type {AudioNode|null} */
export let GCH = null;

/** @type {Object} */
export const MON = { vol: 1, mute: false };

/** @type {number} */
export let vuL = 0;

/** @type {Uint8Array|null} */
export let vuB = null;

/** @type {Object} */
export const LAY = { lib: 290, ins: 290, tl: 300, lo: false, ro: false, pv: false, tc: false };

/** @type {number} */
export const TLMIN = 52;

/** @type {string[]} */
export const TR = ['Video 2', 'Video 1', 'Subtítulos', 'Audio', 'Texto', 'Formas'];

/** @type {string[]} */
export const COL = ['#0984e3', '#6c5ce7', '#e17055', '#00b894', '#e84393', '#fdcb6e'];

/** @type {Array<{lock:boolean,mute:boolean,hide:boolean}>} */
export const TS = TR.map(() => ({ lock: false, mute: false, hide: false }));

/** @type {string[]} */
export const TT = ['v', 'v', 's', 'a', 't', 'g'];

/** @type {number[]} */
export const ZO = [2, 1, 30, 1, 20, 10];

/** @type {boolean} */
export let PDIRTY = false;

/** @type {Object[]} */
export let HIST = [];

/** @type {Object[]} */
export let REDO = [];

/** @type {number} */
export let hT = 0;

/** @type {Object} */
export const ASP = { '16:9': [1280, 720], '9:16': [720, 1280], '1:1': [720, 720], '21:9': [1680, 720] };

/** @type {Object} */
export const EXP = {
    '16:9': { 720: [1280, 720], 1080: [1920, 1080], 2160: [3840, 2160] },
    '9:16': { 720: [720, 1280], 1080: [1080, 1920], 2160: [2160, 3840] },
    '1:1': { 720: [720, 720], 1080: [1080, 1080], 2160: [2160, 2160] },
    '21:9': { 720: [1680, 720], 1080: [2560, 1080], 2160: [5120, 2160] }
};

/** @type {Object} */
export const TCOL = { v: '#0984e3', a: '#00b894', t: '#e84393', g: '#c99700', s: '#e17055' };

/** @type {Object} */
export const CLCOL = { video: '#0984e3', image: '#00a8c6', gif: '#8e7cf0', audio: '#00b894', text: '#e84393', shape: '#c99700', sub: '#e17055' };

/** @type {Object} */
export const TRN = [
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

/** @type {Object} */
export const TRNN = Object.fromEntries(TRN);

/** @type {Object} */
export const TRG = {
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

/** @type {Object} */
export const FXO = [
    ['none', 'Ninguno'], ['vhs', 'VHS Retro'], ['synth', 'Powerwave / Synthwave'],
    ['crt', 'CRT (fósforo verde)'], ['crta', 'CRT (fósforo ámbar)'], ['glitch', 'Glitch Art']
];

/** @type {Array<[string, string]>} */
export const FO = [];

/** @type {Array<[string, string]>} */
export const PO = [['bottom', 'Abajo'], ['center', 'Centro'], ['top', 'Arriba']];

/** @type {Array<[string, string]>} */
export const TSTY = [
    ['normal', 'Normal'], ['neon', 'Neón realista'], ['glitch', 'Glitch por caracteres'],
    ['callout', 'Llamada con flecha (sigue el movimiento)'], ['counter', 'Contador (escribe 0>100)'],
    ['timer', 'Cronómetro'], ['countdown', 'Cuenta atrás'], ['credits', 'Créditos (scroll vertical)']
];

/** @type {Object} */
export const FD = [
    { k: 'b', l: 'Exposición / brillo %', t: 'r', min: 0, max: 200, step: 1, p: 'c' },
    { k: 'c', l: 'Contraste %', t: 'r', min: 0, max: 200, step: 1, p: 'c' },
    { k: 's', l: 'Saturación %', t: 'r', min: 0, max: 200, step: 1, p: 'c' },
    { k: 'o', l: 'Opacidad %', t: 'r', min: 0, max: 100, step: 1, p: 'c' },
    { k: 'fx', l: 'Filtro', t: 's', o: FXO, p: 'c' },
    { k: 'vol', l: 'Volumen del clip %', t: 'r', min: 0, max: 200, step: 1, p: 'a' },
    { k: 'mute', l: 'Silenciar clip', t: 'k', p: 'a' },
    { k: 'fi', l: 'Fundido de entrada (s)', t: 'r', min: 0, max: 10, step: .1, p: 'a' },
    { k: 'fo', l: 'Fundido de salida (s)', t: 'r', min: 0, max: 10, step: .1, p: 'a' },
    { k: 'speed', l: 'Velocidad ×', t: 'r', min: .1, max: 4, step: .1, p: 'v' },
    { k: 'text', l: 'Texto', t: 'x', p: 't' },
    { k: 'st', l: 'Inicio (s)', t: 'n', p: 't' },
    { k: 'en', l: 'Fin (s)', t: 'n', p: 't' },
    { k: 'font', l: 'Fuente', t: 's', o: FO, p: 't' },
    { k: 'size', l: 'Tamaño', t: 'r', min: 10, max: 200, step: 1, p: 't' },
    { k: 'color', l: 'Color de texto', t: 'c', p: 't' },
    { k: 'stroke', l: 'Color del borde', t: 'c', p: 't' },
    { k: 'sw', l: 'Grosor del borde', t: 'r', min: 0, max: 12, step: .5, p: 't' },
    { k: 'bg', l: 'Color de caja', t: 'c', p: 't' },
    { k: 'bgo', l: 'Opacidad de caja %', t: 'r', min: 0, max: 100, step: 1, p: 't' },
    { k: 'pos', l: 'Posición vertical', t: 's', o: PO, p: 't' },
    { k: 'tstyle', l: 'Estilo de texto animado', t: 's', o: TSTY, p: 't' },
    { k: 'bgm', l: 'Fondo del texto', t: 's', o: [['none', 'Sin fondo'], ['line', 'Caja por línea'], ['word', 'Caja por palabra']], d: 'line', p: 't' },
    { k: 'ain', l: 'Animación de entrada', t: 's', o: [], p: 't' },
    { k: 'aloop', l: 'Animación continua', t: 's', o: [], p: 't' },
    { k: 'aout', l: 'Animación de salida', t: 's', o: [], p: 't' },
    { k: 'adur', l: 'Duración de la animación (s)', t: 'r', min: .15, max: 3, step: .05, d: .7, p: 't' }
];

/** @type {Object} */
export const TN = { h: 'Forma', m: 'Transformar / Animar', c: 'Color / Filtros', a: 'Audio', v: 'Velocidad', t: 'Texto', f: 'Efectos', x: 'Transiciones', k: 'Seguir / Trayectoria' };

/** @type {Object} */
export const DEF = { b: 100, c: 100, s: 100, o: 100, vol: 100, speed: 1, size: 48, sw: 3, bgo: 50, fi: 0, fo: 0 };

/** @type {Object} */
export const SHK = [
    ['rect', 'Rectángulo'], ['ellipse', 'Círculo / elipse'], ['triangle', 'Triángulo'],
    ['rtri', 'Triángulo rectángulo'], ['diamond', 'Rombo'], ['poly', 'Polígono'],
    ['star', 'Estrella'], ['cross', 'Cruz'], ['arrow', 'Flecha'], ['heart', 'Corazón'],
    ['bubble', 'Bocadillo'], ['ring', 'Anillo'], ['line', 'Línea']
];

/** @type {Array<[string, string]>} */
export const SHK2 = [
    ['trapezoid', 'Trapecio'], ['parallel', 'Paralelogramo'], ['pentagon', 'Pentágono'],
    ['hexagon', 'Hexágono'], ['octagon', 'Octógono'], ['semicircle', 'Semicírculo'],
    ['chevron', 'Chevrón'], ['ribbon', 'Cinta'], ['arrowl', 'Flecha izquierda'],
    ['arrowu', 'Flecha arriba'], ['arrowd', 'Flecha abajo'], ['dblarrow', 'Flecha doble'],
    ['lightning', 'Rayo'], ['drop', 'Gota'], ['cloud', 'Nube'], ['moon', 'Luna'],
    ['flower', 'Flor'], ['gear', 'Engranaje'], ['burst', 'Explosión'], ['shield', 'Escudo'],
    ['check', 'Marca ✓'], ['xmark', 'Marca ✗'], ['frame', 'Marco']
];

/** @type {Object} */
export const SHNAME = {};

/** @type {Set<string>} */
export const SHWIDE = new Set(['trapezoid', 'parallel', 'ribbon', 'arrowl', 'arrowu', 'arrowd', 'dblarrow', 'chevron']);

/** @type {Set<string>} */
export const SHGEN = new Set(SHK2.map(x => x[0]).filter(x => x !== 'frame'));

/** @type {string[]} */
export const SHCOL = ['#6c5ce7', '#00b894', '#e17055', '#0984e3', '#fdcb6e', '#e84393'];

/** @type {number} */
export let SHI = 0;

/** @type {boolean} */
export let SHED = false;

/** @type {Object|null} */
export let SDRAW = null;

/** @type {Object|null} */
export let NDRAG = null;

/** @type {Object|null} */
export let WMV = null;

/** @type {Object|null} */
export let PREC = null;

/** @type {boolean} */
export let PARM = false;

/** @type {Object} */
export const GL = { fxl: [], afx: [] };

/** @type {boolean} */
export let FXG = false;

/** @type {number} */
export let PZ = 1;

/** @type {number} */
export let PX = 0;

/** @type {number} */
export let PY = 0;

/** @type {boolean} */
export let PANM = false;

/** @type {Object|null} */
export let SIL = null;

/** @type {HTMLElement|null} */
export let SILP = null;

/** @type {Object|null} */
export let TRKBUSY = null;

/** @type {string|null} */
export let TACT = null;

/** @type {Object|null} */
export let TSEL = null;

/** @type {number} */
export let TFPS = 30;

/** @type {Object} */
export const TPG = { v: 0, m: '' };

/** @type {number} */
export let SEGQ = 2;

/** @type {number} */
export const SEGM = [0, 4, 2.5, 1.2];

/** @type {number} */
export let SEGST = 0;

/** @type {string} */
export let SEGERR = '';

/** @type {HTMLCanvasElement} */
export const SGC = document.createElement('canvas');

/** @type {CanvasRenderingContext2D} */
export const sgx = SGC.getContext('2d', { willReadFrequently: true });

/** @type {HTMLCanvasElement} */
export const RGC = document.createElement('canvas');

/** @type {CanvasRenderingContext2D} */
export const rgx = RGC.getContext('2d');

/** @type {HTMLCanvasElement} */
export const LYC = document.createElement('canvas');

/** @type {CanvasRenderingContext2D} */
export const lyx = LYC.getContext('2d');

/** @type {HTMLCanvasElement} */
export const RNC = document.createElement('canvas');

/** @type {CanvasRenderingContext2D} */
export const rnx = RNC.getContext('2d');

/** @type {HTMLCanvasElement} */
export const SPX = document.createElement('canvas');

/** @type {CanvasRenderingContext2D} */
export const spx = SPX.getContext('2d', { willReadFrequently: true });

/** @type {Object} */
export const ST = {};

/** @type {WeakMap<Object, Object>} */
export const KSC = new WeakMap();

/** @type {HTMLCanvasElement} */
export const ZLC = document.createElement('canvas');

/** @type {CanvasRenderingContext2D} */
export const zlx = ZLC.getContext('2d');

/** @type {HTMLCanvasElement} */
export const ZMC = document.createElement('canvas');

/** @type {CanvasRenderingContext2D} */
export const zmx = ZMC.getContext('2d');

/** @type {Object} */
export const CO = {};

/** @type {HTMLCanvasElement} */
export const SMC = document.createElement('canvas');

/** @type {CanvasRenderingContext2D} */
export const smg = SMC.getContext('2d', { willReadFrequently: true });

/** @type {HTMLCanvasElement} */
export const TXC = document.createElement('canvas');

/** @type {CanvasRenderingContext2D} */
export const tcx = TXC.getContext('2d');

/** @type {HTMLCanvasElement} */
export const FULLC = document.createElement('canvas');

/** @type {CanvasRenderingContext2D} */
export const fcx = FULLC.getContext('2d');

/** @type {HTMLCanvasElement} */
export const SMC2 = document.createElement('canvas');

/** @type {CanvasRenderingContext2D} */
export const smc2 = SMC2.getContext('2d', { willReadFrequently: true });

/** @type {HTMLCanvasElement} */
export const TMKC = document.createElement('canvas');

/** @type {CanvasRenderingContext2D} */
export const tmkx = TMKC.getContext('2d', { willReadFrequently: true });

/** @type {HTMLCanvasElement} */
export const mk = document.createElement('canvas');

/** @type {CanvasRenderingContext2D} */
export const tx = mk.getContext('2d');

/** @type {HTMLCanvasElement} */
export const F = document.createElement('canvas');

/** @type {CanvasRenderingContext2D} */
export const fc = F.getContext('2d');

/** @type {HTMLCanvasElement} */
export const C2 = document.createElement('canvas');

/** @type {CanvasRenderingContext2D} */
export const c2 = C2.getContext('2d');

/** @type {HTMLCanvasElement} */
export const N = document.createElement('canvas');

/** @type {CanvasRenderingContext2D} */
export const N.getContext('2d');

/** @type {CanvasPattern} */
export const NP = null;

/** @type {HTMLCanvasElement} */
export const S16 = document.createElement('canvas');

/** @type {CanvasRenderingContext2D} */
export const s16 = S16.getContext('2d', { willReadFrequently: true });

/** @type {HTMLCanvasElement} */
export const G48 = document.createElement('canvas');

/** @type {CanvasRenderingContext2D} */
export const g48 = G48.getContext('2d', { willReadFrequently: true });

/** @type {HTMLCanvasElement} */
export const S96 = document.createElement('canvas');

/** @type {CanvasRenderingContext2D} */
export const s96 = S96.getContext('2d', { willReadFrequently: true });

/** @type {HTMLCanvasElement} */
export const SMA = document.createElement('canvas');

/** @type {CanvasRenderingContext2D} */
export const sma = SMA.getContext('2d', { willReadFrequently: true });

/** @type {HTMLCanvasElement} */
export const VPC = document.createElement('canvas');

/** @type {CanvasRenderingContext2D} */
export const vpx = VPC.getContext('2d');

/** @type {Object} */
export const FFTC = {};

/** @type {Object} */
export const NZT = {};

/** @type {Array} */
export const ANT = [];

/** @type {boolean} */
export let ANALL = false;

/** @type {Object} */
export const HELP = {};

/** @type {Array} */
export const TOUR = [];

/** @type {Object} */
export const qdTour = { el: null, steps: null, i: 0 };

/** @type {Object|null} */
export let WHW = null;

/** @type {Object|null} */
export let TFLIB = null;

/** @type {Object} */
export const TFP = {};

/** @type {Object} */
export const OVAPI = 'https://api.openverse.org/v1';

/** @type {string|null} */
export let OVTOK = null;

/** @type {Object} */
export const OVCACHE = {};

/** @type {AudioWorkletNode|null} */
export let NRP = null;

/** @type {AudioWorkletNode|null} */
export let nrDead = false;

/** @type {Object} */
export const GEL = { _ch: null };

/** @type {Object} */
export const GCL = {};

/** @type {HTMLAudioElement|null} */
export let SFXP = null;

/** @type {HTMLButtonElement|null} */
export let SFXPB = null;

/** @type {string} */
export let TPK = '';

/** @type {Object|null} */
export let PDRAG = null;

/** @type {HTMLElement} */
export const shpov = document.createElement('div');

/** @type {SVGSVGElement} */
export const shpsv = document.createElementNS('http://www.w3.org/2000/svg', 'svg');

/** @type {SVGPolylineElement} */
export const shpl = document.createElementNS('http://www.w3.org/2000/svg', 'polyline');

/** @type {HTMLDivElement} */
export const shph = document.createElement('div');

/** @type {SVGSVGElement} */
export const shnsv = document.createElementNS('http://www.w3.org/2000/svg', 'svg');

/** @type {SVGPolylineElement} */
export const shnhit = document.createElementNS('http://www.w3.org/2000/svg', 'polyline');

/** @type {SVGGElement} */
export const shndt = document.createElementNS('http://www.w3.org/2000/svg', 'g');

/** @type {HTMLDivElement} */
export const wov = document.createElement('div');

/** @type {HTMLDivElement} */
export const whp = document.createElement('div');

/** @type {SVGSVGElement} */
export const trksvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');

/** @type {SVGPathElement} */
export const trkhit = document.createElementNS('http://www.w3.org/2000/svg', 'path');

/** @type {SVGPathElement} */
export const trkpth = document.createElementNS('http://www.w3.org/2000/svg', 'path');

/** @type {SVGGElement} */
export const trkdt = document.createElementNS('http://www.w3.org/2000/svg', 'g');

/** @type {HTMLDivElement} */
export const trkov = document.createElement('div');

/** @type {HTMLDivElement} */
export const trkrc = document.createElement('div');

/** @type {HTMLDivElement} */
export const trkhp = document.createElement('div');

/** @type {HTMLDivElement} */
export const trkbx = document.createElement('div');

/** @type {HTMLDivElement} */
export const frm = document.createElement('div');

/** @type {HTMLDivElement} */
export const rngEl = document.createElement('div');

/** @type {Object|null} */
export let RNG = null;

/** @type {Object|null} */
export let RD = null;

/** @type {Object|null} */
export let CLB = null;

/** @type {Object|null} */
export let TDRAG = null;

/** @type {HTMLDivElement} */
export const tdi = document.createElement('div');

/** @type {HTMLDivElement} */
export const silBands = document.createElement('div');

/** @type {number} */
export let lastD = 0;

/** @type {number} */
export let lastI = 0;

/** @type {number} */
export let pre = null;

/** @type {boolean} */
export let wasRec = false;

/** @type {number} */
export let layout = { h: 0 };

/** @type {Set<string>} */
export const FONTL = new Set();

/** @type {Set<string>} */
export const GSET = new Set();

/** @type {Array<string>} */
export const GFONTS = [
    'Roboto', 'Open Sans', 'Montserrat', 'Lato', 'Poppins', 'Oswald', 'Raleway', 'Bebas Neue',
    'Anton', 'Pacifico', 'Lobster', 'Dancing Script', 'Permanent Marker', 'Bangers',
    'Press Start 2P', 'Orbitron', 'Playfair Display', 'Merriweather', 'Abril Fatface',
    'Righteous', 'Caveat', 'Shadows Into Light', 'Satisfy', 'Indie Flower', 'Cinzel',
    'Josefin Sans', 'Nunito', 'Quicksand', 'Rubik', 'Teko', 'Archivo Black', 'Special Elite',
    'VT323', 'Creepster', 'Amatic SC', 'Luckiest Guy', 'Titan One', 'Monoton', 'Russo One',
    'Chewy', 'Gloria Hallelujah', 'Fredoka', 'Bungee', 'Cookie', 'Great Vibes', 'Sacramento',
    'Comfortaa', 'Lilita One', 'Alfa Slab One', 'Black Ops One', 'Fjalla One', 'Patua One'
];

/** @type {HTMLLinkElement|null} */
export let FPI = null;

/** @type {Object} */
export const SUBST = { font: 'sans-serif', size: 48, color: '#ffffff', stroke: '#000000', sw: 3, bgm: 'none', bg: '#000000', bgo: 70, pos: 'bottom', x: 0, y: 0 };

/** @type {boolean} */
export let SUBGRP = false;

/** @type {boolean} */
export let SUBGRP_ = false;

/** @type {string} */
export const TAGRE = /<(\/?)(i|u|c|s|h|m)(?:=([^>]*))?>/g;

/** @type {number} */
export let CU = 0;

/** @type {Object|null} */
export let CURC = null;

/** @type {Object} */
export const CCOL = { L: '#ddd', R: '#ff6b6b', G: '#5ee27a', B: '#6aa8ff' };

/** @type {Array<[number, number]>} */
export const DCP = [[0, 0], [.25, .2], [.75, .8], [1, 1]];

/** @type {Object} */
export const EFF = {};

/** @type {number} */
export let CU0 = 0;

/** @type {Object} */
export const HV = {};

/** @type {Object} */
export const FXC = {};

/** @type {Object} */
export const IRS = {};

/** @type {AudioBuffer|null} */
export let NZB = null;

/** @type {string} */
export const WHISPER_JS = `import {pipeline,env} from 'https://cdn.jsdelivr.net/npm/@xenova/transformers@2.17.2';env.allowLocalModels=false;try{env.backends.onnx.wasm.numThreads=self.crossOriginIsolated?Math.min(4,self.navigator.hardwareConcurrency||2):1}catch(e){}self.postMessage({t:'ready'});let asr=null,cur=null;const files={};self.onmessage=async e=>{const m=e.data;if(m.cmd!='run')return;try{if(!asr||cur!=m.model){asr=await pipeline('automatic-speech-recognition',m.model,{progress_callback:p=>{if(p&&p.file&&p.total){files[p.file]={l:p.loaded||0,t:p.total};let L=0,T=0;for(const k in files){L+=files[k].l;T+=files[k].t}self.postMessage({t:'dl',l:L,tt:T})}}});cur=m.model}self.postMessage({t:'run'});const opt={task:'transcribe',chunk_length_s:30,stride_length_s:5,chunk_callback:()=>self.postMessage({t:'chunk'})};if(m.lang&&m.lang!='auto')opt.language=m.lang;let out,mode='words';try{out=await asr(m.audio,{...opt,return_timestamps:'word'})}catch(err){mode='segs';out=await asr(m.audio,{...opt,return_timestamps:true})}self.postMessage({t:'done',out,mode})}catch(err){self.postMessage({t:'err',msg:String(err&&err.message||err)})}};`;

export function setPlaying(value) { playing = value; }
export function setDirty(value) { dirty = value; }
export function setSel(value) { sel = value; }
export function setTime(value) { t = value; }
export function setUid(value) { uid = value; }
export function setMkid(value) { mkid = value; }
export function setRec(value) { rec = value; }
export function setDrag(value) { drag = value; }
export function setMdrag(value) { mdrag = value; }
export function setScrub(value) { scrub = value; }
export function setBusy(value) { busy = value; }
export function setCurAlt(value) { curAlt = value; }
export function setPendTL(value) { pendTL = value; }
export function setAc(value) { ac = value; }
export function setMaster(value) { master = value; }
export function setComp(value) { comp = value; }
export function setMon(value) { mon = value; }
export function setAn(value) { an = value; }
export function setDest(value) { dest = value; }
export function setGin(value) { gin = value; }
export function setGout(value) { gout = value; }
export function setGCH(value) { GCH = value; }
export function setVuL(value) { vuL = value; }
export function setVuB(value) { vuB = value; }
export function setTDRAG(value) { TDRAG = value; }
export function setRNG(value) { RNG = value; }
export function setRD(value) { RD = value; }
export function setCLB(value) { CLB = value; }
export function setTACT(value) { TACT = value; }
export function setTSEL(value) { TSEL = value; }
export function setTRKBUSY(value) { TRKBUSY = value; }
export function setTPG(value) { Object.assign(TPG, value); }
export function setSEGQ(value) { SEGQ = value; }
export function setSEGST(value) { SEGST = value; }
export function setSEGERR(value) { SEGERR = value; }
export function setSIL(value) { SIL = value; }
export function setSILP(value) { SILP = value; }
export function setPREC(value) { PREC = value; }
export function setPARM(value) { PARM = value; }
export function setFXG(value) { FXG = value; }
export function setGL(value) { Object.assign(GL, value); }
export function setPZ(value) { PZ = value; }
export function setPX(value) { PX = value; }
export function setPY(value) { PY = value; }
export function setPANM(value) { PANM = value; }
export function setSHED(value) { SHED = value; }
export function setSDRAW(value) { SDRAW = value; }
export function setNDRAG(value) { NDRAG = value; }
export function setWMV(value) { WMV = value; }
export function setANALL(value) { ANALL = value; }
export function setTPK(value) { TPK = value; }
export function setPDRAG(value) { PDRAG = value; }
export function setFPI(value) { FPI = value; }
export function setSUBGRP(value) { SUBGRP = value; }
export function setSUBGRP_(value) { SUBGRP_ = value; }
export function setWHW(value) { WHW = value; }
export function setTFLIB(value) { TFLIB = value; }
export function setSFXP(value) { SFXP = value; }
export function setSFXPB(value) { SFXPB = value; }
export function setNRP(value) { NRP = value; }
export function setNZB(value) { NZB = value; }
export function setIRS(value) { Object.assign(IRS, value); }
export function setFFTC(value) { Object.assign(FFTC, value); }
export function setNZT(value) { Object.assign(NZT, value); }
export function setHV(value) { Object.assign(HV, value); }
export function setFXC(value) { Object.assign(FXC, value); }
export function setCO(value) { Object.assign(CO, value); }
export function setST(value) { Object.assign(ST, value); }
export function setKSC(value) { Object.assign(KSC, value); }
export function setNP(value) { NP = value; }
export function setS16(value) { S16 = value; }
export function setG48(value) { G48 = value; }
export function setS96(value) { S96 = value; }
export function setSMA(value) { SMA = value; }
export function setVPC(value) { VPC = value; }
export function setmk(value) { mk = value; }
export function setF(value) { F = value; }
export function setC2(value) { C2 = value; }
export function setN(value) { N = value; }
export function setTXC(value) { TXC = value; }
export function setFULLC(value) { FULLC = value; }
export function setSMC2(value) { SMC2 = value; }
export function setTMKC(value) { TMKC = value; }
export function setSGC(value) { SGC = value; }
export function setRGC(value) { RGC = value; }
export function setLYC(value) { LYC = value; }
export function setRNC(value) { RNC = value; }
export function setSPX(value) { SPX = value; }
export function setSMC(value) { SMC = value; }
export function setZLC(value) { ZLC = value; }
export function setZMC(value) { ZMC = value; }
export function settx(value) { tx = value; }
export function setfc(value) { fc = value; }
export function setc2(value) { c2 = value; }
export function settcx(value) { tcx = value; }
export function setfcx(value) { fcx = value; }
export function setsmc2(value) { smc2 = value; }
export function settmkx(value) { tmkx = value; }
export function setsmg(value) { smg = value; }
export function setsgx(value) { sgx = value; }
export function setrgx(value) { rgx = value; }
export function setlyx(value) { lyx = value; }
export function setrnx(value) { rnx = value; }
export function setspx(value) { spx = value; }
export function setcx(value) { cx = value; }
export function setK(value) { K = value; }
export function setCW(value) { CW = value; }
export function setCH(value) { CH = value; }
export function setR(value) { R = value; }
export function setPPS(value) { pps = value; }
export function setMAG(value) { MAG = value; }
export function setDirtyTrue() { dirty = true; }
export function setPlayingTrue() { playing = true; }
export function setPlayingFalse() { playing = false; }