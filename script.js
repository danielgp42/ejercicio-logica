function calcularFactorial() {
    let numero;
    let entradaValida = false;

    do {
    
        const entrada = prompt("Ingresa un número entero no negativo para calcular su factorial:");

        numero = parseFloat(entrada);

        if (isNaN(numero) || !Number.isInteger(numero) || numero < 0) {
            console.error(`ERROR: "${entrada}" no es un número entero no negativo válido.`);
            alert(`ERROR: ngresa un número entero no negativo válido`);
        } else {
            entradaValida = true;
        }

    } while (!entradaValida);
    
    // El factorial de 0 y 1 es 1
    if (numero === 0 || numero === 1) {
        console.log(`El factorial de ${numero} es: 1`);
        return 1;
    }

    let factorial = 1;
    for (let i = 2; i <= numero; i++) {
        factorial *= i;
    }
    console.log(`El número ingresado es: ${numero}`);
    console.log(`El factorial de ${numero} es: ${factorial}`);
    
    return factorial;
}


calcularFactorial();