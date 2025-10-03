document.getElementById("registroForm").addEventListener("submit", function(e) {
  e.preventDefault(); // Evita que se envíe el form

  const nombre = document.getElementById("nombre").value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const pais = document.getElementById("pais").value;
  const terminos = document.getElementById("terminos").checked;

  let mensaje = "";

  if (!terminos) {
    mensaje = "Debes aceptar los términos.";
  } else if (password.length < 6) {
    mensaje = "La contraseña es muy corta.";
  } else {
    mensaje = `¡Registro exitoso! Bienvenido/a ${nombre} (${email}), país: ${pais}`;
  }

  document.getElementById("mensaje").innerText = mensaje;
});