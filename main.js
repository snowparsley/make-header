const btn =document.querySelector('.navbar_Btn');
const menu =document.querySelector('.navbar_menu');
const icons =document.querySelector('.navbar_icons');

btn.addEventListener("click", () => {
  menu.classList.toggle("active");
  icons.classList.toggle("active");
});

/* 버튼 클릭하면 화면 변환 */

