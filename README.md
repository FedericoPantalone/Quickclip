# QuickClip - Editor de Video en el Navegador

![QuickClip Logo](assets/logo.svg)

> **QuickClip** es un editor de video completo, gratuito y de código abierto que funciona totalmente en tu navegador. Sin instalaciones, sin servidores, sin límites.

## 🚀 ABRIR LA APP AHORA

### 🌐 Opción A: GitHub Pages (Online, gratis, sin instalar nada)
> **Próximamente** — Despliegue automático en: `https://federicopantalone.github.io/Quickclip/`

### 💻 Opción B: En tu PC (Recomendado para desarrollo)

#### Windows - Doble clic para lanzar:
1. Descarga/clona este repo
2. **Doble clic en `start.bat`** → Se abre en `http://localhost:8080`

#### Linux/Mac/Windows (Terminal):
```bash
# 1. Clonar
git clone https://github.com/FedericoPantalone/Quickclip.git
cd Quickclip

# 2. Instalar dependencias (solo primera vez)
npm install

# 3. Lanzar servidor
npm run dev
# → Se abre automáticamente en http://localhost:8080
```

#### Python (si no tienes Node.js):
```bash
python -m http.server 8000
# → http://localhost:8000
```

#### VS Code (Más fácil):
1. Abre la carpeta en VS Code
2. Extensión **"Live Server"** → Click derecho `index.html` → **"Open with Live Server"**

> ⚠️ **IMPORTANTE**: No hagas doble clic en `index.html` directamente. La app usa **ES Modules** y **Web Audio API** que requieren **HTTP(S)** (no `file://`). Usa siempre un servidor local.

## ✨ Características Principales

### 🎬 Edición de Video Profesional
- **Línea de tiempo multipista** con pistas de video, audio, texto, formas y subtítulos
- **Arrastrar y soltar** para organizar clips, recortar, mover y ajustar
- **Zoom y navegación** fluida en la línea de tiempo
- **Marcadores** para puntos clave del proyecto

### 🎨 Efectos Visuales (50+)
- **Color y estilo**: Cinematográfico, Vintage, Retro, B&W, Sepia, Teal & Orange, Pastel, Mate...
- **Iluminación**: Exposición, Viñeta, Pulso de luz
- **Cámara y analógico**: VHS, Glitch, Grano, Rayones, Parpadeo, Polvo, Fuga de luz, Quemado, Aberración cromática, CRT
- **Distorsión**: Onda, Calor, Espejo, Simetría, Túnel, Pixelar, Mosaico, Posterizar, Solarizar
- **Artísticos**: Lápiz, Acuarela, Mosaico, Plastilina, Recorte de papel, Sepia clásico, Película antigua
- **ASCII**: Fijo, color, dinámico
- **Rotoscopia y Stop Motion**: Colores sólidos, líneas, neón, pintada, ebullición, stop motion
- **Persona (IA)**: Segmentación en tiempo real con MediaPipe (persona en color, garabatos, contorno, fondo desenfocado, pixelado)
- **Ajustes de color pro**: Lift/Gamma/Gain, Curvas RGB, Matiz vs Matiz/Saturación, Anti-parpadeo
- **Óptica y lentes**: Estabilizador, Aberración radial, Viñeta luminosa, Bokeh anamórfico, Miniatura (tilt-shift)
- **Tiempo avanzado**: Rampas de velocidad, Eco, FPS cinematográfico, Congelar sujeto
- **Humo y atmósfera**: Humo, Vapor, Niebla procedurales

### 🔊 Efectos de Audio Profesionales
- **Ecualizador paramétrico 10 bandas**
- **Dinámica**: Compresor, Limitador, Auto-pan, Ganancia
- **Modulación**: Trémolo, Flanger, Chorus
- **Espacio**: Eco, Reverbs (Catedral, Estudio, Baño, Metro, Sala, Coche, Cueva, Placa)
- **Carácter**: Walkie-talkie, Megáfono, Teléfono, Robot, Distorsión, Lo-fi 8-bit
- **Voz**: Realce de graves/agudos/voz, Anti-zumbido, Paso alto/bajo
- **Reducción de ruido**: Tiempo real (AudioWorklet) y Alta calidad (espectral, procesa el clip)

### 📝 Subtítulos y Texto
- **Generación automática** con Whisper (transformers.js, 100% local en el navegador)
- **Editor visual** con tiempos, texto y formato por palabra
- **Traducción** ES ↔ EN ↔ IT ↔ DE (modelo local o MyMemory)
- **Animaciones de texto**: Entrada, continua, salida (máquina de escribir, letra a letra, pop, rebote, etc.)
- **Formato rico**: Color, tamaño, resaltado, cursiva, subrayado por palabra
- **Estilos**: Neón, Glitch, Llamada, Contador, Cronómetro, Cuenta atrás, Créditos
- **Exportar SRT**

### 🎵 Biblioteca de Sonidos y GIFs Gratis
- **Openverse** (incluye Freesound) - efectos de sonido y música CC
- **Wikimedia Commons** - archivos de audio y GIFs
- **Giphy** (con clave API gratuita) - GIFs animados
- **Reproducción previa** y **créditos automáticos**

### 🔧 Herramientas Avanzadas
- **Seguimiento de movimiento (Tracking)**: Análisis fotograma a fotograma, asistente para seguir objetos
- **Trayectorias grabadas**: Dibuja la animación arrastrando mientras se reproduce
- **Fotogramas clave** para posición, escala, rotación, opacidad
- **Transiciones** (55+): Cortinillas, iris, persianas, zoom, giros, fuga de luz, desgarro, olas...
- **Formas vectoriales**: 30+ predefinidas + dibujo a mano alzada/polígonos + edición de puntos
- **Transformación libre**: Esquinas, lados, rotación sin límites de escala
- **Pre-render** de tramos pesados para reproducción fluida
- **Cortar silencios** (detección de voz, marcas rojas, eliminación conjunta)

### 💾 Proyectos
- **Guardar/Abrir** proyectos `.qclip` (JSON)
- **Incluir medios** en el archivo (autónomo) o solo referencias
- **Deshacer/Rehacer** ilimitado (80 pasos)

### 📤 Exportación
- **MP4 (H.264)** o **WebM (VP9)**
- **Resoluciones**: 720p, 1080p, 4K
- **Aspect ratios**: 16:9, 9:16, 1:1, 21:9

## 🚀 Inicio Rápido

```bash
# Solo abre index.html en tu navegador
# O sirve con un servidor local:
npx serve .
# Python: python -m http.server 8000
# PHP: php -S localhost:8000
```

> **Nota**: Para importar archivos locales, necesitas servir la página via HTTP(S) (no `file://`) por políticas de seguridad del navegador.

## ⌨️ Atajos de Teclado

| Tecla | Acción |
|-------|--------|
| `Espacio` | Reproducir / Pausar |
| `S` | Dividir clip en cursor |
| `Supr` / `Backspace` | Eliminar clip seleccionado |
| `M` | Añadir marcador |
| `,` / `.` | Marcador anterior / siguiente |
| `Ctrl+Z` / `Ctrl+Y` | Deshacer / Rehacer |
| `←` / `→` | Fotograma anterior / siguiente |
| `Shift+←` / `Shift+→` | Saltar 1 segundo |
| `Inicio` / `Fin` | Ir al inicio / final |
| `+` / `-` | Zoom en línea de tiempo |
| `Ctrl+Rueda` | Zoom en línea de tiempo |
| `Alt` al arrastrar | Desactivar imanes |

## 🏗️ Arquitectura

```
quickclip/
├── index.html          # HTML principal
├── css/
│   ├── styles.css      # Estilos base y layout
│   ├── components.css  # Componentes UI
│   └── animations.css  # Keyframes y animaciones
├── js/
│   ├── state.js        # Estado central (exports)
│   ├── utils.js        # Utilidades comunes
│   └── main.js         # Punto de entrada (importa todo)
├── assets/
│   ├── logo.svg        # Logo vectorial
│   └── logo.png        # Logo rasterizado (para README)
└── scripts/
    └── svg-to-png.js   # Generador de PNG desde SVG
```

## 🔒 Privacidad y Seguridad

- **100% local**: Nada se sube a servidores (excepto descarga de modelos IA y búsqueda de assets gratuitos)
- **Sin cuenta**: No requiere registro ni login
- **Offline-capable**: Una vez cargados los modelos, funciona sin internet
- **Tus archivos**: Nunca salen de tu navegador

## 🌐 Compatibilidad

| Navegador | Estado |
|-----------|--------|
| Chrome 90+ | ✅ Completo |
| Firefox 88+ | ✅ Completo |
| Edge 90+ | ✅ Completo |
| Safari 15+ | ⚠️ Parcial (algunas APIs de audio/IA limitadas) |

**Requisitos**: Navegador moderno con soporte para:
- `OffscreenCanvas`, `AudioWorklet`, `WebCodecs` (opcional)
- `WebAssembly` (para modelos IA)
- `File System Access API` (opcional, para guardar directo)

## 📄 Licencia

MIT License - Ver [LICENSE](LICENSE)

## 🤝 Contribuir

1. Fork del repo
2. Crea tu rama (`git checkout -b feature/nueva-funcion`)
3. Commit tus cambios (`git commit -am 'Añade nueva función'`)
4. Push a la rama (`git push origin feature/nueva-funcion`)
5. Abre un Pull Request

## 🙏 Créditos y Agradecimientos

- **MediaPipe** (Google) - Segmentación de persona en tiempo real
- **Transformers.js** (Xenova/Hugging Face) - Whisper y modelos de traducción en el navegador
- **Openverse** / **Freesound** / **Wikimedia Commons** / **Giphy** - Bibliotecas de assets gratuitos
- **Inter font** (Rasmus Andersson) - Tipografía del interfaz
- Iconos: Unicode emojis y SVG inline

---

<div align="center">
  <img
    src="assets/logo.svg"
    width="30"
    alt="QuickClip Logo"
    style="animation: quickclip-wink 3.2s ease-in-out infinite;"
  />
  <br/>
  <strong>Hecho con ❤️ para creadores de contenido</strong>
</div>

<style>
@keyframes quickclip-wink {
  0%, 82%, 100% { transform: scale(1) rotate(0deg); }
  84%, 88% { transform: scale(.96, .08) rotate(-2deg); }
  90%, 94% { transform: scale(1.04) rotate(2deg); }
}
</style>