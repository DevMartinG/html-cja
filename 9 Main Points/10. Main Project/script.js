// 🎵 Audio
const audio = document.getElementById("audio");
document.getElementById("play-audio").addEventListener("click", () => audio.play());
document.getElementById("pause-audio").addEventListener("click", () => audio.pause());

// 🎥 Video
const video = document.getElementById("video");
document.getElementById("mute-video").addEventListener("click", () => video.muted = true);
document.getElementById("unmute-video").addEventListener("click", () => video.muted = false);

// 📝 Formulario
const form = document.getElementById("form-contacto");
const resultado = document.getElementById("resultado");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const nombre = document.getElementById("nombre").value.trim();
  const email = document.getElementById("email").value.trim();
  const mensaje = document.getElementById("mensaje").value.trim();
  const acepto = document.getElementById("acepto").checked;

  if (nombre.length < 3) {
    resultado.textContent = "❌ El nombre debe tener al menos 3 caracteres.";
    resultado.style.color = "red";
    return;
  }
  if (!acepto) {
    resultado.textContent = "❌ Debes aceptar los términos.";
    resultado.style.color = "red";
    return;
  }

  resultado.textContent = `✅ Gracias ${nombre}, tu mensaje ha sido enviado.`;
  resultado.style.color = "green";
  form.reset();
});
