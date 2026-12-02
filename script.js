// PrintRoom, prototipo. Codice comune a tutte le pagine.

const movimentoRidotto = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Menu da telefono: si apre e si chiude scorrendo
const bottoneMenu = document.querySelector(".menu-apri");
const navPrincipale = document.getElementById("nav-principale");
if (bottoneMenu && navPrincipale) {
  bottoneMenu.addEventListener("click", function () {
    const aperto = bottoneMenu.getAttribute("aria-expanded") === "true";
    bottoneMenu.setAttribute("aria-expanded", String(!aperto));
    navPrincipale.classList.toggle("aperto", !aperto);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && navPrincipale.classList.contains("aperto")) {
      bottoneMenu.setAttribute("aria-expanded", "false");
      navPrincipale.classList.remove("aperto");
      bottoneMenu.focus();
    }
  });
}

// Testata: ombra leggera quando la pagina scorre
const testata = document.querySelector(".testata");
// Scene: la foto scorre più lenta del testo (profondità). --p va da -1 (scena in basso) a 1 (scena in alto)
const scene = Array.from(document.querySelectorAll(".scena"));
let inAttesa = false;
// Home: la foto di apertura si dissolve scendendo e le fasi compaiono una alla volta, seguendo lo scorrimento
const apertura = document.querySelector(".scena.alta");
const fasi = Array.from(document.querySelectorAll(".fasi li"));
const traZeroEUno = function (n) { return Math.max(0, Math.min(1, n)); };
if (apertura && fasi.length && !movimentoRidotto) document.documentElement.classList.add("dissolvi");
function dissolvi() {
  if (!document.documentElement.classList.contains("dissolvi")) return;
  const alt = window.innerHeight;
  const alta = apertura.offsetHeight;
  // Se l'apertura è più alta dello schermo, prima si vede tutta e poi si ferma
  const fermo = Math.min(0, alt - alta);
  apertura.style.setProperty("--fermo", fermo + "px");
  const u = traZeroEUno((window.scrollY + fermo) / (alta * 0.75));
  apertura.style.setProperty("--u", u.toFixed(3));
  apertura.classList.toggle("sparita", u >= 1);
  // la luce finale cresce da quando la chiusura è ancora sotto lo schermo fino a quando è al centro
  const chiusura = document.querySelector(".fasi .chiusura");
  if (chiusura) {
    const t = traZeroEUno((alt * 1.4 - chiusura.getBoundingClientRect().top) / (alt * 1.0));
    chiusura.parentElement.parentElement.style.setProperty("--l", (t * t * (3 - 2 * t)).toFixed(3)); // parte e arriva dolcemente
  }
  const titolo = chiusura && chiusura.querySelector("h2");
  if (titolo) {
    const r = titolo.getBoundingClientRect(); // la scala è dal centro: il centro non si sposta
    const alzato = parseFloat(titolo.style.getPropertyValue("--y")) || 0; // si toglie la salita per misurare la posizione vera
    const d = (r.top - alzato + r.height / 2 - alt * 0.5) / alt; // positivo: deve ancora arrivare al centro
    const dolce = function (n) { n = traZeroEUno(n); return n * n * (3 - 2 * n); };
    const entrata = traZeroEUno(1 - d / 0.6);
    const arriva = dolce(entrata);
    const va = dolce(-d / 0.4);
    titolo.style.setProperty("--g", (0.85 + 0.3 * arriva - 0.25 * va).toFixed(4));
    titolo.style.setProperty("--v", (traZeroEUno(entrata * 1.5) * (1 - 0.45 * va)).toFixed(3));
    titolo.style.setProperty("--r", entrata.toFixed(3));
    titolo.style.setProperty("--y", ((1 - arriva) * 90).toFixed(1) + "px");
  }
  fasi.forEach(function (li) {
    // si toglie lo spostamento dell'animazione per misurare la posizione vera
    const q = parseFloat(li.style.getPropertyValue("--q")) || 0;
    const r = li.getBoundingClientRect();
    const centro = r.top - (1 - q) * 60 + r.height / 2;
    li.style.setProperty("--q", traZeroEUno((alt * 1.05 - centro) / (alt * 0.4)).toFixed(3));
  });
}
function aggiorna() {
  inAttesa = false;
  if (testata) testata.classList.toggle("scrollata", window.scrollY > 8);
  if (movimentoRidotto) return;
  dissolvi();
  const alt = window.innerHeight;
  scene.forEach(function (s) {
    const r = s.getBoundingClientRect();
    if (r.bottom < -100 || r.top > alt + 100) return;
    const p = ((r.top + r.height / 2) - alt / 2) / (alt / 2 + r.height / 2);
    s.style.setProperty("--p", Math.max(-1, Math.min(1, p)).toFixed(4));
  });
}
window.addEventListener("scroll", function () {
  if (!inAttesa) { inAttesa = true; requestAnimationFrame(aggiorna); }
}, { passive: true });
// Altezze della barra e dell'avviso del prototipo, per far arrivare la foto di apertura fino in cima
function misura() {
  const bozza = document.querySelector(".bozza");
  // col menu da telefono aperto la barra è più alta: in quel caso si tiene la misura di prima
  if (testata && !document.querySelector(".nav-principale.aperto")) document.documentElement.style.setProperty("--testata", testata.offsetHeight + "px");
  document.documentElement.style.setProperty("--bozza", (bozza ? bozza.offsetHeight : 0) + "px");
}
window.addEventListener("resize", function () { misura(); aggiorna(); });
if (document.fonts) document.fonts.ready.then(function () { misura(); aggiorna(); });
misura();
aggiorna();

// Comparsa morbida degli elementi quando entrano nello schermo
const daRivelare = document.querySelectorAll("[data-rivela], .fustella");
if ("IntersectionObserver" in window && !movimentoRidotto) {
  const osservatore = new IntersectionObserver(function (voci) {
    voci.forEach(function (v) {
      if (v.isIntersecting) { v.target.classList.add("visibile"); osservatore.unobserve(v.target); }
    });
  }, { rootMargin: "0px 0px -10% 0px", threshold: 0.1 });
  daRivelare.forEach(function (el) { osservatore.observe(el); });
} else {
  daRivelare.forEach(function (el) { el.classList.add("visibile"); });
}

// Numero WhatsApp dell'attività: da inserire (solo cifre, con il 39 davanti). Vuoto = prototipo.
const NUMERO_WHATSAPP = "";
const TESTO_WHATSAPP = "Ciao, vorrei un preventivo per ";

function avvisoBozza(testo) {
  let box = document.querySelector(".avviso");
  if (!box) {
    box = document.createElement("div");
    box.className = "avviso";
    box.setAttribute("role", "status");
    document.body.appendChild(box);
  }
  box.textContent = testo;
  clearTimeout(avvisoBozza.timer);
  avvisoBozza.timer = setTimeout(function () { box.remove(); }, 6000);
}

document.querySelectorAll("[data-whatsapp]").forEach(function (a) {
  if (NUMERO_WHATSAPP) {
    a.href = "https://wa.me/" + NUMERO_WHATSAPP + "?text=" + encodeURIComponent(TESTO_WHATSAPP);
    a.target = "_blank";
    a.rel = "noopener";
  } else {
    a.addEventListener("click", function (e) {
      e.preventDefault();
      avvisoBozza("Prototipo: il numero WhatsApp non c'è ancora. Nel sito vero questo pulsante apre la chat con il messaggio già scritto");
    });
  }
});

// Modulo preventivo (solo nella pagina Preventivo)
const modulo = document.getElementById("modulo");
if (modulo) {
  const esito = document.getElementById("esito");

  // Se si arriva da una pagina servizio (preventivo.html?cosa=packaging), la scelta è già fatta
  const scelte = { packaging: "Packaging o espositori", marchio: "Abbigliamento con il mio marchio", lavoro: "Capi da lavoro", eventi: "Evento privato" };
  const cosa = new URLSearchParams(location.search).get("cosa");
  if (scelte[cosa]) modulo.cosa.value = scelte[cosa];

  // Errore sotto ogni campo, collegato al campo per chi usa il lettore di schermo
  const messaggi = {
    nome: "Scrivi il tuo nome",
    contatto: "Scrivi un'email o un numero di telefono per risponderti",
    cosa: "Scegli cosa ti serve",
    messaggio: "Descrivi la tua idea, anche in poche parole"
  };
  function controlla(campo) {
    const id = "errore-" + campo.id;
    let p = document.getElementById(id);
    const vuoto = !campo.value.trim();
    campo.setAttribute("aria-invalid", vuoto ? "true" : "false");
    if (vuoto) {
      if (!p) {
        p = document.createElement("p");
        p.id = id;
        p.className = "errore-campo";
        campo.insertAdjacentElement("afterend", p);
      }
      p.textContent = messaggi[campo.id];
      campo.setAttribute("aria-describedby", id);
    } else if (p) {
      p.remove();
      campo.removeAttribute("aria-describedby");
    }
    return !vuoto;
  }
  modulo.querySelectorAll("[required]").forEach(function (c) {
    c.addEventListener("blur", function () { if (c.getAttribute("aria-invalid")) controlla(c); });
    c.addEventListener("change", function () { if (c.getAttribute("aria-invalid")) controlla(c); });
  });

  // Prototipo: il modulo controlla i campi ma non invia niente.
  modulo.addEventListener("submit", function (e) {
    e.preventDefault();
    if (modulo.sito.value) return; // bot
    const sbagliati = Array.from(modulo.querySelectorAll("[required]")).filter(function (c) { return !controlla(c); });
    if (sbagliati.length) {
      esito.hidden = true;
      sbagliati[0].focus();
      return;
    }
    esito.hidden = false;
    esito.textContent = "Prototipo: la richiesta non è stata inviata. Nel sito vero arriva per email e qui compare la conferma";
  });
}
