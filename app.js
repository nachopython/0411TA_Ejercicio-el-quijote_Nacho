const reader = require('./reader');
const utils = require('./utils');
const analyzer = require('./analyzer');
const fs = require('fs');

// 1. Leer el Quijote
const textoBruto = reader.leerArchivo('quijote.txt');

if (textoBruto) {
    // 2. Limpiar y procesar
    const textoLimpio = utils.limpiarTexto(textoBruto);
    const conteo = analyzer.analizarPalabras(textoLimpio);
    
    // Nivel 1: Caracteres
    console.log(`📜 Caracteres totales: ${textoBruto.length}`);
    
    // Nivel 5: Longitud media
    console.log(`📏 Longitud media de las palabras: ${analyzer.calcularMedia(textoLimpio)}`);

    // Nivel 5: Buscar palabras específicas
    console.log(`🔍 Apariciones de Quijote: ${conteo["quijote"] || 0}`);
    console.log(`🔍 Apariciones de Sancho: ${conteo["sancho"] || 0}`);

    // Nivel Legendario: Capturar argumentos (node app.js --top=20)
    const args = process.argv.slice(2);
    let topN = 10;

    args.forEach(arg => {
        if (arg.startsWith('--top=')) {
            topN = parseInt(arg.split('=')[1]);
        }
    });

    // Ordenar y sacar el TOP
    const topPalabras = Object.entries(conteo)
        .sort((a, b) => b[1] - a[1])
        .slice(0, topN);

    console.log(`🏆 TOP ${topN} Palabras:`, topPalabras);

    // Nivel Legendario: Guardar en resultados.txt
    const resultadoFinal = `Análisis final completado. Top ${topN}: ${JSON.stringify(topPalabras)}`;
    fs.writeFileSync('resultados.txt', resultadoFinal);
    console.log("✅ Resultados guardados en resultados.txt");
}