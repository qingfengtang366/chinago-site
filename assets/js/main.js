// ChinaGo static site — minimal interactions
document.addEventListener("DOMContentLoaded", function () {
  var SENDING = {
    en: "Sending...",
    zh: "发送中...",
    es: "Enviando...",
    fr: "Envoi en cours...",
    ru: "Отправка..."
  };
  var lang = (document.documentElement.lang || "en").slice(0, 2).toLowerCase();
  var sendingText = SENDING[lang] || SENDING.en;

  // Auto-fill footer year
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Highlight current nav link based on file name
  var path = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".navbar .nav-link").forEach(function (link) {
    var href = link.getAttribute("href");
    if (href === path) link.classList.add("active");
  });

  // Contact form: basic client-side validation + honeypot is handled in HTML
  var form = document.getElementById("inquiry-form");
  if (form) {
    form.addEventListener("submit", function () {
      var btn = form.querySelector("button[type=submit]");
      if (btn) { btn.disabled = true; btn.textContent = sendingText; }
    });
  }
});
