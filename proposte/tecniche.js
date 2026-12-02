// Lavorazioni della pagina Abbigliamento disegnate su canvas, senza foto né librerie.
// Ogni punto dell'immagine ha un'altezza e un colore: la luce (da in alto a sinistra) si calcola dal rilievo,
// così maglia, fili e inchiostri hanno ombre e riflessi veri.
// Restano simulazioni: sul sito vero servono le macro dei lavori veri, e l'elenco va confermato dallo zio.
(function () {
  const TECNICHE = [
    { id: "ricamo", nome: "Ricamo piatto", famiglia: "Ricamo", testo: "Filo cucito direttamente nel capo, compatto e opaco o lucido secondo il filato", adatto: "Loghi sul petto, polo, felpe, cappellini" },
    { id: "ricamo3d", nome: "Ricamo 3D", famiglia: "Ricamo", testo: "Un'imbottitura sotto il filo alza il disegno dal tessuto", adatto: "Lettere e simboli semplici, soprattutto sui cappellini" },
    { id: "patch", nome: "Patch ricamata", famiglia: "Ricamo", testo: "Il marchio si ricama a parte su una toppa con bordo, poi si applica al capo", adatto: "Giacche, capi da lavoro, linee con etichetta in vista" },
    { id: "serigrafia", nome: "Serigrafia", famiglia: "Stampa", testo: "L'inchiostro passa attraverso un telaio, un colore alla volta: tinte piene e nette", adatto: "Tirature più alte con pochi colori" },
    { id: "dtf", nome: "Stampa DTF", famiglia: "Stampa", testo: "Il disegno si stampa su una pellicola e si trasferisce a caldo sul capo, sfumature comprese", adatto: "Molti colori, anche in pochi pezzi" },
    { id: "dtg", nome: "Stampa diretta", famiglia: "Stampa", testo: "L'inchiostro va dritto nella fibra, come una stampante per tessuti: tocco morbido", adatto: "Immagini e sfumature su cotone" }
  ];

  function tela(w, h) { const c = document.createElement("canvas"); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); return c; }
  const limita = function (v) { return v < 0 ? 0 : v > 1 ? 1 : v; };
  const dolce = function (v) { v = limita(v); return v * v * (3 - 2 * v); };
  const esa = function (c) { return [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)]; };

  // Rumore ripetibile: il disegno è uguale a ogni ridisegno
  const R = new Float32Array(65536);
  (function () { let s = 20261201; for (let i = 0; i < R.length; i++) { s = (s * 16807) % 2147483647; R[i] = s / 2147483647; } })();
  const caso = function (i, j) { return R[((i & 255) << 8) | (j & 255)]; };
  function rumore(x, y) {
    const i = Math.floor(x), j = Math.floor(y), fx = x - i, fy = y - j, u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy);
    const a = caso(i, j), b = caso(i + 1, j), c = caso(i, j + 1), d = caso(i + 1, j + 1);
    return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
  }

  // Luce da in alto a sinistra; H è la direzione del riflesso per chi guarda di fronte
  const L = (function () { const v = [-.5, -.62, .6], m = Math.hypot(v[0], v[1], v[2]); return [v[0] / m, v[1] / m, v[2] / m]; })();
  const H = (function () { const v = [L[0], L[1], L[2] + 1], m = Math.hypot(v[0], v[1], v[2]); return [v[0] / m, v[1] / m, v[2] / m]; })();

  /* ===== Tessuto: maglia jersey, colonne di anelli a V fatte di fibre ===== */
  const trame = {};
  function trama(passo) {
    const cw = Math.max(6, Math.round(passo * 1.75)), ch = Math.max(5, Math.round(passo * 1.35));
    const chiave = cw + "x" + ch;
    if (trame[chiave]) return trame[chiave];
    const nc = Math.ceil(336 / cw), nr = Math.ceil(336 / ch), W = nc * cw, A = nr * ch;
    const alt = new Float32Array(W * A), tono = new Float32Array(W * A);
    const La = ch * .86, Wa = cw * .25, ang = Math.atan2(cw * .34, ch);
    for (let y = 0; y < A; y++) for (let x = 0; x < W; x++) {
      // piccola ondulazione: la maglia vera non è mai perfettamente dritta
      const xx = x + (rumore(x / (cw * 3), y / (ch * 3)) - .5) * cw * .12;
      const col = Math.floor(xx / cw), u = xx / cw - col, riga = Math.floor(y / ch), v = y / ch - riga;
      let h = 0, t = .9;
      for (let lato = -1; lato <= 1; lato += 2) for (let k = -1; k <= 1; k++) {
        const dx = (u - (.5 + lato * .23)) * cw, dy = (v - .5 - k) * ch;
        const s = Math.sin(-lato * ang), c = Math.cos(ang);
        const lungo = dx * s + dy * c, largo = dx * c - dy * s;
        const e = (lungo / La) * (lungo / La) + (largo / Wa) * (largo / Wa);
        if (e >= 1) continue;
        const cc = ((col % nc) + nc) % nc, rr = (((riga + k) % nr) + nr) % nr, id = cc * 7 + rr * 13 + lato * 3;
        const fibra = rumore(largo / Math.max(1.1, cw * .085) + id * 5.3, lungo / (ch * .3) + id * 1.7) - .5;
        const hh = Math.sqrt(1 - e) * (.88 + .12 * lungo / La) + fibra * .22;
        if (hh > h) { h = hh; t = 1 + fibra * .24 + (caso(id, 91) - .5) * .13; }
      }
      const i = y * W + x, pelo = rumore(x * .9, y * .9) - .5;
      alt[i] = (h + pelo * .09) * passo * .62;
      tono[i] = (t + pelo * .09) * (.62 + .38 * limita(h * 1.35));
    }
    return (trame[chiave] = { W: W, A: A, alt: alt, tono: tono });
  }

  const campioni = {};
  function campione(colore, passo) {
    const t = trama(passo), chiave = colore + t.W + "x" + t.A;
    if (campioni[chiave]) return campioni[chiave];
    const c = tela(t.W, t.A), g = c.getContext("2d"), img = g.createImageData(t.W, t.A), d = img.data, base = esa(colore);
    for (let y = 0; y < t.A; y++) for (let x = 0; x < t.W; x++) {
      const i = y * t.W + x;
      const px = -(t.alt[y * t.W + (x + 1) % t.W] - t.alt[y * t.W + (x + t.W - 1) % t.W]) / 2;
      const py = -(t.alt[((y + 1) % t.A) * t.W + x] - t.alt[((y + t.A - 1) % t.A) * t.W + x]) / 2;
      const luce = (px * L[0] + py * L[1] + L[2]) / Math.sqrt(px * px + py * py + 1);
      const f = .42 + .95 * Math.max(0, luce), alza = (luce - L[2]) * 26 + (t.tono[i] - .85) * 12; // sui capi scuri serve anche una spinta additiva
      for (let k = 0; k < 3; k++) d[i * 4 + k] = base[k] * f * t.tono[i] * 1.08 + alza;
      d[i * 4 + 3] = 255;
    }
    g.putImageData(img, 0, 0);
    return (campioni[chiave] = c);
  }
  function tessuto(ctx, w, h, colore, passo) {
    if (colore.charAt(0) !== "#") return;
    ctx.fillStyle = ctx.createPattern(campione(colore, passo), "repeat"); ctx.fillRect(0, 0, w, h);
  }

  /* ===== Il marchio: simbolo provvisorio (bozza logo v4 c1), griglia 256 ===== */
  // distanza da un rettangolo (negativa dentro)
  function rett(x, y, r) {
    const qx = Math.max(r[0] - x, x - r[2]), qy = Math.max(r[1] - y, y - r[3]);
    return qx > 0 && qy > 0 ? Math.hypot(qx, qy) : Math.max(qx, qy);
  }
  // ogni parte è fatta di barre; dir = direzione dei punti di ricamo, di traverso alla barra
  const PARTI = [
    { filo: "chiaro", barre: [{ r: [32, 32, 176, 68], dir: [.1, 1], se: function (x, y) { return x >= y; } }, { r: [32, 32, 68, 176], dir: [1, .1], se: function (x, y) { return x < y; } }] },
    { filo: "accento", barre: [{ r: [80, 188, 224, 224], dir: [-.1, 1], se: function (x, y) { return y >= x; } }, { r: [188, 80, 224, 224], dir: [1, -.1], se: function (x, y) { return y < x; } }] },
    { filo: "chiaro", barre: [{ r: [104, 104, 152, 152], dir: [.72, -.7], se: function () { return true; } }] }
  ];
  const FILI = { chiaro: [232, 222, 208], accento: [208, 146, 84] };
  const INCHIOSTRI = { chiaro: [236, 225, 212], accento: [222, 150, 70] };
  const SFUMA = { dtf: [[0, [255, 222, 170]], [.38, [240, 140, 62]], [.68, [190, 52, 82]], [1, [96, 56, 150]]], dtg: [[0, [240, 205, 158]], [.5, [208, 108, 70]], [1, [126, 60, 96]]] };
  function sfuma(punti, p) {
    p = limita(p);
    for (let i = 1; i < punti.length; i++) if (p <= punti[i][0]) {
      const a = punti[i - 1], b = punti[i], f = (p - a[0]) / (b[0] - a[0]);
      return [a[1][0] + (b[1][0] - a[1][0]) * f, a[1][1] + (b[1][1] - a[1][1]) * f, a[1][2] + (b[1][2] - a[1][2]) * f];
    }
    return punti[punti.length - 1][1];
  }

  // Disegna il marchio nella tecnica scelta sopra quello che c'è già. cx, cy = centro; lato = grandezza del simbolo
  function marchio(ctx, tecnica, cx, cy, lato, capo, passo) {
    const k = lato / 256, ricamato = tecnica === "ricamo" || tecnica === "ricamo3d" || tecnica === "patch";
    const m = lato * (tecnica === "patch" ? .34 : .2);
    const x0 = Math.floor(cx - lato / 2 - m), y0 = Math.floor(cy - lato / 2 - m);
    const W = Math.ceil(lato + m * 2), A = W, n = W * A;
    const alt = new Float32Array(n), col = new Float32Array(n * 3), cop = new Float32Array(n), ombra = new Float32Array(n);
    const tx = new Float32Array(n), ty = new Float32Array(n), tz = new Float32Array(n), lucido = new Float32Array(n), tipo = new Uint8Array(n);
    const t = trama(passo), base = esa(capo || "#241719");
    const filo = Math.max(1.7, lato / (tecnica === "ricamo3d" ? 96 : 108));
    const spesso = tecnica === "ricamo3d" ? lato * .055 : filo * 1.7;
    const lontano = filo * (tecnica === "ricamo3d" ? 5.5 : 2.6);

    function metti(i, h, rgb, alfa) { alt[i] = h; col[i * 3] = rgb[0]; col[i * 3 + 1] = rgb[1]; col[i * 3 + 2] = rgb[2]; cop[i] = alfa; }

    // Un punto di raso: fili affiancati che attraversano la barra e girano giù sui bordi
    function raso(i, X, Y, barra, dentro, rgb, rilievo, base_h) {
      const m2 = Math.hypot(barra.dir[0], barra.dir[1]), dx = barra.dir[0] / m2, dy = barra.dir[1] / m2;
      const r = barra.r, orizz = Math.abs(dy) > Math.abs(dx), quadro = (r[2] - r[0]) < 60 && (r[3] - r[1]) < 60;
      const ss = (X * -dy + Y * dx) * k / filo, tt = (X * dx + Y * dy) * k;
      const num = Math.floor(ss), f = ss - num;
      const tondo = Math.sqrt(Math.max(0, 1 - (2 * f - 1) * (2 * f - 1) * .94));
      let p = quadro ? limita(((X - 128) * dx + (Y - 128) * dy) / 56 + .5) : limita(orizz ? (Y - r[1]) / (r[3] - r[1]) : (X - r[0]) / (r[2] - r[0]));
      const arco = Math.pow(Math.max(0, Math.sin(Math.PI * (.015 + p * .97))), tecnica === "ricamo3d" ? .62 : .34);
      const capi = dolce(dentro / (filo * (tecnica === "ricamo3d" ? 2.6 : 1.1)));
      const tono = 1 + (caso(num, 17) - .5) * .13 + (rumore(ss * 3.1, tt / (filo * 5)) - .5) * .17 + Math.sin(tt / filo * 1.9 + f * 5.5 + num * 2.3) * .035;
      const ao = (.6 + .4 * tondo) * (.7 + .3 * capi);
      metti(i, base_h + rilievo * arco * capi + filo * .62 * tondo * (.4 + .6 * capi), [rgb[0] * tono * ao, rgb[1] * tono * ao, rgb[2] * tono * ao], 1);
      const pend = Math.cos(Math.PI * p) * (tecnica === "ricamo3d" ? 1.1 : .5) + (rumore(num * 3.7, tt / (filo * 9)) - .5) * .3;
      const mt = Math.hypot(1, pend);
      tx[i] = dx / mt; ty[i] = dy / mt; tz[i] = pend / mt; lucido[i] = 74 * tondo * capi; tipo[i] = 1;
    }

    const lp = [128 - 171, 128 - 171, 128 + 171, 128 + 171], rag = 52, bordo = 17; // toppa: rettangolo smussato
    function toppa(X, Y) {
      const qx = Math.abs(X - 128) - ((lp[2] - lp[0]) / 2 - rag), qy = Math.abs(Y - 128) - ((lp[3] - lp[1]) / 2 - rag);
      return Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - rag;
    }
    function distanza(X, Y) { // dal simbolo, in punti griglia
      let min = 1e9, quale = 0;
      for (let p = 0; p < PARTI.length; p++) for (let b = 0; b < PARTI[p].barre.length; b++) { const d = rett(X, Y, PARTI[p].barre[b].r); if (d < min) { min = d; quale = p; } }
      return [min, quale];
    }

    for (let y = 0; y < A; y++) for (let x = 0; x < W; x++) {
      const i = y * W + x, gx = x0 + x, gy = y0 + y;
      const X = (gx - cx) / k + 128, Y = (gy - cy) / k + 128;
      const it = ((gy % t.A + t.A) % t.A) * t.W + ((gx % t.W + t.W) % t.W), th = t.alt[it], tt = t.tono[it];
      const dp = distanza(X, Y), parte = PARTI[dp[1]];
      let d = dp[0] * k; // in pixel
      const barra = parte.barre.length > 1 && parte.barre[1].se(X, Y) ? parte.barre[1] : parte.barre[0];

      if (tecnica === "patch") {
        const dt = toppa(X, Y) * k;
        ombra[i] = .62 * (1 - dolce((toppa(X - 7 / 1, Y - 11) * k + filo) / (filo * 8)));
        if (dt < .5) {
          const dentroT = -dt;
          if (dentroT < bordo * k) { // bordo a punto fitto, fili perpendicolari al perimetro
            const qx = Math.abs(X - 128) - (171 - rag), qy = Math.abs(Y - 128) - (171 - rag), angolo = qx > 0 && qy > 0;
            let nx, ny, u;
            if (angolo) { const a = Math.atan2(qy, qx); nx = Math.cos(a) * Math.sign(X - 128); ny = Math.sin(a) * Math.sign(Y - 128); u = a * (rag - bordo / 2) + (X > 128 ? 900 : 300) + (Y > 128 ? 200 : 0); }
            else if (qx > qy) { nx = Math.sign(X - 128); ny = 0; u = Y; } else { nx = 0; ny = Math.sign(Y - 128); u = X; }
            const ss = u * k / (filo * .95), num = Math.floor(ss), f = ss - num, tondo = Math.sqrt(Math.max(0, 1 - (2 * f - 1) * (2 * f - 1) * .94));
            const p = limita(dentroT / (bordo * k)), arco = Math.pow(Math.max(0, Math.sin(Math.PI * (.04 + p * .92))), .55);
            const tono = (1 + (caso(num, 41) - .5) * .16 + (rumore(ss * 3, dentroT / (filo * 3)) - .5) * .15) * (.58 + .42 * tondo) * (.72 + .28 * arco);
            metti(i, filo * 1.2 + filo * 2.6 * arco + filo * .6 * tondo, [196 * tono, 148 * tono, 100 * tono], limita(.5 - dt));
            const pend = Math.cos(Math.PI * p) * -.8, mt = Math.hypot(1, pend);
            tx[i] = nx / mt; ty[i] = ny / mt; tz[i] = pend / mt; lucido[i] = 66 * tondo; tipo[i] = 1;
          } else { // fondo in twill diagonale
            const s1 = (X + Y) * k / (filo * 1.7), f = s1 - Math.floor(s1), tondo = Math.sin(Math.PI * f);
            const grana = rumore((X - Y) * k / (filo * 1.6), s1 * 2.6) - .5, tono = (.74 + .26 * tondo) * (1 + grana * .34);
            metti(i, filo * 1.5 + filo * .55 * tondo + grana * filo * .3, [100 * tono, 30 * tono, 43 * tono], 1);
          }
          if (d < filo * 2.2 && d > 0) { const o = .5 * (1 - d / (filo * 2.2)); col[i * 3] *= 1 - o; col[i * 3 + 1] *= 1 - o; col[i * 3 + 2] *= 1 - o; }
          const num2 = Math.floor((X * -barra.dir[1] + Y * barra.dir[0]) * k / filo);
          d += (caso(num2, 5) - .5) * filo * .5;
          if (d < .5) { const fondo = [col[i * 3], col[i * 3 + 1], col[i * 3 + 2]], a = limita(.5 - d);
            raso(i, X, Y, barra, -d, FILI[parte.filo], filo * 1.5, filo * 2);
            for (let c = 0; c < 3; c++) col[i * 3 + c] = col[i * 3 + c] * a + fondo[c] * (1 - a);
          }
        } else { alt[i] = th; }
        continue;
      }

      if (ricamato) {
        const m2 = Math.hypot(barra.dir[0], barra.dir[1]), num = Math.floor((X * -barra.dir[1] + Y * barra.dir[0]) / m2 * k / filo);
        d += (caso(num, 5) - .5) * filo * .85 + (rumore(gx * .45, gy * .45) - .5) * 1.3; // le teste dei punti non sono mai allineate
        const spost = tecnica === "ricamo3d" ? lato * .032 : filo * 1.1;
        const dOmbra = distanza(X - spost / k * .75, Y - spost / k)[0] * k;
        ombra[i] = Math.max((tecnica === "ricamo3d" ? .72 : .55) * (1 - dolce((dOmbra + filo) / lontano)), .42 * (1 - dolce(d / (filo * 2.4))));
        if (d < .5) raso(i, X, Y, barra, -d, FILI[parte.filo], spesso, filo * .5);
        else alt[i] = th;
        continue;
      }

      // stampe
      const sbava = tecnica === "dtg" ? (rumore(gx / 2.2, gy / 2.2) - .5) * 3.2 : tecnica === "serigrafia" ? (rumore(gx / 3, gy / 3) - .5) * 1.5 : 0;
      d += sbava;
      ombra[i] = (tecnica === "dtf" ? .42 : tecnica === "serigrafia" ? .24 : 0) * (1 - dolce((distanza(X - 3 / k, Y - 4 / k)[0] * k) / 6));
      alt[i] = th;
      if (d >= .7) continue;
      const alfa = limita(.5 - d), diag = (X + Y - 64) / 384;
      if (tecnica === "serigrafia") { // inchiostro coprente: segue la maglia e nelle valli si assottiglia
        const ink = INCHIOSTRI[parte.filo], grana = rumore(gx * .55, gy * .55) - .5;
        const passa = limita((.66 - tt) * 1.7 + grana * .5), tono = 1 + grana * .09 + (tt - .85) * .14;
        metti(i, th * .55 + 2.2 * dolce(-d / 3) + grana * .9, [ink[0] * tono * (1 - passa * .45) + base[0] * passa * .45, ink[1] * tono * (1 - passa * .45) + base[1] * passa * .45, ink[2] * tono * (1 - passa * .45) + base[2] * passa * .45], alfa);
        lucido[i] = 20; tipo[i] = 2;
      } else if (tecnica === "dtf") { // pellicola liscia e leggermente lucida, a buccia d'arancia
        const c = sfuma(SFUMA.dtf, diag), buccia = rumore(gx / 2.6, gy / 2.6) - .5;
        const riflesso = Math.pow(Math.max(0, 1 - Math.abs(diag - .44 + (Y - X) * .00012) * 7), 2) * 46;
        metti(i, th * .14 + 3.4 * dolce(-d / 4.5) + buccia * 1.1, [c[0] + riflesso, c[1] + riflesso, c[2] + riflesso], alfa);
        lucido[i] = 120; tipo[i] = 3;
      } else { // dtg: tinge la fibra, il rilievo resta quello della maglia
        const c = sfuma(SFUMA.dtg, diag), assorbe = limita(.55 + (tt - .6) * .95 + (rumore(gx * .8, gy * .8) - .5) * .35);
        const tono = .5 + .6 * tt;
        metti(i, th, [(c[0] * assorbe + base[0] * (1 - assorbe)) * tono, (c[1] * assorbe + base[1] * (1 - assorbe)) * tono, (c[2] * assorbe + base[2] * (1 - assorbe)) * tono], alfa);
      }
    }

    // Seconda passata: la luce
    const img = new ImageData(W, A), out = img.data;
    for (let y = 0; y < A; y++) for (let x = 0; x < W; x++) {
      const i = y * W + x, a = cop[i], o = ombra[i] * (1 - a), tot = a + o;
      if (tot < .004) continue;
      let r = 0, g = 0, b = 0;
      if (a > 0) {
        const nx = -(alt[x < W - 1 ? i + 1 : i] - alt[x > 0 ? i - 1 : i]) / 2, ny = -(alt[y < A - 1 ? i + W : i] - alt[y > 0 ? i - W : i]) / 2;
        const m1 = Math.sqrt(nx * nx + ny * ny + 1), luce = Math.max(0, (nx * L[0] + ny * L[1] + L[2]) / m1);
        let f = .44 + .93 * luce, riflesso = 0;
        if (tipo[i] === 1) { // filo: il riflesso dipende dalla direzione, perciò barre orizzontali e verticali brillano diverso
          const th = tx[i] * H[0] + ty[i] * H[1] + tz[i] * H[2], tl = tx[i] * L[0] + ty[i] * L[1] + tz[i] * L[2];
          f = .34 + .62 * luce + .26 * Math.sqrt(Math.max(0, 1 - tl * tl));
          riflesso = Math.pow(Math.max(0, 1 - th * th), 22) * lucido[i] * (.4 + .6 * luce);
        } else if (tipo[i] > 1) {
          riflesso = Math.pow(Math.max(0, (nx * H[0] + ny * H[1] + H[2]) / m1), tipo[i] === 3 ? 38 : 9) * lucido[i] * (tipo[i] === 3 ? .55 : .5);
          f = tipo[i] === 3 ? .62 + .6 * luce : .56 + .72 * luce;
        } else if (tecnica === "dtg") f = .5 + .82 * luce;
        r = col[i * 3] * f + riflesso; g = col[i * 3 + 1] * f + riflesso * .96; b = col[i * 3 + 2] * f + riflesso * .9;
      }
      out[i * 4] = r * a / tot; out[i * 4 + 1] = g * a / tot; out[i * 4 + 2] = b * a / tot; out[i * 4 + 3] = tot * 255;
    }
    const strato = tela(W, A); strato.getContext("2d").putImageData(img, 0, 0);
    ctx.drawImage(strato, x0, y0);
  }

  // Luce da studio sopra tutto: pieghe morbide del tessuto e bordi in ombra
  function ambiente(ctx, w, h, cx, cy) {
    ctx.save();
    ctx.globalCompositeOperation = "soft-light";
    const pieghe = ctx.createLinearGradient(0, h * .1, w, h * .75);
    [[0, "rgba(0,0,0,.5)"], [.17, "rgba(255,255,255,.34)"], [.31, "rgba(0,0,0,.28)"], [.5, "rgba(255,255,255,.14)"], [.72, "rgba(0,0,0,.4)"], [.86, "rgba(255,255,255,.22)"], [1, "rgba(0,0,0,.55)"]].forEach(function (p) { pieghe.addColorStop(p[0], p[1]); });
    ctx.fillStyle = pieghe; ctx.fillRect(0, 0, w, h);
    const faro = ctx.createRadialGradient(cx - w * .16, cy - h * .18, 0, cx, cy, Math.max(w, h) * .62);
    faro.addColorStop(0, "rgba(255,236,214,.75)"); faro.addColorStop(.55, "rgba(128,128,128,0)"); faro.addColorStop(1, "rgba(0,0,0,.7)");
    ctx.fillStyle = faro; ctx.fillRect(0, 0, w, h);
    ctx.globalCompositeOperation = "source-over";
    const ombra = ctx.createRadialGradient(cx, cy, Math.min(w, h) * .3, cx, cy, Math.max(w, h) * .75);
    ombra.addColorStop(0, "rgba(8,4,5,0)"); ombra.addColorStop(1, "rgba(8,4,5,.55)");
    ctx.fillStyle = ombra; ctx.fillRect(0, 0, w, h);
    ctx.restore();
  }

  // Misura un canvas sulla sua dimensione a schermo (massimo 2x, per non pesare sul telefono)
  function adatta(canvas, w, h) {
    const q = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(w * q); canvas.height = Math.round(h * q);
    return q;
  }
  function alRidimensionamento(fn) { let t; window.addEventListener("resize", function () { clearTimeout(t); t = setTimeout(fn, 180); }); }

  window.Tecniche = { elenco: TECNICHE, tessuto: tessuto, marchio: marchio, ambiente: ambiente, adatta: adatta, tela: tela, alRidimensionamento: alRidimensionamento };
})();
