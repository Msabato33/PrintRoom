// Pagina Abbigliamento: cliccando un campione si apre sotto la scheda della lavorazione, con un movimento verso il basso.
// In cima alla scheda resta una barra con le sei lavorazioni: si vede sempre quale si sta leggendo e si può passare a un'altra.
// Il campionario e i disegni li gestiscono proposte.js e tecniche.js; i testi sono in dettagli.js.
(function () {
  const C = window.Campionario, T = window.Tecniche, D = window.Dettagli;
  const foglio = document.getElementById("foglio-lav");
  if (!C || !D || !foglio) return;
  const campionario = C.el, strisce = C.strisce, interno = foglio.querySelector(".foglio-interno");
  const fermo = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const num = function (i) { return String(i + 1).padStart(2, "0"); };
  const lista = function (tag, voci, tipo) { return "<" + tag + (tipo ? ' class="elenco ' + tipo + '"' : "") + ">" + voci.map(function (v) { return "<li>" + v + "</li>"; }).join("") + "</" + tag + ">"; };

  interno.innerHTML =
    '<div class="barra-foglio"><div class="contenitore barra-dentro">' +
    '<div class="tab-foglio" role="tablist" aria-label="Lavorazioni"></div>' +
    '<button type="button" class="chiudi-foglio" aria-label="Chiudi la scheda"><span>Chiudi</span><i aria-hidden="true"></i></button>' +
    '</div></div><div class="contenitore"><div class="stage-foglio"></div></div>';
  const barra = interno.querySelector(".barra-foglio"), tabs = interno.querySelector(".tab-foglio");
  const stage = interno.querySelector(".stage-foglio"), chiudiBtn = interno.querySelector(".chiudi-foglio");
  const bottoni = [], pagine = [];

  function whatsapp(a) {
    // questi elementi nascono dopo script.js: si fa qui quello che lì si fa all'avvio
    if (typeof NUMERO_WHATSAPP !== "undefined" && NUMERO_WHATSAPP) {
      a.href = "https://wa.me/" + NUMERO_WHATSAPP + "?text=" + encodeURIComponent("Ciao, vorrei un preventivo per " + a.dataset.lav);
      a.target = "_blank"; a.rel = "noopener";
    } else {
      a.addEventListener("click", function (e) {
        e.preventDefault();
        if (typeof avvisoBozza === "function") avvisoBozza("Prototipo: il numero WhatsApp non c'è ancora. Nel sito vero questo pulsante apre la chat con il messaggio già scritto");
      });
    }
  }

  T.elenco.forEach(function (t, i) {
    const d = D[t.id];
    const b = document.createElement("button");
    b.type = "button"; b.setAttribute("role", "tab"); b.id = "tf-" + t.id; b.setAttribute("aria-controls", "pf-" + t.id);
    b.setAttribute("aria-selected", "false"); b.tabIndex = i === 0 ? 0 : -1;
    b.innerHTML = '<span class="n">' + num(i) + '</span><span class="nome">' + t.nome + '</span>';
    tabs.appendChild(b); bottoni.push(b);
    const p = document.createElement("div");
    p.className = "pagina-foglio"; p.id = "pf-" + t.id; p.setAttribute("role", "tabpanel"); p.setAttribute("aria-labelledby", "tf-" + t.id);
    p.innerHTML =
      '<div class="intro-foglio"><h2 class="nome-foglio">' + t.nome + '</h2></div>' +
      '<div class="corpo-foglio">' +
      '<div class="col-a">' +
      '<div class="voce-tec"><h3>Aspetto e tatto</h3><dl class="scheda-tec"><div><dt>Aspetto</dt><dd>' + d.aspetto + '</dd></div><div><dt>Tatto</dt><dd>' + d.tatto + '</dd></div></dl></div>' +
      '<div class="voce-tec"><h3>Lavaggi</h3><dl class="scheda-tec"><div><dt>Tenuta</dt><dd>' + d.lavaggi + '</dd></div></dl></div></div>' +
      '<div class="col-b">' +
      '<div class="voce-tec"><h3>Dove rende meglio</h3>' + lista("ul", d.rende, "si") + '</div>' +
      '<div class="voce-tec"><h3>Meno adatto</h3>' + lista("ul", d.evita, "no") + '</div></div></div>' +
      '<div class="piede-foglio"><p class="nota-conferma"><mark class="da-confermare">' + window.DA_CONFERMARE + '</mark></p>' +
      '<a class="bottone vetro" href="#" data-whatsapp data-lav="' + t.nome.toLowerCase() + '">Scrivici su WhatsApp per questa lavorazione</a></div>';
    stage.appendChild(p); pagine.push(p);
    whatsapp(p.querySelector("[data-whatsapp]"));
  });

  let scelta = -1, anim = 0;
  const testata = document.querySelector(".testata");
  const altezzaBarra = function () { return testata ? testata.offsetHeight : 0; };

  // Scorrimento controllato: stessa durata e stessa curva dell'apertura, e il punto d'arrivo si ricalcola a ogni passo
  // perché la pagina cresce mentre scorre. Se l'utente tocca la rotella, lo schermo o la tastiera, si ferma.
  function vaiA(calcola, durata) {
    const v = ++anim, y0 = window.scrollY, t0 = performance.now();
    if (fermo) { window.scrollTo({ top: calcola(), behavior: "instant" }); return; }
    (function passo(t) {
      if (v !== anim) return;
      const p = Math.min(1, (t - t0) / durata), e = 1 - Math.pow(1 - p, 4);
      window.scrollTo({ top: y0 + (calcola() - y0) * e, behavior: "instant" });
      if (p < 1) requestAnimationFrame(passo);
    })(t0);
  }
  // l'utente prende il controllo: rotella, dito, o tasti di scorrimento (non Esc né le frecce delle tab, che servono alla scheda)
  ["wheel", "touchstart"].forEach(function (ev) { window.addEventListener(ev, function () { anim++; }, { passive: true }); });
  window.addEventListener("keydown", function (e) {
    if (!e.defaultPrevented && ["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "].indexOf(e.key) >= 0) anim++;
  });

  function segnaStrisce(i) {
    strisce.forEach(function (s, k) {
      const si = k === i, b = s.querySelector("button");
      s.classList.toggle("scelta", si);
      b.setAttribute("aria-expanded", String(si));
      b.setAttribute("aria-label", T.elenco[k].nome + (si ? ". Chiudi la scheda" : ". Apri la scheda"));
    });
  }
  function segnaTab(i) {
    bottoni.forEach(function (b, k) { b.setAttribute("aria-selected", String(k === i)); b.tabIndex = k === i || (i < 0 && k === 0) ? 0 : -1; });
    if (i >= 0) tabs.scrollTo({ left: bottoni[i].offsetLeft - (tabs.clientWidth - bottoni[i].offsetWidth) / 2, behavior: fermo ? "auto" : "smooth" });
  }

  function scegli(i, tastiera) {
    if (i === scelta) { chiudi(true); return; }
    const primaVolta = scelta < 0, vecchia = scelta, nuova = pagine[i];
    scelta = i;
    campionario.classList.add("con-foglio");
    C.apri(strisce[i]);
    segnaStrisce(i); segnaTab(i);
    if (primaVolta) {
      nuova.classList.add("attiva");
      foglio.classList.add("aperto");
      vaiA(function () { return foglio.getBoundingClientRect().top + window.scrollY - altezzaBarra() - 4; }, 800);
    } else {
      // il passaggio fra due lavorazioni: la vecchia scende e sfuma, la nuova arriva da sopra e lo spazio si adatta senza salti
      const h0 = stage.offsetHeight, v = pagine[vecchia];
      v.classList.remove("attiva"); v.classList.add("esce");
      setTimeout(function () { v.classList.remove("esce"); }, fermo ? 0 : 320);
      nuova.classList.add("attiva");
      stage.style.height = "";
      const h1 = stage.offsetHeight;
      if (!fermo && h0 !== h1) {
        stage.style.height = h0 + "px"; void stage.offsetHeight; stage.style.height = h1 + "px";
        setTimeout(function () { stage.style.height = ""; }, 700);
      }
      const limite = altezzaBarra() + barra.offsetHeight;
      if (stage.getBoundingClientRect().top < limite) vaiA(function () { return stage.getBoundingClientRect().top + window.scrollY - limite - 12; }, 600);
    }
    if (tastiera) setTimeout(function () { bottoni[i].focus({ preventScroll: true }); }, 80);
  }

  function chiudi(torna) {
    if (scelta < 0) return;
    const i = scelta;
    scelta = -1;
    foglio.classList.remove("aperto");
    campionario.classList.remove("con-foglio");
    segnaStrisce(-1); segnaTab(-1);
    setTimeout(function () { if (scelta < 0) pagine.forEach(function (p) { p.classList.remove("attiva", "esce"); }); }, fermo ? 0 : 850);
    if (torna) strisce[i].querySelector("button").focus({ preventScroll: true });
    if (campionario.getBoundingClientRect().top < altezzaBarra()) vaiA(function () { return campionario.getBoundingClientRect().top + window.scrollY - altezzaBarra() - 8; }, 800);
  }

  campionario.addEventListener("scelta", function (e) { scegli(e.detail.i, e.detail.tastiera); });
  tabs.addEventListener("click", function (e) { const b = e.target.closest("button"); if (b) { const j = bottoni.indexOf(b); if (j !== scelta) scegli(j); } });
  tabs.addEventListener("keydown", function (e) {
    const i = bottoni.indexOf(document.activeElement);
    if (i < 0 || ["ArrowRight", "ArrowLeft", "Home", "End"].indexOf(e.key) < 0) return;
    e.preventDefault();
    const j = e.key === "Home" ? 0 : e.key === "End" ? bottoni.length - 1 : (i + (e.key === "ArrowRight" ? 1 : -1) + bottoni.length) % bottoni.length;
    scegli(j, true);
  });
  chiudiBtn.addEventListener("click", function () { chiudi(true); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && scelta >= 0 && (foglio.contains(document.activeElement) || campionario.contains(document.activeElement))) chiudi(true);
  });
})();
