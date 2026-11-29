document.getElementById("registerForm").addEventListener("submit", function(e){
  e.preventDefault();
  const msg=document.getElementById("formMessage");
  msg.textContent="Заявка на регистрацию принята. Добро пожаловать в GameGram!";
  this.reset();
});
// Кнопка скачивания APK использует прямую ссылку из index.html.
document.querySelector(".burger").addEventListener("click",function(){
  const menu=document.querySelector(".menu");
  menu.style.display=menu.style.display==="flex"?"none":"flex";
  menu.style.position="absolute"; menu.style.top="65px"; menu.style.left="0"; menu.style.right="0";
  menu.style.padding="16px"; menu.style.background="#02091a"; menu.style.flexDirection="column";
});
