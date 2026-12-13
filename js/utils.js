/**
 * QuickClip - Utilidades comunes
 * @module utils
 * @version 26
 */

/**
 * Escapa HTML para prevenir XSS
 * @param {string} s - Texto a escapar
 * @returns {string} Texto escapado
 */
export function esc(s) {
    return String(s).replace(/[&<>"]/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[m]));
}

/**
 * Formatea tiempo en mm:ss.d
 * @param {number} s - Segundos
 * @returns {string} Tiempo formateado
 */
export function fmt(s) {
    return Math.floor(s / 60) + ':' + (s % 60).toFixed(1).padStart(4, '0');
}

/**
 * Formatea tiempo para SRT (HH:MM:SS,mmm)
 * @param {number} s - Segundos
 * @param {boolean} srt - Formato SRT
 * @returns {string} Tiempo formateado
 */
export function fmtT(s, srt = false) {
    s = Math.max(0, s);
    const h = Math.floor(s / 3600);
    const m = Math.floor(s % 3600 / 60);
    const sec = Math.floor(s % 60);
    const ms = Math.round((s % 1) * 1000);
    return srt
        ? `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')},${String(ms).padStart(3, '0')}`
        : `${m}:${String(sec).padStart(2, '0')}`;
}

/**
 * Duración total del proyecto
 * @param {Clip[]} clips - Array de clips
 * @returns {number} Duración en segundos
 */
export function total(clips) {
    return clips.reduce((m, c) => Math.max(m, c.start + c.dur), 0);
}

/**
 * Genera ID único incremental
 * @returns {number} Nuevo ID
 */
export function nextUid() {
    return window.uid++;
}

/**
 * Genera ID único para marcadores
 * @returns {number} Nuevo ID
 */
export function nextMkid() {
    return window.mkid++;
}

/**
 * Clona un objeto simple (sin funciones)
 * @template T
 * @param {T} obj - Objeto a clonar
 * @returns {T} Clon
 */
export function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
}

/**
 * Mezcla dos objetos (shallow merge)
 * @template T
 * @param {T} target - Objeto destino
 * @param {Partial<T>} source - Objeto origen
 * @returns {T} Objeto mezclado
 */
export function assign(target, source) {
    return Object.assign(target, source);
}

/**
 * Busca elemento por selector
 * @param {string} s - Selector CSS
 * @returns {Element|null} Elemento encontrado
 */
export function $(s) {
    return document.querySelector(s);
}

/**
 * Busca todos los elementos por selector
 * @param {string} s - Selector CSS
 * @returns {Element[]} Array de elementos
 */
export function $$(s) {
    return [...document.querySelectorAll(s)];
}

/**
 * Genera número aleatorio determinista (xorshift)
 * @param {number} seed - Semilla
 * @returns {Function} Generador de números aleatorios
 */
export function rng(seed) {
    let s = seed | 0;
    return () => {
        s = s + 0x6D2B79F5 | 0;
        let x = Math.imul(s ^ s >>> 15, 1 | s);
        x = x + Math.imul(x ^ x >>> 7, 61 | x) ^ x;
        return ((x ^ x >>> 14) >>> 0) / 4294967296;
    };
}

/**
 * Convierte hex a RGB
 * @param {string} h - Color hex (#rrggbb)
 * @returns {[number, number, number]} Array [r, g, b]
 */
export function hx(h) {
    return [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
}

/**
 * Convierte RGB a HSV
 * @param {number} r - Rojo (0-255)
 * @param {number} g - Verde (0-255)
 * @param {number} b - Azul (0-255)
 * @returns {[number, number, number]} Array [h, s, v]
 */
export function hsv(r, g, b) {
    const M = Math.max(r, g, b), m = Math.min(r, g, b), d = M - m;
    let h = 0;
    if (d) {
        h = M === r ? ((g - b) / d) % 6 : M === g ? (b - r) / d + 2 : (r - g) / d + 4;
        h *= 60;
        if (h < 0) h += 360;
    }
    return [h, M ? d / M : 0, M / 255];
}

/**
 * Convierte HSV a RGB
 * @param {number} h - Matiz (0-360)
 * @param {number} s - Saturación (0-1)
 * @param {number} v - Valor (0-1)
 * @returns {[number, number, number]} Array [r, g, b]
 */
export function hsv2(h, s, v) {
    const c = v * s, x = c * (1 - Math.abs((h / 60) % 2 - 1)), m = v - c;
    let q = h < 60 ? [c, x, 0] : h < 120 ? [x, c, 0] : h < 180 ? [0, c, x] : h < 240 ? [0, x, c] : h < 300 ? [x, 0, c] : [c, 0, x];
    return [(q[0] + m) * 255, (q[1] + m) * 255, (q[2] + m) * 255];
}

/**
 * Diferencia de matiz más corta
 * @param {number} h1 - Matiz 1
 * @param {number} h2 - Matiz 2
 * @returns {number} Diferencia (-180 a 180)
 */
export function dH(h1, h2) {
    let x = h1 - h2;
    if (x > 180) x -= 360;
    if (x < -180) x += 360;
    return x;
}

/**
 * Convierte hex + alpha a rgba()
 * @param {string} h - Color hex
 * @param {number} a - Alpha (0-1)
 * @returns {string} Color rgba()
 */
export function hexA(h, a) {
    const q = hx(h);
    return `rgba(${q[0]},${q[1]},${q[2]},${a})`;
}

/**
 * Interpolación suave (smoothstep)
 * @param {number} f - Factor 0-1
 * @returns {number} Valor interpolado
 */
export function smooth(f) {
    return f * f * (3 - 2 * f);
}

/**
 * Clampa valor entre min y max
 * @param {number} v - Valor
 * @param {number} min - Mínimo
 * @param {number} max - Máximo
 * @returns {number} Valor clampeado
 */
export function clamp(v, min, max) {
    return Math.max(min, Math.min(max, v));
}

/**
 * Formato de número con decimales fijos
 * @param {number} n - Número
 * @param {number} d - Decimales
 * @returns {string} String formateado
 */
export function fix(n, d = 2) {
    return n.toFixed(d);
}

/**
 * Elimina tags de formato rico
 * @param {string} s - Texto con tags
 * @returns {string} Texto plano
 */
export function plain(s) {
    return String(s || '').replace(TAGRE, '');
}

/**
 * Genera color aleatorio pastel
 * @returns {string} Color hex
 */
export function randomPastel() {
    const h = Math.floor(Math.random() * 360);
    return `hsl(${h}, 70%, 75%)`;
}

/**
 * Debounce function
 * @param {Function} fn - Función a debounce
 * @param {number} ms - Milisegundos
 * @returns {Function} Función debounced
 */
export function debounce(fn, ms) {
    let timer = 0;
    return (...args) => {
        clearTimeout(timer);
        timer = setTimeout(() => fn(...args), ms);
    };
}

/**
 * Throttle function
 * @param {Function} fn - Función a throttle
 * @param {number} ms - Milisegundos
 * @returns {Function} Función throttled
 */
export function throttle(fn, ms) {
    let last = 0;
    return (...args) => {
        const now = performance.now();
        if (now - last >= ms) {
            last = now;
            fn(...args);
        }
    };
}

/**
 * Espera un tiempo
 * @param {number} ms - Milisegundos
 * @returns {Promise<void>}
 */
export function wait(ms) {
    return new Promise(r => setTimeout(r, ms));
}

/**
 * Crea elemento con atributos y hijos
 * @param {string} tag - Tag HTML
 * @param {Object} attrs - Atributos
 * @param {...(string|Node)} children - Hijos
 * @returns {HTMLElement} Elemento creado
 */
export function el(tag, attrs = {}, ...children) {
    const e = document.createElement(tag);
    Object.entries(attrs).forEach(([k, v]) => {
        if (k === 'style') Object.assign(e.style, v);
        else if (k.startsWith('on') && typeof v === 'function') e.addEventListener(k.slice(2).toLowerCase(), v);
        else e.setAttribute(k, v);
    });
    children.forEach(c => e.append(c instanceof Node ? c : document.createTextNode(c)));
    return e;
}

/**
 * Genera UUID v4
 * @returns {string} UUID
 */
export function uuid() {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
        const r = Math.random() * 16 | 0;
        return (c === 'x' ? r : (r & 0x3 | 0x8)).toString(16);
    });
}

/**
 * Copia texto al portapapeles
 * @param {string} text - Texto a copiar
 * @returns {Promise<boolean>} Éxito
 */
export async function copyToClipboard(text) {
    try {
        await navigator.clipboard.writeText(text);
        return true;
    } catch {
        return false;
    }
}

/**
 * Descarga un blob como archivo
 * @param {Blob} blob - Blob a descargar
 * @param {string} filename - Nombre de archivo
 */
export function downloadBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
}