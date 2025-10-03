// 🎵 Audio personalizado
const audio = document.getElementById("audio-demo");
document.getElementById("play-audio").addEventListener("click", () => audio.play());
document.getElementById("pause-audio").addEventListener("click", () => audio.pause());

// 🎥 Video personalizado
const video = document.getElementById("video-demo");
document.getElementById("play-video").addEventListener("click", () => video.play());
document.getElementById("pause-video").addEventListener("click", () => video.pause());
document.getElementById("mute-video").addEventListener("click", () => video.muted = true);
document.getElementById("unmute-video").addEventListener("click", () => video.muted = false);

// 🌍 Cambiar iframe dinámicamente
document.getElementById("cambiar-iframe").addEventListener("click", () => {
  const iframe = document.getElementById("iframe-demo");
  iframe.src = "https://www.youtube.com/embed/tgbNymZ7vqY";
});