// 🎵 Control de audio
const audio = document.getElementById("audio-demo");
document.getElementById("play-audio").addEventListener("click", () => {
  audio.play();
});
document.getElementById("pause-audio").addEventListener("click", () => {
  audio.pause();
});

// 🎥 Control de video
const video = document.getElementById("video-demo");
document.getElementById("mute-video").addEventListener("click", () => {
  video.muted = true;
});
document.getElementById("unmute-video").addEventListener("click", () => {
  video.muted = false;
});

// 🌍 Control del iframe
document.getElementById("cambiar-iframe").addEventListener("click", () => {
  const iframe = document.getElementById("iframe-demo");
  iframe.src = "https://www.youtube.com";
});