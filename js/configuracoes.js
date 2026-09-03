/* =========================================================
   CONFIGURAÇÕES — MANUAL VOZ ATIVA DA SEGURANÇA
   ========================================================= */

/* Configuração do pixel de acompanhamento. */
(function configurarPixelMeta(janela, documento, elemento, endereco) {
  if (janela.fbq) return;

  var pixel = janela.fbq = function () {
    pixel.callMethod
      ? pixel.callMethod.apply(pixel, arguments)
      : pixel.queue.push(arguments);
  };

  if (!janela._fbq) janela._fbq = pixel;
  pixel.push = pixel;
  pixel.loaded = true;
  pixel.version = "2.0";
  pixel.queue = [];

  var script = documento.createElement(elemento);
  var primeiroScript = documento.getElementsByTagName(elemento)[0];
  script.async = true;
  script.src = endereco;
  primeiroScript.parentNode.insertBefore(script, primeiroScript);
})(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");

window.fbq("init", "1547927197104015");
window.fbq("track", "PageView");

/* Interações executadas após o carregamento do conteúdo. */
document.addEventListener("DOMContentLoaded", function () {
  /* FAQ em acordeão: todas as perguntas iniciam fechadas. */
  var itens = Array.prototype.slice.call(document.querySelectorAll(".mc-faq__item"));

  itens.forEach(function (item) {
    var botao = item.querySelector(".mc-faq__q");
    if (!botao) return;

    item.classList.remove("is-open");
    botao.setAttribute("aria-expanded", "false");

    botao.addEventListener("click", function () {
      var deveAbrir = !item.classList.contains("is-open");

      itens.forEach(function (outroItem) {
        outroItem.classList.remove("is-open");
        var outroBotao = outroItem.querySelector(".mc-faq__q");
        if (outroBotao) outroBotao.setAttribute("aria-expanded", "false");
      });

      if (deveAbrir) {
        item.classList.add("is-open");
        botao.setAttribute("aria-expanded", "true");
      }
    });
  });

  /* Rolagem suave para todas as âncoras internas válidas. */
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener("click", function (evento) {
      var seletor = link.getAttribute("href");
      if (!seletor || seletor === "#") return;

      var destino = document.querySelector(seletor);
      if (!destino) return;

      evento.preventDefault();
      destino.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
});
