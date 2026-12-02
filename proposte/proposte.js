// Interazioni delle tre proposte. Ogni blocco parte solo se la sua sezione è nella pagina.
(function () {
  const T = window.Tecniche;
  const fermo = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ===== A. Il campionario: strisce che si allargano al passaggio ===== */
  const campionario = document.querySelector(".campionario");
  if (campionario) {
    const conFoglio = !!document.getElementById("foglio-lav"); // pagina con la scheda che si apre sotto
    T.elenco.forEach(function (t, i) {
      const s = document.createElement("div");
      s.className = "striscia" + (i === 0 ? " aperta" : "");
      s.innerHTML = '<canvas aria-hidden="true"></canvas><span class="luce" aria-hidden="true"></span>' +
        (conFoglio ? '<span class="segno-lav" aria-hidden="true"></span><span class="linea-lav" aria-hidden="true"></span>' : '') +
        '<button type="button" ' + (conFoglio ? 'aria-expanded="false" aria-controls="foglio-lav" aria-label="' + t.nome + '. Apri la scheda"' : 'aria-expanded="' + (i === 0) + '"') + '><span class="striscia-nome">' + t.nome + '</span></button>' +
        '<div class="striscia-testo" aria-hidden="' + (i !== 0) + '"><p class="famiglia">' + t.famiglia + '</p><h2>' + t.nome + '</h2><p>' + t.testo + '</p><p class="adatto">' + t.adatto + '</p>' +
        (conFoglio ? '<p class="invito-lav"><span class="t-apri">Apri la scheda</span><span class="t-chiudi">Chiudi la scheda</span><span class="freccia" aria-hidden="true">&darr;</span></p>' : '') + '</div>';
      campionario.appendChild(s);
    });
    const strisce = Array.from(campionario.children);
    function apri(s) {
      strisce.forEach(function (x) { const si = x === s; x.classList.toggle("aperta", si); if (!conFoglio) x.querySelector("button").setAttribute("aria-expanded", String(si)); x.querySelector(".striscia-testo").setAttribute("aria-hidden", String(!si)); });
    }
    window.Campionario = { el: campionario, strisce: strisce, apri: apri };
    strisce.forEach(function (s) {
      s.addEventListener("pointerenter", function (e) { if (e.pointerType === "mouse" && !campionario.classList.contains("con-foglio")) apri(s); });
      s.addEventListener("click", function (e) {
        // con la scheda sotto, il clic sceglie la lavorazione: se ne occupa scheda.js
        if (conFoglio) { campionario.dispatchEvent(new CustomEvent("scelta", { detail: { i: strisce.indexOf(s), tastiera: e.detail === 0 } })); return; }
        apri(s);
        // telefono: il campione sopra si richiude e quello toccato scapperebbe fuori dallo schermo, quindi lo si riporta in vista
        if (window.innerWidth <= 896) {
          const chiuso = parseFloat(getComputedStyle(document.documentElement).fontSize) * 4.25;
          const barra = document.querySelector(".testata").offsetHeight;
          const y = campionario.getBoundingClientRect().top + window.scrollY + strisce.indexOf(s) * chiuso - barra;
          window.scrollTo({ top: y, behavior: fermo ? "auto" : "smooth" });
        }
      });
      s.querySelector("button").addEventListener("focus", function () { if (!campionario.classList.contains("con-foglio")) apri(s); });
      s.addEventListener("pointermove", function (e) {
        if (e.pointerType !== "mouse") return;
        const r = s.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
        s.style.setProperty("--x", x + "px"); s.style.setProperty("--y", y + "px");
        if (!fermo) { s.style.setProperty("--dx", ((x / r.width - .5) * -22).toFixed(1) + "px"); s.style.setProperty("--dy", ((y / r.height - .5) * -22).toFixed(1) + "px"); }
      });
      s.addEventListener("pointerleave", function () { s.style.setProperty("--dx", "0px"); s.style.setProperty("--dy", "0px"); });
    });
    function disegna() {
      const largo = window.innerWidth > 896;
      const giro = ++versione;
      function una(i) {
        if (giro !== versione || i >= strisce.length) return;
        // pagina caricata in una scheda nascosta: non ha ancora misure, si riprova
        if (!campionario.clientWidth || !campionario.clientHeight) { setTimeout(function () { una(i); }, 300); return; }
        const c = strisce[i].querySelector("canvas");
        // la tela ha la misura della striscia aperta, così allargandosi non va ridisegnata
        const w = largo ? Math.min(campionario.clientWidth * .6, 860) : campionario.clientWidth, h = largo ? campionario.clientHeight : 480;
        const q = T.adatta(c, w, h); c.style.width = w + "px"; c.style.height = h + "px";
        const g = c.getContext("2d"), colore = ["#46302F", "#2C2B33", "#3A352A", "#33343A", "#23262E", "#4A382D"][i];
        const cx = c.width * .5, cy = c.height * (largo ? .36 : .29);
        T.tessuto(g, c.width, c.height, colore, 6.5 * q);
        T.marchio(g, T.elenco[i].id, cx, cy, Math.min(c.width * .56, c.height * (largo ? .46 : .38)) * (!largo && T.elenco[i].id === "patch" ? .78 : 1), colore, 6.5 * q);
        T.ambiente(g, c.width, c.height, cx, cy);
        c.classList.add("pronta");
        setTimeout(function () { una(i + 1); }, 20); // un campione alla volta: la pagina resta reattiva
      }
      una(0);
    }
    let versione = 0;
    disegna();
    // su telefono la barra dell'indirizzo cambia l'altezza mentre si scorre: lì si ridisegna solo se cambia la larghezza
    let misure = [window.innerWidth, campionario.clientHeight];
    T.alRidimensionamento(function () {
      const ora = [window.innerWidth, campionario.clientHeight];
      if (ora[0] !== misure[0] || (ora[0] > 896 && ora[1] !== misure[1])) { misure = ora; disegna(); }
    });
  }

  /* ===== B. La lente: si sceglie la tecnica e si guarda da vicino sulla maglia ===== */
  const banco = document.querySelector(".banco");
  if (banco) {
    const base = banco.querySelector(".maglia"), lente = banco.querySelector(".lente"), area = banco.querySelector(".piano");
    const lista = banco.querySelector(".scelte"), scheda = banco.querySelector(".scheda");
    const LATO = 2200, ZOOM = 1; // la scena è disegnata grande: la lente la mostra a grandezza piena
    const scena = T.tela(LATO, LATO);
    let scelta = T.elenco[0].id, capo = "#2B1D20", px = .5, py = .42;
    // sagoma della maglietta su griglia 1000
    const MAGLIA = new Path2D("M360 96C395 150 605 150 640 96L790 140L955 300L852 420L765 352L772 925Q500 962 228 925L235 352L148 420L45 300L210 140Z");
    function componi() {
      const g = scena.getContext("2d"), k = LATO / 1000;
      g.clearRect(0, 0, LATO, LATO);
      g.save(); g.shadowColor = "rgba(0,0,0,.6)"; g.shadowBlur = 80; g.shadowOffsetY = 40; g.scale(k, k); g.fillStyle = capo; g.fill(MAGLIA); g.restore();
      const t = T.tela(LATO, LATO), tg = t.getContext("2d");
      T.tessuto(tg, LATO, LATO, capo, 9);
      T.marchio(tg, scelta, LATO * .5, LATO * .42, LATO * .27, capo, 9);
      // pieghe morbide del tessuto
      const pieghe = tg.createLinearGradient(0, 0, LATO, 0);
      [[0, .45], [.24, 0], [.34, .2], [.5, 0], [.68, .18], [.78, 0], [1, .45]].forEach(function (p) { pieghe.addColorStop(p[0], "rgba(0,0,0," + p[1] + ")"); });
      tg.fillStyle = pieghe; tg.fillRect(0, 0, LATO, LATO);
      g.save(); g.scale(k, k); g.clip(MAGLIA); g.setTransform(1, 0, 0, 1, 0, 0);
      g.save(); const c = new Path2D(); c.addPath(MAGLIA, new DOMMatrix([k, 0, 0, k, 0, 0])); g.clip(c); g.drawImage(t, 0, 0);
      g.restore(); g.restore();
      // colletto
      g.save(); g.scale(k, k); g.lineWidth = 16; g.strokeStyle = "rgba(0,0,0,.35)"; g.beginPath(); g.moveTo(364, 100); g.bezierCurveTo(400, 156, 600, 156, 636, 100); g.stroke();
      g.lineWidth = 3; g.setLineDash([7, 6]); g.strokeStyle = "rgba(255,255,255,.25)"; g.stroke(); g.restore();
    }
    function mostra() {
      const q = T.adatta(base, area.clientWidth, area.clientWidth);
      base.getContext("2d").drawImage(scena, 0, 0, base.width, base.height);
      const d = Math.min(300, area.clientWidth * .56);
      lente.style.width = lente.style.height = d + "px";
      T.adatta(lente, d, d); muovi();
      return q;
    }
    function muovi() {
      const d = parseFloat(lente.style.width), l = area.clientWidth, g = lente.getContext("2d");
      lente.style.transform = "translate(" + (px * l - d / 2) + "px," + (py * l - d / 2) + "px)";
      const lato = lente.width / ZOOM;
      g.fillStyle = "#120C0D"; g.fillRect(0, 0, lente.width, lente.height);
      g.drawImage(scena, px * LATO - lato / 2, py * LATO - lato / 2, lato, lato, 0, 0, lente.width, lente.height);
    }
    function punta(e) {
      const r = area.getBoundingClientRect();
      px = Math.max(.05, Math.min(.95, (e.clientX - r.left) / r.width));
      // col dito la lente sta sopra il punto toccato, così non la copri
      py = Math.max(.05, Math.min(.95, (e.clientY - r.top - (e.pointerType === "touch" ? 80 : 0)) / r.height));
      area.classList.add("attiva"); muovi();
    }
    area.addEventListener("pointermove", punta); area.addEventListener("pointerdown", punta);
    area.addEventListener("pointerleave", function (e) { if (e.pointerType === "mouse") area.classList.remove("attiva"); });
    area.addEventListener("focus", function () { area.classList.add("attiva"); muovi(); });
    area.addEventListener("blur", function () { area.classList.remove("attiva"); });
    area.addEventListener("keydown", function (e) {
      const p = { ArrowLeft: [-.03, 0], ArrowRight: [.03, 0], ArrowUp: [0, -.03], ArrowDown: [0, .03] }[e.key];
      if (!p) return; e.preventDefault();
      px = Math.max(.05, Math.min(.95, px + p[0])); py = Math.max(.05, Math.min(.95, py + p[1])); muovi();
    });
    function scegli(id) {
      if (id === scelta && scheda.firstChild) return;
      scelta = id; const t = T.elenco.find(function (x) { return x.id === id; });
      lista.querySelectorAll("button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.id === id)); });
      scheda.innerHTML = '<p class="famiglia">' + t.famiglia + '</p><h2>' + t.nome + '</h2><p>' + t.testo + '</p><p class="adatto">' + t.adatto + '</p>';
      componi(); mostra();
    }
    T.elenco.forEach(function (t) {
      const b = document.createElement("button"); b.type = "button"; b.dataset.id = t.id; b.textContent = t.nome;
      b.addEventListener("pointerenter", function (e) { if (e.pointerType === "mouse") scegli(t.id); });
      b.addEventListener("click", function () { scegli(t.id); });
      b.addEventListener("focus", function () { scegli(t.id); });
      lista.appendChild(b);
    });
    banco.querySelectorAll("[data-capo]").forEach(function (b) {
      b.style.background = b.dataset.capo;
      b.addEventListener("click", function () {
        capo = b.dataset.capo; banco.querySelectorAll("[data-capo]").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
        componi(); mostra();
      });
    });
    scegli(scelta); T.alRidimensionamento(mostra);
  }

  /* ===== C. Il telaio: il mouse è l'ago (o la racla) e il marchio compare dove passi ===== */
  const telaio = document.querySelector(".telaio");
  if (telaio) {
    const c = telaio.querySelector("canvas"), g = c.getContext("2d"), attrezzo = telaio.querySelector(".attrezzo");
    const lista = telaio.querySelector(".scelte"), scheda = telaio.querySelector(".scheda"), stato = telaio.querySelector(".stato");
    let scelta = T.elenco[0], q = 1, sfondo, finito, maschera, scoperto, ultimo = null, celle, totale, completo = false;
    function prepara() {
      q = T.adatta(c, telaio.clientWidth, telaio.querySelector(".piano").clientHeight);
      const w = c.width, h = c.height, lato = Math.min(w * .62, h * .62), cx = w / 2, cy = h * .46;
      sfondo = T.tela(w, h); T.tessuto(sfondo.getContext("2d"), w, h, "#241719", 7 * q);
      finito = T.tela(w, h); T.marchio(finito.getContext("2d"), scelta.id, cx, cy, lato, null, 7 * q);
      maschera = T.tela(w, h); scoperto = T.tela(w, h);
      // traccia chiara del disegno da seguire
      const s = sfondo.getContext("2d"); s.save(); s.translate(cx - lato / 2, cy - lato / 2); s.scale(lato / 256, lato / 256);
      s.setLineDash([3, 4]); s.lineWidth = 1; s.strokeStyle = "rgba(243,233,226,.5)";
      ["M32 32H176V68H68V176H32Z", "M224 224H80V188H188V80H224Z", "M104 104H152V152H104Z"].forEach(function (d) { s.stroke(new Path2D(d)); });
      s.restore();
      // celle da scoprire: solo quelle dove c'è disegno
      const dati = finito.getContext("2d").getImageData(0, 0, w, h).data, passo = Math.round(14 * q);
      celle = [];
      for (let y = passo / 2 | 0; y < h; y += passo) for (let x = passo / 2 | 0; x < w; x += passo) if (dati[(y * w + x) * 4 + 3] > 200) celle.push([x, y]);
      totale = celle.length; completo = false; ultimo = null; disegna(); avanza();
    }
    function disegna() {
      const s = scoperto.getContext("2d");
      s.globalCompositeOperation = "source-over"; s.clearRect(0, 0, c.width, c.height); s.drawImage(finito, 0, 0);
      if (!completo) { s.globalCompositeOperation = "destination-in"; s.drawImage(maschera, 0, 0); }
      g.clearRect(0, 0, c.width, c.height); g.drawImage(sfondo, 0, 0); g.drawImage(scoperto, 0, 0);
      // filo dall'angolo all'ago
      if (ultimo && !completo && scelta.famiglia === "Ricamo") {
        g.beginPath(); g.moveTo(c.width, 0); g.quadraticCurveTo(c.width * .75, ultimo[1] + 120 * q, ultimo[0], ultimo[1]);
        g.lineWidth = 2 * q; g.strokeStyle = "#D9A876"; g.stroke();
      }
    }
    function avanza() {
      const p = completo ? 100 : Math.round((1 - celle.length / Math.max(1, totale)) * 100);
      stato.textContent = completo ? "Fatto: ecco il risultato" : p ? p + "%" : (window.matchMedia("(hover: hover)").matches ? "Passa il mouse sul disegno" : "Trascina il dito sul disegno");
      telaio.style.setProperty("--fatto", p / 100);
    }
    function passa(x, y) {
      const m = maschera.getContext("2d"), r = (scelta.famiglia === "Ricamo" ? 26 : 44) * q, da = ultimo || [x, y];
      m.lineCap = "round"; m.lineJoin = "round"; m.lineWidth = r * 2; m.strokeStyle = "#000";
      m.beginPath(); m.moveTo(da[0], da[1]); m.lineTo(x + .1, y); m.stroke();
      const vx = x - da[0], vy = y - da[1], l = vx * vx + vy * vy || 1;
      celle = celle.filter(function (p) { const t = Math.max(0, Math.min(1, ((p[0] - da[0]) * vx + (p[1] - da[1]) * vy) / l)); return Math.hypot(p[0] - da[0] - t * vx, p[1] - da[1] - t * vy) > r; });
      ultimo = [x, y];
      if (!completo && celle.length < totale * .1) completo = true;
      disegna(); avanza();
    }
    const piano = telaio.querySelector(".piano");
    function evento(e) {
      const r = c.getBoundingClientRect();
      attrezzo.style.transform = "translate(" + (e.clientX - r.left) + "px," + (e.clientY - r.top) + "px)";
      piano.classList.add("attivo"); passa((e.clientX - r.left) * q, (e.clientY - r.top) * q);
    }
    piano.addEventListener("pointermove", evento); piano.addEventListener("pointerdown", evento);
    ["pointerleave", "pointercancel", "pointerup"].forEach(function (n) {
      piano.addEventListener(n, function (e) { if (n === "pointerup" && e.pointerType === "mouse") return; ultimo = null; piano.classList.remove("attivo"); disegna(); });
    });
    function scegli(t) {
      scelta = t; lista.querySelectorAll("button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.id === t.id)); });
      scheda.innerHTML = '<h2>' + t.nome + '</h2><p>' + t.testo + '</p><p class="adatto">' + t.adatto + '</p>';
      telaio.dataset.famiglia = t.famiglia; prepara();
    }
    T.elenco.forEach(function (t) {
      const b = document.createElement("button"); b.type = "button"; b.dataset.id = t.id;
      b.innerHTML = "<small>" + t.famiglia + "</small>" + t.nome;
      b.addEventListener("click", function () { scegli(t); }); lista.appendChild(b);
    });
    telaio.querySelector(".completa").addEventListener("click", function () { completo = true; disegna(); avanza(); });
    telaio.querySelector(".ricomincia").addEventListener("click", prepara);
    scegli(scelta);
    if (fermo) { completo = true; disegna(); avanza(); }
    let largo = telaio.clientWidth;
    T.alRidimensionamento(function () { if (telaio.clientWidth !== largo) { largo = telaio.clientWidth; prepara(); } });
  }
})();
