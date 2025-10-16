console.log("Running...")

window.onscroll = function() { mostrarBoton(); };

function mostrarBoton() {
    let boton = document.getElementById("arriba");
    if (document.body.scrollTop > 80 || document.documentElement.scrollTop > 80) {
        boton.style.display = "block";
    } else {
        boton.style.display = "none";
    }
}

document.getElementById("arriba").addEventListener("click", function() {
    window.scrollTo({ top: 0, behavior: "smooth" });
});
// Validación del Formulario

document.addEventListener("DOMContentLoaded", function() {
    document.getElementById("formulario").addEventListener("submit", function(event) {
        event.preventDefault();

        const nombre = document.getElementById("nombre").value.trim();
        const email = document.getElementById("email").value.trim();
        const mensaje = document.getElementById("mensaje").value.trim();
        const feedback = document.getElementById("feedback");
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (nombre=="" || email=="" || mensaje=="") {
            feedback.style.color = "#8B0000";
            feedback.textContent = "Por favor completa todos los campos.";
            return;
        } else if (!emailRegex.test(email)) {
            feedback.style.color = "#8B0000";
            feedback.textContent = "El email no es válido. Por favor revisa.";
            return;
        }else{
        feedback.style.color = "#90ee90";
        feedback.textContent = "¡Formulario enviado correctamente, gracias por contactarte " + nombre + "! Te responderé cuando sea posible.";
        const formData = {
            nombre: nombre,
            email: email,
            mensaje: mensaje
        };
        localStorage.setItem("formularioContacto", JSON.stringify(formData));
    }

    });
    document.querySelectorAll('.toggle-proyecto').forEach(function(titulo) {
    titulo.addEventListener('click', function() {
        const descripcion = titulo.nextElementSibling;
        if (descripcion && descripcion.classList.contains('descripcion')) {
            descripcion.style.display = (descripcion.style.display === 'none' || descripcion.style.display === '') ? 'block' : 'none';
        }
    });
});
});


function actualizarFecha() {
    const fecha = new Date();
    const opciones = { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit' };
    document.getElementById("fecha").textContent = fecha.toLocaleString('es-ES', opciones);
}
setInterval(actualizarFecha, 1000);
actualizarFecha();

