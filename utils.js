function limpiarTexto(texto) {
    return texto
        .toLowerCase()
        .replace(/[.,/#!$%^&*;:{}=\-_`~()]/g, "")
        .replace(/\s{2,}/g, " ");
}

module.exports = { limpiarTexto };