// Ejemplo simple: contar "me gusta"
let likes = 0;

document.querySelector(".btn-like").addEventListener("click", () => {
  likes++;
  alert(`Este artículo tiene ${likes} 👍 me gusta.`);
});