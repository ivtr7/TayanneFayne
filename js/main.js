/* Manual do Chato ao Consultado — interações da página */
document.addEventListener("DOMContentLoaded", function () {
  /* FAQ acordeão: todas as perguntas iniciam fechadas */
  var items = Array.prototype.slice.call(document.querySelectorAll(".mc-faq__item"));

  items.forEach(function (item) {
    var button = item.querySelector(".mc-faq__q");
    if (!button) return;

    item.classList.remove("is-open");
    button.setAttribute("aria-expanded", "false");

    button.addEventListener("click", function () {
      var willOpen = !item.classList.contains("is-open");

      items.forEach(function (other) {
        other.classList.remove("is-open");
        var otherButton = other.querySelector(".mc-faq__q");
        if (otherButton) otherButton.setAttribute("aria-expanded", "false");
      });

      if (willOpen) {
        item.classList.add("is-open");
        button.setAttribute("aria-expanded", "true");
      }
    });
  });

  /* Rolagem suave para âncoras internas */
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener("click", function (event) {
      var id = link.getAttribute("href");
      if (!id || id === "#") return;
      var target = document.querySelector(id);
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
});
