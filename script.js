// Expresiones regulares
const soloLetras = /^[a-zA-Z\s]+$/;
const soloNumeros = /^[0-9]+$/;
const formatoEmail = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

// Función para validar cada campo
function validarCampo(idCampo, regex, mensajeError) {
    const campo = document.getElementById(idCampo);
    const error = document.getElementById("error-" + idCampo);

    campo.addEventListener("input", () => {
        if (!regex.test(campo.value.trim())) {
            error.textContent = mensajeError;
        } else {
            error.textContent = "";
        }
    });
}

// Activar validaciones en tiempo real
validarCampo("apellido", soloLetras, "El apellido debe contener solo letras.");
validarCampo("nombre", soloLetras, "El nombre debe contener solo letras.");
validarCampo("dni", soloNumeros, "El DNI debe contener solo números.");
validarCampo("email", formatoEmail, "El correo electrónico no es válido.");

// Validación final al enviar
document.getElementById("formRegistro").addEventListener("submit", function(e) {
    e.preventDefault();
    const errores = document.querySelectorAll(".error");
    let hayError = false;

    errores.forEach(err => {
        if (err.textContent !== "") hayError = true;
    });

    const mensaje = document.getElementById("mensaje");
    if (hayError) {
        mensaje.textContent = "Corrige los errores antes de registrar.";
        mensaje.style.color = "red";
    } else {
        mensaje.textContent = "Registro exitoso ✅";
        mensaje.style.color = "green";
    }
});
