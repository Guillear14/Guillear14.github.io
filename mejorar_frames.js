const fs = require('fs');
const path = require('path');

// Intentar requerir sharp. Si no está, el script avisará al usuario.
let sharp;
try {
    sharp = require('sharp');
} catch (e) {
    console.error("ERROR: Necesitas instalar la librería 'sharp'.");
    console.error("Ejecuta en tu terminal: npm install sharp");
    process.exit(1);
}

const inputDir = path.join(__dirname, 'fotos');
const outputDir = path.join(__dirname, 'fotos_hd');

if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir);
}

const files = fs.readdirSync(inputDir).filter(f => f.endsWith('.webp') || f.endsWith('.jpg') || f.endsWith('.png'));

console.log(`Encontrados ${files.length} frames. Iniciando el re-escalado HD con IA/Lanczos...`);

async function processFrames() {
    for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const inputPath = path.join(inputDir, file);
        const outputPath = path.join(outputDir, file);
        
        try {
            await sharp(inputPath)
                // 1. Escalar a resolución HD (1920x1080) usando el algoritmo Lanczos3
                // Este algoritmo es clave porque difumina los "píxeles cuadrados" y crea una imagen suave
                .resize({
                    width: 1920,
                    height: 1080,
                    fit: 'cover',
                    kernel: sharp.kernel.lanczos3
                })
                // 2. Un ligerísimo desenfoque para mezclar los artefactos de baja resolución
                .blur(0.3)
                // 3. Máscara de enfoque para recuperar los detalles de los bordes (Efecto HD)
                .sharpen({
                    sigma: 1.5,
                    m1: 1,
                    m2: 2,
                    x1: 2,
                    y2: 10,
                    y3: 20
                })
                // Guardar como WebP de alta calidad
                .webp({ quality: 95, effort: 6 }) 
                .toFile(outputPath);
                
            if ((i + 1) % 50 === 0 || i === files.length - 1) {
                console.log(`[${i + 1}/${files.length}] Frames mejorados y guardados...`);
            }
        } catch (err) {
            console.error(`Error procesando el frame ${file}:`, err);
        }
    }
    
    console.log("==================================================");
    console.log("¡PROCESO COMPLETADO!");
    console.log("Tus nuevos frames en alta calidad están en la carpeta 'fotos_hd'.");
    console.log("Para usarlos en tu página web, simplemente haz esto:");
    console.log("1. Renombra tu carpeta actual 'fotos' a 'fotos_viejas'.");
    console.log("2. Renombra la carpeta 'fotos_hd' a 'fotos'.");
    console.log("==================================================");
}

processFrames();
