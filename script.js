// GameGram: регистрация выполняется через Telegram-бота.
// Кнопки регистрации являются обычными ссылками и не перехватываются JavaScript.

const burger = document.querySelector(".burger");
const menu = document.querySelector(".menu");

if (burger && menu) {
  burger.addEventListener("click", function () {
    menu.style.display = menu.style.display === "flex" ? "none" : "flex";
  });
}
