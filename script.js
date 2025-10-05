document.addEventListener("DOMContentLoaded", function () {
  const menuContainer = document.querySelector(".menu-items");
  const leftBtn = document.getElementById("scroll-left");
  const rightBtn = document.getElementById("scroll-right");

  leftBtn.addEventListener("click", function () {
    menuContainer.scrollBy({
      left: -300,
      behavior: "smooth"
    });
  });

  rightBtn.addEventListener("click", function () {
    menuContainer.scrollBy({
      left: 300,
      behavior: "smooth"
    });
  });
});
