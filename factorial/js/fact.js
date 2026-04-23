function calcularFactorial(event) {
    event.preventDefault();

    let n = parseInt(document.getElementById("n").value);
    let resultado = 1;
    let proceso = "";

    // Validaciones por si el número es negativo o cero
    if (n < 0) {
        document.getElementById("resultado").innerText =
            "No existe factorial de números negativos";
        return;
    }
    // El factorial de 0 es 1 por definición
    if (n === 0) {
        document.getElementById("resultado").innerText = "0! = 1";
        return;
    }
    // Cálculo del factorial para n > 0
    for (let i = 1; i <= n; i++) {
        resultado *= i;
        proceso += i;

        if (i < n) {
            proceso += " x ";
        }
    }

    document.getElementById("resultado").innerText =
        `${n}! = ${proceso} = ${resultado}`;
}