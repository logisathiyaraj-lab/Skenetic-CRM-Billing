// ella page-kum mobile design + menu button
(function () {
  var css = `
  .m-btn, .m-shade { display: none; }
  .m-side { display: contents; }
  .sk-foot { display: block; padding: 60px 43px 90px; background: #080d20; color: #94a3b8; font: 15px/1.8 'Poppins', Arial, sans-serif; text-align: left; }
  .sk-cols { display: flex; flex-wrap: wrap; gap: 40px; }
  .sk-cols > div { flex: 1 1 200px; }
  .sk-cols > .sk-about { flex: 2 1 300px; max-width: 540px; }
  .sk-brand { display: flex; align-items: center; gap: 16px; }
  .sk-brand img { width: 72px; height: 72px; border-radius: 8px; }
  .sk-foot b { display: block; color: #fff; }
  .sk-foot h4 { margin: 0 0 14px; color: #fff; font-size: 14px; }
  .sk-foot p { color: #94a3b8; }
  .sk-foot a { display: flex; align-items: flex-start; gap: 12px; margin-top: 8px; color: #94a3b8; text-decoration: none; }
  .sk-foot a svg { flex-shrink: 0; margin-top: 4px; }
  .sk-bottom { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 15px; margin-top: 50px; padding-top: 25px; border-top: 1px solid #1e293b; }
  .sk-bottom span:last-child { display: flex; gap: 30px; }
  @media (max-width: 900px) {
    * { box-sizing: border-box; }
    img { max-width: 100%; }
    body { font-size: 13px !important; }
    .header, .skh { flex-direction: row !important; flex-wrap: nowrap !important; align-items: center !important; justify-content: space-between !important; padding: 10px 15px !important; gap: 8px !important; }
    .logo img, img.logo, .skb img { width: 40px !important; height: 40px !important; }
    .brand b, .skb b, .logo h1 { font-size: 15px !important; }
    .brand small, .skb small, .logo p { font-size: 11px !important; }
    .m-btn { display: block; border: 0; background: none; color: #14243e; font-size: 26px; cursor: pointer; }
    .m-side { display: flex; flex-direction: column; position: fixed; top: 0; right: 0; bottom: 0; width: 250px; max-width: 80%; padding: 60px 15px 20px; overflow-y: auto; background: #fff; box-shadow: -4px 0 20px #0003; z-index: 1001; transform: translateX(100%); visibility: hidden; transition: 0.25s; }
    .m-open .m-side { transform: none; visibility: visible; }
    .m-open .m-shade { display: block; position: fixed; inset: 0; background: #0006; z-index: 1000; }
    .m-side > div { display: flex !important; flex-direction: column; align-items: stretch !important; gap: 4px !important; margin: 0 !important; }
    .m-side a { font-size: 14px !important; padding: 11px 12px !important; margin: 0 !important; text-align: left; }
    .m-close { position: absolute; top: 10px; right: 15px; border: 0; background: none; color: #14243e; font-size: 28px; cursor: pointer; }
    .sk-foot { padding: 30px 18px 90px; font-size: 12px; }
    .sk-cols { flex-direction: column; gap: 25px; }
    .sk-cols > div, .sk-cols > .sk-about { flex: none; }
    p, li, td, th, summary, .button, .btn { font-size: 13px !important; }
    h3 { font-size: 15px !important; }
    .price b { font-size: 28px !important; }
    .hero { padding: 30px 18px !important; margin: auto; }
    .hero h1 { font-size: 24px !important; }
    .content.wide, main { padding: 25px 15px !important; }
    h1 { font-size: 22px !important; }
    h2 { font-size: 18px !important; }
    .intro { font-size: 13px !important; margin-bottom: 25px !important; }
    .line, .crm, .grid, .steps { grid-template-columns: minmax(0, 1fr) !important; }
    .line.top, .arrow, .top::after { display: none !important; }
    .plans { padding: 25px 15px 90px !important; }
    .card { min-width: 0; }
    .plans .card { width: 100% !important; max-width: 420px; padding: 22px !important; }
    .box { width: 100%; }
    .table-box { overflow-x: auto; }
    input, select { max-width: 100%; }
    #faq, .cta { padding-left: 15px !important; padding-right: 15px !important; }
  }
  @media (min-width: 901px) { .m-close { display: none; } }`;
  var style = document.createElement("style");
  style.textContent = css;
  document.head.appendChild(style);

  // ella page-kum ore header, ore font
  var font = document.createElement("link");
  font.rel = "stylesheet";
  font.href = "https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap";
  document.head.appendChild(font);

  var same = document.createElement("style");
  same.textContent = `
  body, body * { font-family: 'Poppins', Arial, sans-serif !important; }
  body { margin: 0; }
  #site-header { position: sticky; top: 0; z-index: 100; background: #fff; border-bottom: 1px solid #e5e9f0; box-sizing: border-box; line-height: 1.4; }
  #site-header .brand { display: flex; align-items: center; gap: 12px; margin: 0; }
  #site-header .brand img { width: 44px; height: 44px; border-radius: 6px; object-fit: contain; }
  #site-header .brand b { display: block; font-size: 16px; font-weight: 600; color: #0f1b35; }
  #site-header .brand small { display: block; font-size: 12px; color: #64748b; }
  #site-header a { font-size: 14px; font-weight: 500; color: #334155; text-decoration: none; white-space: nowrap; border-radius: 6px; }
  #site-header a.active { background: #eaf1ff; color: #1660f0; }
  #site-header a.button { background: #1660f0; color: #fff; }
  @media (min-width: 901px) {
    #site-header { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; min-height: 72px; padding: 10px 36px; }
    #site-header .menu, #site-header .right { display: flex; flex-wrap: nowrap; align-items: center; gap: 4px; margin: 0; }
    #site-header .right { gap: 14px; }
    #site-header a { padding: 8px 9px; margin: 0; }
    #site-header a.button { padding: 9px 18px; }
    h1 { font-size: 30px !important; line-height: 1.25 !important; }
    .hero h1 { font-size: 40px !important; }
    h2 { font-size: 30px !important; line-height: 1.25 !important; }
    h3 { font-size: 16px !important; }
    .content p, .hero p, main p, .intro, .lead, .more p, details p, summary { font-size: 15px !important; }
    .label, .eyebrow { font-size: 12px !important; }
  }`;
  document.head.appendChild(same);

  var oldHeader = document.querySelector(".header, .skh");
  if (oldHeader) {
    var page = location.pathname.split("/").pop().replace(".html", "") || "index";
    var link = function (file, name) {
      return '<a href="' + file + '.html"' + (page === file ? ' class="active"' : '') + '>' + name + '</a>';
    };
    var top = document.createElement("div");
    top.id = "site-header";
    top.className = "header";
    top.innerHTML =
      '<div class="brand"><img src="skenetic-logo-blue.jpg" class="logo" alt="Logo"><div><b>Skenetic Digital</b><small>CRM &amp; Billing Platform</small></div></div>' +
      '<div class="menu">' + link("index", "Home") + link("features", "Features") + link("crm", "CRM") + link("billing", "Billing") + link("how-it-works", "How It Works") + link("pricing", "Pricing") + link("faq", "FAQ") + '</div>' +
      '<div class="right">' + link("contact", "Contact Us") + '<a class="button" href="contact.html">Get Started</a></div>';
    oldHeader.replaceWith(top);
  }

  // side bar menu
  var header = document.querySelector(".header, .skh");
  if (header) {
    var old = header.querySelector(".menu-btn");
    if (old) old.remove();

    function make(tag, name, text) {
      var el = document.createElement(tag);
      el.className = name;
      el.textContent = text;
      if (tag === "button") el.type = "button";
      return el;
    }

    var side = make("div", "m-side", "");
    Array.prototype.slice.call(header.children, 1).forEach(function (part) { side.appendChild(part); });

    var open = make("button", "m-btn", "☰");
    var close = make("button", "m-close", "×");
    var shade = make("div", "m-shade", "");
    open.setAttribute("aria-label", "Open menu");
    close.setAttribute("aria-label", "Close menu");
    open.onclick = function () { header.classList.add("m-open"); };
    close.onclick = shade.onclick = function () { header.classList.remove("m-open"); };

    side.appendChild(close);
    header.appendChild(open);
    header.appendChild(shade);
    header.appendChild(side);
  }

  // periya footer FAQ page-la mattum
  if (/faq(\.html)?$/.test(location.pathname)) {
  document.querySelectorAll("footer, .footer").forEach(function (f) { f.remove(); });
  var foot = document.createElement("div");
  foot.className = "sk-foot";
  foot.innerHTML =
    '<div class="sk-cols">' +
    '<div class="sk-about"><div class="sk-brand"><img src="skenetic-logo-blue.jpg" alt="Logo"><div><b>Skenetic Digital</b>CRM &amp; Billing Platform</div></div><p>An integrated CRM and Billing Management Software platform by Skenetic Digital, built to help growing businesses manage leads, customer relationships, follow-ups, invoicing, payments, and performance reports from one workspace.</p></div>' +
    '<div><h4>QUICK LINKS</h4><a href="index.html">Home</a><a href="index.html">About</a><a href="features.html">Features</a><a href="pricing.html">Pricing</a><a href="faq.html">FAQ</a></div>' +
    '<div><h4>SOFTWARE</h4><a href="crm.html">CRM Management</a><a href="crm.html">Lead Management</a><a href="billing.html">Billing Management</a><a href="billing.html">Invoice Management</a><a href="crm.html">Reports and Analytics</a></div>' +
    '<div><h4>CONTACT DETAILS</h4><b>Skenetic Digital</b>' +
    '<a href="mailto:skeneticdigital@gmail.com"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0ea5e9" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 5h18v14H3zM3 6l9 7 9-7"/></svg>skeneticdigital@gmail.com</a>' +
    '<a href="tel:+919080917850"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0ea5e9" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 3h4l2 5-3 2a12 12 0 006 6l2-3 5 2v4a2 2 0 01-2 2A16 16 0 013 5a2 2 0 012-2z"/></svg>+91 9080917850</a>' +
    '<a href="tel:+918300226818"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0ea5e9" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 3h4l2 5-3 2a12 12 0 006 6l2-3 5 2v4a2 2 0 01-2 2A16 16 0 013 5a2 2 0 012-2z"/></svg>+91 83002 26818</a>' +
    '<a href="https://wa.me/919080917850"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#25d366" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21l1.6-4.8A9 9 0 1112 21a9 9 0 01-4.3-1.1zM9 8c-1 3 4 8 7 7"/></svg>WhatsApp: +91 9080917850</a>' +
    '<a><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#f5b700" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-6-7-11a7 7 0 0114 0c0 5-7 11-7 11zM12 12a2 2 0 100-4 2 2 0 000 4z"/></svg>137/24 Bhagavathi Bhavanam, SBI Opposite, Srivilliputtur – 626125.</a></div></div>' +
    '<div class="sk-bottom"><span>© 2026 Skenetic Digital. All rights reserved.</span><span><a href="#">Privacy Policy</a><a href="#">Terms and Conditions</a></span></div>';
  document.body.appendChild(foot);
  }

  // computer-la WhatsApp Web neradiya open aaga
  if (!/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)) {
    document.querySelectorAll('a[href*="wa.me/9"]').forEach(function (a) {
      a.href = a.href.replace("wa.me/", "web.whatsapp.com/send?phone=").replace("?text=", "&text=");
    });
  }
})();
