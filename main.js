"use strict";

// the menu button (three lines) on small screens
const menuButton = document.getElementById("menu-button");
const mainNav = document.getElementById("main-nav");

menuButton.addEventListener("click", function () {
  if (mainNav.getAttribute("class") === "main-nav") {
    mainNav.setAttribute("class", "main-nav open");
    menuButton.innerHTML = "&#10005;";
  } else {
    mainNav.setAttribute("class", "main-nav");
    menuButton.innerHTML = "&#9776;";
  }
});
