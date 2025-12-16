// main.js
document.addEventListener("DOMContentLoaded", () => {
    const toggle = document.querySelector(".nav-toggle");
    const nav = document.querySelector(".site-nav");
    const backTop = document.querySelector(".back-to-top");
  
    if (toggle && nav) {
      toggle.addEventListener("click", () => {
        nav.classList.toggle("is-open");
      });
    }
  
    if (backTop) {
      window.addEventListener("scroll", () => {
        if (window.scrollY > 260) {
          backTop.classList.add("show");
        } else {
          backTop.classList.remove("show");
        }
      });
  
      backTop.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
  });
  