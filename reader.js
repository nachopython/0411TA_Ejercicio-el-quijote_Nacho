const fs = require('fs');

function leerArchivo(ruta) {
    try {
        const contenido = fs.readFileSync(ruta, 'utf-8');
        return contenido;
    } catch (error) {
        console.error("Error al leer el archivo de Cervantes:", error.message);
        return null;
    }
}

module.exports = { leerArchivo };