document.getElementById("formularioContacto").addEventListener("submit", function(evento) {
    evento.preventDefault();

    let nombre = document.getElementById("nombre").value;
    let correo = document.getElementById("email").value;
    let mensaje = document.getElementById("mensaje").value;

    if (nombre && correo && mensaje) {
        alert("Gracias por tu mensaje Nos pondremos en contacto contigo pronto");
    } else {
        alert("Por favor llena todos los campos.");
    }
});
