const fs = require('fs');
const path = require('path');
let sharp;

try {
    sharp = require('sharp');
} catch (e) {
    console.error("Falta instalar sharp. Ejecuta: npm install sharp");
    process.exit(1);
}

const inputDir = path.join(__dirname, 'fotos');
const backupDir = path.join(__dirname, 'fotos_backup');
const tempDir = path.join(__dirname, 'fotos_temp');

// Crear copia de seguridad para no perder los archivos originales
if (!fs.existsSync(backupDir)) {
    console.log("Creando copia de seguridad de las fotos originales en 'fotos_backup'...");
    fs.cpSync(inputDir, backupDir, { recursive: true });
}

if (!fs.existsSync(tempDir)) {
    fs.mkdirSync(tempDir);
}

const files = fs.readdirSync(inputDir).filter(f => f.match(/\.(webp|jpg|png)$/i));
console.log(`Procesando y mejorando colores de ${files.length} fotos permanentemente...`);

async function processPhotos() {
    for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const inputPath = path.join(inputDir, file);
        const tempPath = path.join(tempDir, file);
        
        try {
            await sharp(inputPath)
                // 1. Escalar a 1080p para máxima resolución
                .resize(1920, 1080, { fit: 'cover', kernel: 'lanczos3' })
                
                // 2. Ajuste de color físico (Efecto HDR Suave)
                // Sube la saturación para colores más vivos, pero sin quemar
                .modulate({ saturation: 1.15 })
                // Contraste ligero (1.05x) oscureciendo apenas los negros (-2%)
                .linear(1.05, -0.02) 
                
                // 3. Máscara de enfoque para bordes definidos en el anime
                .sharpen({ sigma: 1.0 })
                
                // Guardar en WebP
                .webp({ quality: 90, effort: 4 })
                .toFile(tempPath);
                
            if ((i + 1) % 50 === 0 || i === files.length - 1) {
                console.log(`[${i + 1}/${files.length}] Fotos mejoradas...`);
            }
        } catch (err) {
            console.error(`Error en ${file}:`, err);
        }
    }
    
    // Reemplazar la carpeta original automáticamente
    console.log("Aplicando los cambios finales a la carpeta 'fotos'...");
    const filesToMove = fs.readdirSync(tempDir);
    for (const file of filesToMove) {
        fs.renameSync(path.join(tempDir, file), path.join(inputDir, file));
    }
    fs.rmdirSync(tempDir);
    
    console.log("=========================================");
    console.log("¡LISTO! Las fotos han sido modificadas físicamente.");
    console.log("La web ya las cargará con máxima calidad sin consumir recursos del navegador.");
    console.log("=========================================");
}

processPhotos();
