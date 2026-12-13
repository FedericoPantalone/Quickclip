# QuickClip

<div align="center">
  <img src="assets/logo.svg" width="30" height="30" alt="QuickClip" />
  <br>
  <strong>Editor de vídeo completo en el navegador</strong>
</div>

## Abrir QuickClip

La app debe servirse por HTTP o HTTPS. No se debe abrir haciendo doble clic sobre `index.html`.

### En GitHub Pages

Abre la versión publicada aquí:

[**Abrir QuickClip**](https://federicopantalone.github.io/Quickclip/)

### En Windows

Haz doble clic en `start.bat`.

El navegador abrirá automáticamente:

`http://localhost:8080`

Para detener el servidor, pulsa `Ctrl+C` en la ventana que se abre.

### En Linux o macOS

```bash
chmod +x start.sh
./start.sh
```

### Con Node.js

```bash
npm install
npm run dev
```

Luego abre:

`http://localhost:8080`

### Con Python

```bash
python -m http.server 8000
```

Luego abre:

`http://localhost:8000`

## Archivos principales

- `index.html`: aplicación completa.
- `quickclip_V26.html`: copia de respaldo de la versión original.
- `css/`: estilos y animaciones.
- `js/`: archivos modulares experimentales; la aplicación principal actualmente usa `quickclip_V26.html` con su código integrado.
- `assets/logo.svg`: logo animado de QuickClip.
- `start.bat`: iniciador para Windows.
- `start.sh`: iniciador para Linux y macOS.

## Uso rápido

1. Arrastra un vídeo, audio, imagen o GIF a la biblioteca.
2. Añade el archivo a la línea de tiempo.
3. Selecciona el clip para editarlo en el inspector.
4. Usa efectos, transiciones, texto, subtítulos o formas.
5. Pulsa **Exportar vídeo** al finalizar.

## Atajos principales

| Tecla | Acción |
|---|---|
| `Espacio` | Reproducir / pausar |
| `S` | Dividir en el cursor |
| `Supr` / `Backspace` | Eliminar |
| `M` | Añadir marcador |
| `,` / `.` | Marcador anterior / siguiente |
| `Ctrl+Z` | Deshacer |
| `Ctrl+Y` | Rehacer |
| `←` / `→` | Retroceder / avanzar un fotograma |
| `Inicio` / `Fin` | Inicio / final |

## Compatibilidad

Se recomienda Chrome, Edge o Firefox actuales. Algunas funciones avanzadas necesitan Web Audio, Canvas, AudioWorklet o conexión a internet.

Repositorio: https://github.com/FedericoPantalone/Quickclip