 //Modo Oscuro
  function modoOscuro() {
      document.body.classList.toggle("dark-mode");
      guardarPreferenciaModoOscuro();
    }
  function guardarPreferenciaModoOscuro() {
    const activado = document.body.classList.contains("dark-mode");
    localStorage.setItem("modoOscuro", activado ? "activado" : "desactivado");
  }

  function aplicarPreferenciaModoOscuro() {
    const preferencia = localStorage.getItem("modoOscuro");
    if (preferencia === "activado") {
      document.body.classList.add("dark-mode");
    }
  }

  // Aplica el modo oscuro guardado apenas carga cualquier página
  aplicarPreferenciaModoOscuro();

  //Cerrar el menú móvil al elegir una sección 
  document.addEventListener("DOMContentLoaded", function () {
    const menu = document.getElementById("menu");
    if (!menu) return;

    const enlaces = menu.querySelectorAll(".nav-link");
    enlaces.forEach(function (enlace) {
      enlace.addEventListener("click", function () {
        if (menu.classList.contains("show")) {
          const bsCollapse = bootstrap.Collapse.getOrCreateInstance(menu);
          bsCollapse.hide();
        }
      });
    });
  });

  //Validación del formulario de contacto 
  document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("form-contacto");
    if (!form) return;

    const nombre = document.getElementById("nombre");
    const email = document.getElementById("email");
    const mensaje = document.getElementById("mensaje");
    const alerta = document.getElementById("contacto-alerta");

    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    function marcarEstado(campo, esValido) {
      campo.classList.toggle("is-valid", esValido);
      campo.classList.toggle("is-invalid", !esValido);
    }

    function validarNombre() {
      const valido = nombre.value.trim().length >= 2;
      marcarEstado(nombre, valido);
      return valido;
    }

    function validarEmail() {
      const valido = regexEmail.test(email.value.trim());
      marcarEstado(email, valido);
      return valido;
    }

    function validarMensaje() {
      const valido = mensaje.value.trim().length >= 10;
      marcarEstado(mensaje, valido);
      return valido;
    }

    // Validar mientras el usuario escribe 
    nombre.addEventListener("input", validarNombre);
    email.addEventListener("input", validarEmail);
    mensaje.addEventListener("input", validarMensaje);

    form.addEventListener("submit", function (evento) {
      evento.preventDefault();

      const nombreOk = validarNombre();
      const emailOk = validarEmail();
      const mensajeOk = validarMensaje();

      if (nombreOk && emailOk && mensajeOk) {
        alerta.className = "alert alert-success";
        alerta.textContent = "¡Mensaje enviado con éxito! Gracias por escribirme, " + nombre.value.trim() + ".";
        form.reset();
        [nombre, email, mensaje].forEach(c => c.classList.remove("is-valid", "is-invalid"));
      } else {
        alerta.className = "alert alert-danger";
        alerta.textContent = "Por favor corregí los campos marcados antes de enviar.";
      }
    });
  });
 