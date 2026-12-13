/**
 * Convierte el logo SVG a PNG
 * Requiere: npm install sharp
 */
const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const inputSvg = path.join(__dirname, '..', 'assets', 'logo.svg');
const outputPng = path.join(__dirname, '..', 'assets', 'logo.png');

async function convert() {
    try {
        await sharp(inputSvg, { density: 300 })
            .resize(512, 512)
            .png()
            .toFile(outputPng);
        console.log('✅ Logo PNG generado:', outputPng);
    } catch (err) {
        console.error('❌ Error:', err.message);
        console.log('Instalando sharp...');
    }
}

convert();