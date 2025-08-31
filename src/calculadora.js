function calcularDesconto(valor1, valor2) {
    const resultado = valor1 - (valor1 * (valor2 / 100));
    return resultado;
}

module.exports = {
    calcularDesconto
}