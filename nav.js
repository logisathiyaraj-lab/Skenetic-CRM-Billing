// Menu text paathu, correct page-ku link set pannum
(function () {
  var pages = {
    "home": "index.html",
    "features": "features.html",
    "crm": "crm.html",
    "billing": "billing.html",
    "how it works": "how-it-works.html",
    "pricing": "pricing.html",
    "faq": "faq.html",
    "contact us": "contact.html",
    "get started": "contact.html",
    "explore features": "features.html",
    "explore subscription plans": "pricing.html",
    "choose starter plan": "contact.html",
    "choose growth plan": "contact.html",
    "choose enterprise plan": "contact.html",
    "crm management": "crm.html",
    "lead management": "crm.html",
    "billing management": "billing.html",
    "invoice management": "billing.html"
  };

  // Sila files-la <head>-kulla extra menu irukku; athu rendu menu-va theriyama remove pannum
  if (document.querySelector("header nav")) {
    document.querySelectorAll("body > .menu, body > .right").forEach(function (el) {
      el.remove();
    });
  }

  document.querySelectorAll("a").forEach(function (link) {
    var text = link.textContent.replace("→", "").trim().toLowerCase();
    if (pages.hasOwnProperty(text)) link.setAttribute("href", pages[text]);
  });
})();s