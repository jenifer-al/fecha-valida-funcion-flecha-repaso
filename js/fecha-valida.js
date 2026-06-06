
// Función independiente que realiza el cálculo
const calcularAnios = (fecha) => {
    const hoy = new Date();
    let anios = hoy.getFullYear() - fecha.getFullYear();
    const mes = hoy.getMonth() - fecha.getMonth();

    // Ajuste si el aniversario aún no ha ocurrido este año
    if (mes < 0 || (mes === 0 && hoy.getDate() < fecha.getDate())) {
        anios--;
    }

    return anios;
};

// Lógica de interacción con el botón
document.getElementById('calcular').addEventListener('click', () => {
    const input = document.getElementById('fecha').value;
    const resultado = document.getElementById('resultado');
    
    // El formato esperado es YYYY-MM-DD
    const fechaUsuario = new Date(input);

    if (isNaN(fechaUsuario.getTime())) {
        resultado.textContent = "Error: Por favor, introduce una fecha válida (formato YYYY-MM-DD).";
        return;
    }

    const totalAnios = calcularAnios(fechaUsuario);

    if (totalAnios < 0) {
        resultado.textContent = "La fecha no puede ser futura.";
    } else {
        resultado.textContent = `Han pasado ${totalAnios} años hasta el día de hoy.`;
    }
});
