<div align="center">
  <img src="assets/logo.svg" width="120" height="120" alt="QuickClip" />
  <h1>QuickClip</h1>

  <p><strong>Editor de vídeo en el navegador</strong><br>
  Sin instalar nada, sin crear una cuenta y sin subir tus archivos.</p>

  <p><a href="https://quickclip.federicomartinpantalone.workers.dev/"><strong>Abrir QuickClip →</strong></a></p>
</div>

---

## Descripción

QuickClip es un editor de vídeo completo que se ejecuta directamente en el navegador. Permite importar vídeos, imágenes, audios y GIFs; organizarlos en una línea de tiempo multipista; aplicar efectos, texto y subtítulos; y exportar el resultado en MP4 o WebM.

Todo el procesamiento se realiza en tu equipo: no hay instalaciones, registros ni subidas de archivos a un servidor.

## Primeros pasos

1. **Abre la aplicación** con el enlace de arriba.
2. **Importa tus archivos** con el botón *Importar medios* o arrastrándolos a la ventana.
3. **Edita en la línea de tiempo**: arrastra los medios, recorta, divide y combina clips.
4. **Exporta** el vídeo con el formato y la resolución que necesites.

> **Rendimiento:** si la reproducción con muchos efectos va lenta, QuickClip reduce automáticamente la resolución de la vista previa. La exportación final siempre se hace a la resolución completa elegida.

## Funciones principales

### Edición multipista

- Pistas independientes para vídeo, audio, texto, formas y subtítulos.
- Cortar, mover, recortar y dividir clips, con ajuste magnético y movimiento libre.
- Selección múltiple de pistas con `Ctrl` + clic: al arrastrar una, se mueven todas las seleccionadas.
- Selección de un tramo de tiempo para desplazar de una vez todo lo que contiene.
- Altura de pista ajustable arrastrando su borde inferior; el doble clic restablece todas.
- Historial de deshacer y rehacer.

### Efectos visuales y de audio

- Más de 50 efectos visuales: VHS, glitch, cinemático, rotoscopia y muchos más.
- Efectos de audio: ecualizador, compresor, reverb y reducción de ruido.
- Fotogramas clave para animar posición, escala, rotación y opacidad.

### Texto, subtítulos y formas

- Capas de texto y subtítulos con estilos y animaciones.
- Subtítulos automáticos con Whisper, procesados en tu navegador.
- Formas y máscaras para resaltar zonas del vídeo.

### Audio

- Mezcla de varias pistas con control de volumen y silencio por pista.
- Herramienta *Cortar silencios* para eliminar las pausas de una grabación.
- Separación del audio de los clips de vídeo.

### Exportación

- MP4 (H.264) o WebM.
- 720p, 1080p y 4K.
- Formatos 16:9, 9:16 (vertical), 1:1 (cuadrado) y 21:9 (ultrapanorámico).

## Atajos de teclado

| Atajo | Acción |
| --- | --- |
| `Espacio` | Reproducir / pausar |
| `S` | Dividir el clip en el cursor |
| `Supr` o `Retroceso` | Eliminar la selección |
| `M` | Añadir un marcador |
| `,` / `.` | Marcador anterior / siguiente |
| `←` / `→` | Mover un fotograma (con `Mayús`, un segundo) |
| `Inicio` / `Fin` | Ir al principio / al final |
| `+` / `−` | Zoom de la línea de tiempo |
| `Ctrl` + rueda | Zoom de la línea de tiempo |
| `Alt` + arrastrar | Mover sin ajuste magnético |
| `Ctrl+Z` / `Ctrl+Mayús+Z` | Deshacer / rehacer |
| `Ctrl+C` / `Ctrl+X` / `Ctrl+V` | Copiar / cortar / pegar clips |
| `Ctrl+S` | Guardar el proyecto |
| `Esc` | Cancelar la acción en curso |

## Consejos rápidos

- Haz **doble clic en un control** (volumen, escala, opacidad…) para restablecer su valor.
- Haz **doble clic en el borde inferior de una pista** para devolver todas las pistas a su altura original.
- Usa la **franja de selección** sobre la línea de tiempo para mover varios clips a la vez.
- Arrastra el borde entre paneles para adaptar el espacio de trabajo a tu pantalla.

## Privacidad

- **Tus archivos no salen de tu equipo.** La edición y la exportación se realizan en el navegador.
- **No hay cuentas ni registros.** No se solicita ningún dato personal.
- **Funciona sin conexión** una vez cargada la página. Algunas funciones opcionales, como la descarga del modelo de subtítulos automáticos, la búsqueda de medios online o las tipografías de Google, sí necesitan internet.

## Compatibilidad

QuickClip funciona en navegadores modernos de escritorio. Para la experiencia más completa —incluida la exportación MP4 y los subtítulos automáticos— se recomienda usar **Chrome, Edge o Brave** actualizados.

En proyectos grandes o en 4K, el rendimiento depende de la potencia del equipo; en ese caso conviene trabajar con la vista previa en resoluciones menores y exportar al final.

## Ejecutar en local (opcional)

La forma más sencilla de usar QuickClip es la versión web. Si prefieres ejecutarlo en tu ordenador:

**Windows**

1. Instala [Node.js](https://nodejs.org/) (versión LTS).
2. Haz doble clic en `start.bat`.
3. El navegador se abrirá en `http://localhost:8080`.

**Linux / macOS**

1. Instala Node.js.
2. Ejecuta `./start.sh` en una terminal.
3. El navegador se abrirá en `http://localhost:8080`.

También puedes servir la carpeta con cualquier servidor HTTP local y abrir `index.html` desde el navegador.

## Soporte

Si encuentras un problema o quieres proponer una mejora, abre un issue en el repositorio indicando:

- El navegador y sistema operativo que usas.
- Los pasos que seguiste.
- Lo que esperabas que ocurriera y lo que ocurrió.

[Informar de un problema →](https://github.com/FedericoPantalone/Quickclip/issues)

---

<div align="center">
  <sub>QuickClip · Edición de vídeo en el navegador</sub>
</div>
