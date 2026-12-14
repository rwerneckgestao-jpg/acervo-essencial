// O Pixel da Meta só é carregado após a escolha de aceitar.
(function () {
  var chave = "ae_cookies_meta";
  var escolha;
  try { escolha = localStorage.getItem(chave); } catch (erro) {}

  function carregarPixel() {
    if (window.fbq) {
      window.fbq("consent", "grant");
      return;
    }
    var pixel = window.fbq = window._fbq = function () {
      if (pixel.callMethod) pixel.callMethod.apply(pixel, arguments);
      else pixel.queue.push(arguments);
    };
    pixel.push = pixel;
    pixel.loaded = true;
    pixel.version = "2.0";
    pixel.queue = [];
    var script = document.createElement("script");
    script.async = true;
    script.src = "https://connect.facebook.net/en_US/fbevents.js";
    document.head.appendChild(script);
    pixel("init", "1134422302272045");
    pixel("track", "PageView");
  }

  if (escolha === "aceitar") carregarPixel();

  document.addEventListener("DOMContentLoaded", function () {
    var aviso = document.createElement("section");
    aviso.className = "preferencias-cookies";
    aviso.setAttribute("aria-label", "Preferências de cookies");
    aviso.hidden = escolha === "aceitar" || escolha === "recusar";
    aviso.innerHTML = '<p>O Pixel da Meta mede visitas e anúncios se você aceitar. <a href="politica-de-privacidade.html">Política de privacidade</a></p><div><button type="button" class="btn btn-linha" data-escolha="recusar">Recusar</button><button type="button" class="btn btn-linha" data-escolha="aceitar">Aceitar</button></div>';
    var preferencias = document.createElement("button");
    preferencias.type = "button";
    preferencias.className = "abrir-preferencias";
    preferencias.textContent = "Preferências de cookies";
    preferencias.addEventListener("click", function () {
      aviso.hidden = false;
      aviso.querySelector("button").focus();
    });
    (document.querySelector("footer") || document.body).appendChild(preferencias);
    document.body.appendChild(aviso);

    aviso.querySelectorAll("button").forEach(function (botao) {
      botao.addEventListener("click", function () {
        var anterior = escolha;
        escolha = botao.dataset.escolha;
        try { localStorage.setItem(chave, escolha); } catch (erro) {}
        aviso.hidden = true;
        preferencias.focus();
        if (escolha === "aceitar" && anterior !== "aceitar") {
          carregarPixel();
          document.dispatchEvent(new Event("acervo:pixel-aceito"));
        }
        if (escolha === "recusar") {
          try { sessionStorage.removeItem("ae_utm"); } catch (erro) {}
          if (window.fbq) {
            window.fbq("consent", "revoke");
            document.cookie = "_fbp=; Max-Age=0; path=/";
            document.cookie = "_fbc=; Max-Age=0; path=/";
            // Recarrega para descartar o Pixel já carregado: com a recusa salva, ele não volta a carregar
            // e a fila de eventos guardada durante a recusa não é enviada se a pessoa aceitar depois.
            location.reload();
          }
        }
      });
    });
  });

  window.acervoPixelAceito = function () { return escolha === "aceitar"; };
}());
