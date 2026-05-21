/**
 * 靜心瑜伽館 — 全站互動
 */

document.addEventListener("DOMContentLoaded", () => {
  // 手機版選單切換
  const navToggle = document.querySelector(".nav-toggle");
  const navMenu = document.querySelector(".nav-menu");

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      navMenu.classList.toggle("open");
    });
  }

  // 聯絡表單送出（示範用，實際需串接後端）
  const contactForm = document.getElementById("contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      alert("感謝您的預約！我們將盡快與您聯繫。（此為示範網站，表單尚未連接後端）");
      contactForm.reset();
    });
  }
});
