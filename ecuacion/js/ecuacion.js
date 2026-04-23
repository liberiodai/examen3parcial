function ecuacion(event) {
    event.preventDefault();

    let a = parseFloat(document.getElementById("a").value);
    let b = parseFloat(document.getElementById("b").value);
    let c = parseFloat(document.getElementById("c").value);

    let resultado = "";

    // Regla 1: validar a NTS (No tiene solución) si a = 0
    if (a === 0) {
        resultado = "a = 0 -> No es ecuación cuadrática";
    } else {
        let D = b * b - 4 * a * c;

        resultado += "D = " + D + "<br>";

        // Regla 2: evaluar D NTS (No tiene solución real) si D < 0
        if (D < 0) {
            resultado += "NTS (No tiene solución real)";
        } else {
            let x1 = (-b + Math.sqrt(D)) / (2 * a);
            let x2 = (-b - Math.sqrt(D)) / (2 * a);

            resultado += "x1 = " + x1 + "<br>";
            resultado += "x2 = " + x2;
        }
    }

    document.getElementById("resultado").innerHTML = resultado;
}