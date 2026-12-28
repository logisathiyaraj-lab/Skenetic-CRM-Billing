// ella page-kum mobile design + menu button
(function () {
  var css = `
  .m-btn { display: none; border: 0; background: none; color: #14243e; font-size: 28px; cursor: pointer; margin-left: auto; padding: 4px 8px; }
  @media (max-width: 900px) {
    * { box-sizing: border-box; }
    img { max-width: 100%; }
    .header, .skh { flex-direction: row !important; flex-wrap: wrap !important; align-items: center !important; padding: 10px 15px !important; gap: 8px !important; }
    .m-btn { display: block; }
    .m-menu { display: none !important; }
    .m-open .m-menu { display: flex !important; flex-direction: column; align-items: stretch !important; width: 100%; margin: 0 !important; }
    .m-menu a { text-align: center; font-size: 16px !important; padding: 12px !important; }
    .hero { padding: 30px 18px !important; margin: auto; }
    .hero h1 { font-size: 30px !important; }
    .content.wide, main { padding: 25px 15px !important; }
    h1 { font-size: 26px !important; }
    h2 { font-size: 22px; }
    .intro { font-size: 16px !important; margin-bottom: 25px !important; }
    .line, .crm, .grid, .steps { grid-template-columns: minmax(0, 1fr) !important; }
    .line.top, .arrow, .top::after { display: none !important; }
    .plans { padding: 25px 15px 90px !important; }
    .card { min-width: 0; }
    .plans .card { width: 100% !important; max-width: 420px; padding: 22px !important; }
    .box { width: 100%; }
    .table-box { overflow-x: auto; }
    input, select { max-width: 100%; }
    #faq, .cta { padding-left: 15px !important; padding-right: 15px !important; }
  }`;
  var style = document.createElement("style");
  style.textContent = css;
  document.head.appendChild(style);

  // menu button (already irundha thirumba podathu)
  var header = document.querySelector(".header, .skh");
  if (header && !header.querySelector(".menu-btn, .m-btn")) {
    var parts = Array.prototype.slice.call(header.children, 1);
    parts.forEach(function (part) { part.classList.add("m-menu"); });
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "m-btn";
    btn.textContent = "☰";
    btn.setAttribute("aria-label", "Menu");
    btn.onclick = function () { header.classList.toggle("m-open"); };
    header.insertBefore(btn, header.children[1] || null);
  }

  // computer-la WhatsApp Web neradiya open aaga
  if (!/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)) {
    document.querySelectorAll('a[href*="wa.me/9"]').forEach(function (a) {
      a.href = a.href.replace("wa.me/", "web.whatsapp.com/send?phone=").replace("?text=", "&text=");
    });
  }
})();