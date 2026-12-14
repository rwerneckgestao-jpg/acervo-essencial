// Links de compra da Eduzz. Preencha cada um quando o produto estiver ativo; vazio = botão leva à amostra grátis
// (cadernos) ou ao "Avise-me" pelo WhatsApp (kits terapêuticos).
var CHECKOUT = {
  kit: "https://chk.eduzz.com/Q9N28ZPK01",
  p01: "https://chk.eduzz.com/40QR7Z1Q9B",
  p02: "https://chk.eduzz.com/Z0B1RNEJ9A",
  p03: "https://chk.eduzz.com/E9OGXJ8GWB",
  p04: "https://chk.eduzz.com/R9JXOZ7P0X",
  t01: "https://chk.eduzz.com/744a644r",
  t02: "https://chk.eduzz.com/hxsr2lj6",
  t03: "https://chk.eduzz.com/l3rbcti6",
  t04: "https://chk.eduzz.com/35sqxybl",
  colecao: "https://chk.eduzz.com/ouaaeqxn",
  cal27: "https://chk.eduzz.com/39ZR7OQ7WE",
  cal27free: "https://chk.eduzz.com/39VK6ZEKWR",
  b05: "https://chk.eduzz.com/4qqzqvhw",
  p06: "https://chk.eduzz.com/va2yf4qm",
  t06: "https://chk.eduzz.com/E0DKYE2N91",
  t07: "https://chk.eduzz.com/39VK34X7WR",
  t08: "https://chk.eduzz.com/Z0B1YD749A",
  fono3: "https://chk.eduzz.com/39ZR3K2DWE"
};
// Nome e preço de cada produto, para os eventos do Pixel e a mensagem do WhatsApp.
var PRODUTO = {
  kit: ["Kit Completo", 39.90],
  p01: ["Brincando com os Sons", 19.90],
  p02: ["Letras que Viram Palavras", 19.90],
  p03: ["Cobra e Abelha", 19.90],
  p04: ["Olhos Atentos", 19.90],
  t01: ["Fala em Foco", 19.90],
  t02: ["Motricidade Orofacial", 19.90],
  t03: ["Comunica", 19.90],
  t04: ["Emoções e Regulação", 19.90],
  colecao: ["Coleção com os 4 kits", 47],
  cal27: ["Calendário 2027 Interativo", 9.90],
  cal27free: ["Calendário Pedagógico 2027 (grátis)", 0],
  b05: ["Bingo dos Sons", 9.90],
  p06: ["Rotina Previsível", 19.90],
  t06: ["Consultório em Ordem", 19.90],
  t07: ["Palavra Viva", 19.90],
  t08: ["Cartas de Linguagem", 19.90],
  fono3: ["Combo Fono: Kits 06, 07 e 08", 47]
};
var WHATSAPP = "5562993375885";
// Parâmetros de rastreamento: guardados na primeira visita e repassados ao checkout.
var RASTREIO = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "src", "sck", "fbclid"];
function rastreio() {
  var guardado = {}, url = new URLSearchParams(location.search);
  try { guardado = JSON.parse(sessionStorage.getItem("ae_utm") || "{}"); } catch (e) {}
  RASTREIO.forEach(function (k) { if (url.get(k)) guardado[k] = url.get(k); });
  try { sessionStorage.setItem("ae_utm", JSON.stringify(guardado)); } catch (e) {}
  return guardado;
}

function comUtm(link) {
  var u = new URL(link);
  var UTM = window.acervoPixelAceito && window.acervoPixelAceito() ? rastreio() : {};
  Object.keys(UTM).forEach(function (k) { if (!u.searchParams.has(k)) u.searchParams.set(k, UTM[k]); });
  return u.toString();
}
function evento(nome, chave, dados) {
  if (!window.fbq || !window.acervoPixelAceito()) return;
  var p = PRODUTO[chave];
  fbq("track", nome, p ? { content_name: p[0], content_ids: [chave], content_type: "product", value: p[1], currency: "BRL" } : (dados || {}));
}
document.querySelectorAll("[data-checkout]").forEach(function (a) {
  var chave = a.getAttribute("data-checkout");
  var url = CHECKOUT[chave];
  if (url) {
    a.href = comUtm(url); a.rel = "noopener";
    if (a.getAttribute("data-comprar")) a.textContent = a.getAttribute("data-comprar");
    a.addEventListener("click", function () { a.href = comUtm(url); evento("InitiateCheckout", chave); });
  }
  else if (a.hasAttribute("data-avise")) {
    a.href = "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(a.getAttribute("data-mensagem") || "Olá! Quero saber do lançamento do kit " + PRODUTO[chave][0]);
    a.target = "_blank"; a.rel = "noopener";
    a.textContent = a.getAttribute("data-avise") || "Avise-me no lançamento";
    a.addEventListener("click", function () { evento("Contact", chave); });
  }
  else if (chave.indexOf("cal27") === 0) { /* calendário: mantém a âncora da página até o link existir */ }
  else {
    a.href = a.closest("body").querySelector("#amostra") ? "#amostra" : "index.html#amostra";
    a.textContent = "Vendas abrem em breve · baixe a amostra grátis";
  }
});
// Página de produto: ViewContent do material da página.
var principal = document.querySelector("[data-produto]") || document.querySelector("[data-checkout]");
function medirProduto() {
  if (principal) evento("ViewContent", principal.getAttribute("data-produto") || principal.getAttribute("data-checkout"));
}
medirProduto();
document.addEventListener("acervo:pixel-aceito", medirProduto);
// Download da amostra grátis conta como Lead.
document.querySelectorAll('a[href$=".pdf"]').forEach(function (a) {
  a.addEventListener("click", function () { evento("Lead", null, { content_name: "Amostra grátis" }); });
});

// A altura da barra de compra varia conforme a tela e o conteúdo.
var contatoMovel = document.createElement("a");
contatoMovel.className = "contato-movel";
contatoMovel.href = "https://wa.me/" + WHATSAPP;
contatoMovel.target = "_blank";
contatoMovel.rel = "noopener";
contatoMovel.textContent = "WhatsApp";
document.body.appendChild(contatoMovel);
var barraCompra = document.querySelector(".barra-compra, .barra-fixa");
// Posição inicial já no carregamento; o observador acompanha as mudanças de altura depois.
if (barraCompra) contatoMovel.style.setProperty("--altura-compra", barraCompra.offsetHeight + "px");
if (barraCompra && window.ResizeObserver) {
  new ResizeObserver(function () {
    contatoMovel.style.setProperty("--altura-compra", barraCompra.offsetHeight + "px");
  }).observe(barraCompra);
}
