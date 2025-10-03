const form = document.getElementById("contact-form");
const resultado = document.getElementById("resultado");

form.addEventListener("submit", function(e) {
  e.preventDefault(); // Evita recargar la página

  // Tomamos los valores
  const nombre = document.getElementById("nombre").value.trim();
  const email = document.getElementById("email").value.trim();
  const mensaje = document.getElementById("mensaje").value.trim();
  const acepto = document.getElementById("acepto").checked;

  // Validación adicional
  if (nombre.length < 3) {
    resultado.textContent = "❌ El nombre debe tener al menos 3 caracteres.";
    resultado.style.color = "red";
    return;
  }

  if (!acepto) {
    resultado.textContent = "❌ Debes aceptar los términos y condiciones.";
    resultado.style.color = "red";
    return;
  }

  // Simulamos envío exitoso
  resultado.textContent = `✅ Gracias ${nombre}, tu mensaje ha sido enviado.`;
  resultado.style.color = "green";

  // Opcional: resetear formulario
  form.reset();
});