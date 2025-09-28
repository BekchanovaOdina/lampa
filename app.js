// Elementlarni olish
const lamp = document.getElementById("lamp");
const onBtn = document.querySelector(".on");
const offBtn = document.querySelector(".off");

// Lampa yoqish
onBtn.addEventListener("click", () => {
  lamp.src = "lamp_on.png"; // yoqilgan lampa rasmi
});

// Lampa o‘chirish
offBtn.addEventListener("click", () => {
  lamp.src = "lamp_off.png"; // o‘chirilgan lampa rasmi
});