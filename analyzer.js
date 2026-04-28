function analizarPalabras(texto) {
    const palabras = texto.split(/\s+/);
    const diccionario = {};
    
    const ignorar = ["el", "la", "de", "que", "y", "a", "en", "un", "con", "no", "por"];

    palabras.forEach(palabra => {
        if (palabra.length > 2 && !ignorar.includes(palabra)) {
            diccionario[palabra] = (diccionario[palabra] || 0) + 1;
        }
    });

    return diccionario;
}

function calcularMedia(texto) {
    const palabras = texto.split(/\s+/);
    const totalLetras = palabras.join("").length;
    return (totalLetras / palabras.length).toFixed(2);
}

module.exports = { analizarPalabras, calcularMedia };