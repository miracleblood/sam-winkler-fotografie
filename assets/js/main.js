/* ==========================================================================
   Sam Winkler Fotografie – Seitenlogik
   1. Kopfzeile, Navigation und Fußleiste (einmal zentral, für alle Seiten)
   2. Startseite, Galerien, Shop, Warenkorb, Kontaktformular
   ========================================================================== */

(function () {
  "use strict";

  const body = document.body;
  const SEITE = body.dataset.seite || "";
  const GALERIE_ID = body.dataset.galerie || "";

  const euro = new Intl.NumberFormat("de-DE", { style: "currency", currency: "EUR" });

  function esc(text) {
    return String(text).replace(/[&<>"']/g, (z) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[z]));
  }

  /* ------------------------------------------------------------------------
     Logo (aus assets/img/Logo, freigestellt: logo-icon.png = Kamera, logo-hell.png = mit heller Schrift)
     ------------------------------------------------------------------------ */
  function logoIcon() {
    // Weißer Kreis ist nur Hintergrund – das Logo selbst liegt vollständig darin und wird nicht beschnitten
    return '<span class="logo__rund"><img class="logo__icon" src="assets/img/logo-icon.png" alt="" width="160" height="161"></span>';
  }
  function logoText() {
    return '<span class="logo__text"><span class="logo__name">Sam Winkler</span><span class="logo__zusatz">Fotografie</span></span>';
  }

  /* Social-Media-Icons */
  const SOCIAL_ICONS = {
    instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" stroke="none"/></svg>',
    tiktok: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.6 2.5c.4 2.4 1.9 4 4.4 4.3v3.3c-1.6 0-3.1-.5-4.4-1.4v6.6a6.3 6.3 0 1 1-6.3-6.3c.3 0 .6 0 .9.1v3.4a3 3 0 1 0 2.1 2.8V2.5h3.3z"/></svg>',
    youtube: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M22.5 7.2a2.8 2.8 0 0 0-2-2C18.8 4.7 12 4.7 12 4.7s-6.8 0-8.5.5a2.8 2.8 0 0 0-2 2C1 8.9 1 12 1 12s0 3.1.5 4.8a2.8 2.8 0 0 0 2 2c1.7.5 8.5.5 8.5.5s6.8 0 8.5-.5a2.8 2.8 0 0 0 2-2c.5-1.7.5-4.8.5-4.8s0-3.1-.5-4.8zM9.8 15.1V8.9l5.6 3.1-5.6 3.1z"/></svg>',
    whatsapp: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.2A9.8 9.8 0 0 0 3.6 17l-1.3 4.8 4.9-1.3A9.8 9.8 0 1 0 12 2.2zm0 17.9a8.1 8.1 0 0 1-4.2-1.2l-.3-.2-2.9.8.8-2.8-.2-.3A8.1 8.1 0 1 1 12 20.1zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.6 6.6 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a.9.9 0 0 0-.7.3 2.8 2.8 0 0 0-.9 2.1 4.9 4.9 0 0 0 1 2.6 11.2 11.2 0 0 0 4.3 3.8c1.6.7 2.2.7 3 .6a2.6 2.6 0 0 0 1.7-1.2 2.1 2.1 0 0 0 .1-1.2c0-.1-.2-.2-.4-.3z"/></svg>'
  };
  function socialHtml() {
    return SOCIAL.map((s) =>
      '<a class="social__link social__link--' + s.id + '" href="' + s.href + '" target="_blank" rel="noopener noreferrer" aria-label="' + s.name + ': ' + esc(s.handle) + ' (öffnet in neuem Tab)">' +
        '<span class="social__icon social__icon--' + s.id + '">' + SOCIAL_ICONS[s.id] + "</span>" +
        '<span class="social__text"><strong>' + s.name + "</strong><small>" + esc(s.handle) + "</small></span>" +
      "</a>"
    ).join("");
  }
  function baueSocial() {
    document.querySelectorAll("[data-social]").forEach((el) => {
      el.classList.add("social");
      if (el.dataset.social) el.classList.add("social--" + el.dataset.social); // kompakt (auf Bild/dunkel) oder eckig (Über mich)
      el.innerHTML = socialHtml();
    });
  }

  const ICON_PFEIL = '<svg class="nav__pfeil" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>';
  // Einkaufswagen
  const ICON_KORB = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 3.5h2.6l2.4 11.2a1.5 1.5 0 0 0 1.5 1.2h8.4a1.5 1.5 0 0 0 1.5-1.1l1.6-6.3H6.2"/><circle cx="9.5" cy="19.6" r="1.4"/><circle cx="17" cy="19.6" r="1.4"/></svg>';
  const ICON_MUELL = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16"/><path d="M10 11v6M14 11v6"/><path d="M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12"/><path d="M9 7V4h6v3"/></svg>';

  /* ------------------------------------------------------------------------
     1a. Kopfzeile mit Navigation
     ------------------------------------------------------------------------ */
  const NAV = [
    { id: "home",      text: "Home",      href: "index.html" },
    { id: "galerie",   text: "Galerien",  menue: true },
    { id: "angebote",  text: "Angebote",  href: "angebote.html" },
    { id: "ueber",     text: "Über mich", href: "ueber-mich.html" },
    { id: "shop",      text: "Shop",      href: "shop.html" },
    { id: "kontakt",   text: "Kontakt",   href: "kontakt.html" },
    { id: "impressum", text: "Impressum", href: "impressum.html" }
  ];

  function baueKopf() {
    const punkte = NAV.map((p) => {
      const aktiv = p.id === SEITE ? " ist-aktiv" : "";
      const aria = p.id === SEITE ? ' aria-current="page"' : "";
      if (p.menue) {
        const unter = GALERIEN.map((g) => {
          const a = g.id === GALERIE_ID;
          return '<li><a href="' + g.seite + '"' + (a ? ' class="ist-aktiv" aria-current="page"' : "") + ">" +
            esc(g.titel) + "<small>" + esc(g.zielgruppe) + "</small></a></li>";
        }).join("");
        return '<li class="nav__eintrag--menue">' +
          '<button class="nav__link' + aktiv + '" type="button" aria-expanded="false" aria-haspopup="true">' + p.text + ICON_PFEIL + "</button>" +
          '<ul class="untermenue">' + unter + "</ul></li>";
      }
      return '<li><a class="nav__link' + aktiv + '" href="' + p.href + '"' + aria + ">" + p.text + "</a></li>";
    }).join("");

    const kopf = document.createElement("header");
    kopf.className = "kopf";
    kopf.innerHTML =
      '<div class="container kopf__innen">' +
        '<a class="logo" href="index.html" aria-label="Sam Winkler Fotografie – zur Startseite">' + logoIcon() + logoText() + "</a>" +
        '<nav class="nav" aria-label="Hauptnavigation">' +
          '<ul class="nav__liste" id="hauptmenue">' + punkte + "</ul>" +
        "</nav>" +
        '<div class="kopf__aktionen">' +
          '<a class="warenkorb-link' + (SEITE === "warenkorb" ? " ist-aktiv" : "") + '" href="warenkorb.html" aria-label="Warenkorb">' +
            ICON_KORB + '<span class="warenkorb-zahl" hidden>0</span></a>' +
          '<button class="menue-knopf" type="button" aria-label="Menü öffnen" aria-expanded="false" aria-controls="hauptmenue"><span></span><span></span><span></span></button>' +
        "</div>" +
      "</div>";
    body.prepend(kopf);

    // Galerie-Leiste: zweite Navigationszeile auf den Galerieseiten
    if (SEITE === "galerie") {
      const leiste = document.createElement("nav");
      leiste.className = "galerie-leiste";
      leiste.setAttribute("aria-label", "Galerien");
      leiste.innerHTML = "<ul>" + GALERIEN.map((g) =>
        '<li><a href="' + g.seite + '"' + (g.id === GALERIE_ID ? ' class="ist-aktiv" aria-current="page"' : "") + ">" + esc(g.titel) + "</a></li>"
      ).join("") + "</ul>";
      kopf.after(leiste);
      const aktiv = leiste.querySelector(".ist-aktiv");
      if (aktiv) aktiv.scrollIntoView({ block: "nearest", inline: "center" });
      window.scrollTo(0, 0);
    }

    // Mobiles Menü
    const knopf = kopf.querySelector(".menue-knopf");
    knopf.addEventListener("click", () => {
      const offen = kopf.classList.toggle("menue-offen");
      knopf.setAttribute("aria-expanded", offen);
      knopf.setAttribute("aria-label", offen ? "Menü schließen" : "Menü öffnen");
      document.documentElement.style.overflow = offen ? "hidden" : "";
    });

    // Aufklappmenü „Galerien“ (Klick für Touch und Tastatur)
    const menue = kopf.querySelector(".nav__eintrag--menue");
    const menueKnopf = menue.querySelector("button");
    menueKnopf.addEventListener("click", () => {
      const offen = menue.classList.toggle("ist-offen");
      menueKnopf.setAttribute("aria-expanded", offen);
    });
    document.addEventListener("click", (e) => {
      if (!menue.contains(e.target)) { menue.classList.remove("ist-offen"); menueKnopf.setAttribute("aria-expanded", "false"); }
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        menue.classList.remove("ist-offen");
        menueKnopf.setAttribute("aria-expanded", "false");
        if (kopf.classList.contains("menue-offen")) knopf.click();
      }
    });

    // Startseite: Kopfzeile bleibt immer oben und immer transparent (nur mit Schatten-Verlauf).
    // Das kleine Logo erscheint erst, wenn das große Logo im Titelbild weggescrollt ist.
    if (SEITE === "home") {
      body.classList.add("ist-startseite");
      kopf.classList.add("ist-transparent");
      const hero = document.querySelector(".hero");
      const pruefen = () => kopf.classList.toggle("ist-gescrollt", !!hero && window.scrollY > hero.offsetHeight - 120);
      pruefen();
      window.addEventListener("scroll", pruefen, { passive: true });
    }
  }

  /* ------------------------------------------------------------------------
     1b. Fußleiste
     ------------------------------------------------------------------------ */
  function baueFuss() {
    const link = (href, text, id) => '<li><a href="' + href + '"' + (id && (id === SEITE || id === GALERIE_ID) ? ' class="ist-aktiv"' : "") + ">" + text + "</a></li>";
    const fuss = document.createElement("footer");
    fuss.className = "fuss";
    fuss.innerHTML =
      '<div class="container">' +
        '<div class="fuss__innen">' +
          '<div class="fuss__marke">' +
            '<a class="logo fuss__logo" href="index.html" aria-label="Sam Winkler Fotografie – zur Startseite">' + logoIcon() + logoText() + "</a>" +
            '<div class="fuss__social" data-social="kompakt"></div>' +
          "</div>" +
          '<div class="fuss__spalten">' +
            "<div><h4>Galerien</h4><ul>" + GALERIEN.map((g) => link(g.seite, esc(g.titel), g.id)).join("") + "</ul></div>" +
            "<div><h4>Seiten</h4><ul>" +
              link("index.html", "Home", "home") + link("angebote.html", "Angebote", "angebote") +
              link("ueber-mich.html", "Über mich", "ueber") + link("shop.html", "Shop", "shop") +
              link("warenkorb.html", "Warenkorb", "warenkorb") + link("kontakt.html", "Kontakt", "kontakt") +
            "</ul></div>" +
          "</div>" +
          '<div class="fuss__recht"><h4>Rechtliches</h4><ul>' +
            link("impressum.html", "Impressum", "impressum") + link("datenschutz.html", "Datenschutz", "datenschutz") +
            link("agb.html", "AGB", "agb") + link("widerruf.html", "Widerrufsbelehrung", "widerruf") +
          "</ul></div>" +
        "</div>" +
        '<div class="fuss__unten"><span>© ' + new Date().getFullYear() + " Sam Winkler Fotografie</span><span>Alle Bilder urheberrechtlich geschützt</span></div>" +
      "</div>";
    body.append(fuss);
  }

  /* ------------------------------------------------------------------------
     2a. Bild-Slider: neues Bild kommt von rechts, altes wird nach links weggewischt
         (genutzt für das Titelbild und die Kategorien auf der Startseite)
     ------------------------------------------------------------------------ */
  function slider(ziel, bilder, optionen) {
    const takt = optionen.takt || 5000;
    // bilder = Liste von Fotos; ohne Liste werden die bereits vorhandenen Folien im Slider genutzt
    if (bilder) {
      ziel.innerHTML = bilder.map((b, i) =>
        '<img class="slider__bild' + (i === 0 ? " ist-aktiv" : "") + '" src="' + b.src + '" alt="' + esc(b.alt || "") + '"' +
        (optionen.erstesWichtig && i === 0 ? ' fetchpriority="high"' : "") + ' draggable="false">'
      ).join("");
    }
    const folien = Array.from(ziel.children);
    const punkte = optionen.punkte;
    if (punkte) {
      const namen = optionen.punktNamen || [];
      punkte.innerHTML = folien.map((_, i) =>
        '<button type="button" aria-label="' + esc(namen[i] || "Bild " + (i + 1)) + ' anzeigen"' + (i === 0 ? ' aria-current="true"' : "") + "></button>"
      ).join("");
    }
    if (folien.length < 2) return;

    let aktuell = 0;
    let timer;

    function zeige(neu) {
      if (neu === aktuell) return;
      folien.forEach((f) => f.classList.remove("ist-raus"));
      void folien[neu].offsetWidth; // neue Folie erst rechts bereitstellen, damit sie sicher von rechts kommt
      folien[aktuell].classList.remove("ist-aktiv");
      folien[aktuell].classList.add("ist-raus");
      folien[neu].classList.add("ist-aktiv");
      aktuell = neu;
      if (punkte) Array.from(punkte.children).forEach((p, i) => p.toggleAttribute("aria-current", i === neu));
    }
    function start() {
      clearInterval(timer);
      timer = setInterval(() => zeige((aktuell + 1) % folien.length), takt);
    }
    if (punkte) {
      punkte.addEventListener("click", (e) => {
        const i = Array.from(punkte.children).indexOf(e.target.closest("button"));
        if (i > -1) { zeige(i); start(); }
      });
    }
    // Pause, solange der Tab im Hintergrund ist
    // Versetzter Start, damit Titelbild und Kategorien nie gleichzeitig wechseln
    let startTimer;
    const versetztStarten = () => { clearTimeout(startTimer); clearInterval(timer); startTimer = setTimeout(start, optionen.verzoegerung || 0); };
    document.addEventListener("visibilitychange", () => { if (document.hidden) { clearTimeout(startTimer); clearInterval(timer); } else versetztStarten(); });
    versetztStarten();
  }

  function baueHero() {
    const ziel = document.getElementById("hero-folien");
    if (!ziel || !HERO_BILDER.length) return;
    slider(ziel, HERO_BILDER, { takt: HERO_TAKT, punkte: document.getElementById("hero-punkte"), erstesWichtig: true });
  }

  /* ------------------------------------------------------------------------
     2b. Startseite: Kategorien – je Zeile zwei thematisch passende Bereiche
     ------------------------------------------------------------------------ */
  // Je Zeile ein großer Slider: erst die erste Kategorie, dann wischt die zweite von rechts herein
  const THEMEN_ZEILEN = [
    { titel: "Privat",        galerien: ["hochzeit", "portrait"] },
    { titel: "Business",      galerien: ["werbung", "industrie"] },
    { titel: "Natur & Kunst", galerien: ["natur", "kunst"] }
  ];

  // Alle Fotos einer Galerie für die Startseite: zuerst das Querformat-Titelbild, dann die übrigen.
  // Galerien mit Platzhaltern (noch ohne echte Fotos) zeigen nur ein Bild.
  function kategorieBilder(g) {
    const erstes = g.breitbild || g.cover.replace("hoch-", "quer-");
    if (!g.bilder.length || !g.bilder[0].w) return [{ src: erstes, format: "quer" }];
    const rest = g.bilder.filter((b) => b.src !== erstes);
    return [{ src: erstes, format: "quer" }].concat(rest);
  }

  function baueKacheln() {
    const ziel = document.getElementById("kategorien");
    if (!ziel) return;
    ziel.innerHTML = THEMEN_ZEILEN.map((z) => {
      // Kategorien im Wechsel (A, B, A, B …); jede zeigt dabei jedes Mal ihr nächstes Foto
      const gal = z.galerien.map((id) => GALERIEN.find((x) => x.id === id));
      const listen = gal.map(kategorieBilder);
      const runden = Math.max(...listen.map((l) => l.length));
      const folien = [];
      for (let r = 0; r < runden; r++) {
        gal.forEach((g, k) => folien.push({ g: g, bild: listen[k][r % listen[k].length] }));
      }
      return '<div class="themen-zeile">' +
        '<div class="kategorie-slider">' +
          '<div class="slider">' +
            folien.map((f, i) =>
              '<div class="slider__folie kategorie' + (i === 0 ? " ist-aktiv" : "") + '">' +
                // Hochformat: Foto wird ganz gezeigt; der Platz links/rechts wird mit einer weichgezeichneten Kopie desselben Fotos gefüllt
                (f.bild.format === "hoch" ? '<img class="kategorie__hintergrund" src="' + f.bild.src + '" alt="" aria-hidden="true" draggable="false">' : "") +
                '<img class="kategorie__bild' + (f.bild.format === "hoch" ? " kategorie__bild--hoch" : "") + '" src="' + f.bild.src + '" alt="" draggable="false">' +
                '<div class="kategorie__schild">' +
                  '<span class="kicker">' + esc(z.titel) + "</span>" +
                  '<span class="kategorie__titel">' + esc(f.g.titel) + "</span>" +
                  '<a class="button button--blau" href="' + f.g.seite + '">Zur Galerie ' + esc(f.g.titel) + "</a>" +
                "</div>" +
              "</div>"
            ).join("") +
          "</div>" +
        "</div>" +
      "</div>";
    }).join("");

    ziel.querySelectorAll(".kategorie-slider").forEach((box, i) => {
      slider(box.querySelector(".slider"), null, {
        takt: HERO_TAKT,
        // Gleicher 5-Sekunden-Rhythmus, aber versetzt: Titelbild, dann Zeile 1, 2, 3 – nie zwei gleichzeitig
        verzoegerung: Math.round(HERO_TAKT * (i + 1) / (THEMEN_ZEILEN.length + 1))
      });
    });
  }

  /* ------------------------------------------------------------------------
     2b. Galerieseite
     ------------------------------------------------------------------------ */
  function baueGalerie() {
    const ziel = document.getElementById("galerie");
    if (!ziel) return;
    const g = GALERIEN.find((x) => x.id === GALERIE_ID);
    if (!g) return;

    document.getElementById("galerie-titel").textContent = g.titel;
    const anfrage = document.getElementById("galerie-anfrage");
    if (anfrage) anfrage.href = "kontakt.html?bereich=" + encodeURIComponent(g.id);

    ziel.innerHTML = g.bilder.map((b) => {
      const w = b.w || (b.format === "hoch" ? 800 : 1200);
      const h = b.h || (b.format === "hoch" ? 1200 : 800);
      return '<figure class="galerie__bild einblenden"><img src="' + b.src + '" width="' + w + '" height="' + h +
        '" alt="' + esc(g.titel + " – " + b.alt) + '" loading="lazy" draggable="false"></figure>';
    }).join("");

    // Schwebender Button rechts unten: direkt zum Anfrageformular (Bereich vorausgewählt)
    const shooting = document.createElement("a");
    shooting.className = "shooting-knopf";
    shooting.href = "kontakt.html?bereich=" + encodeURIComponent(g.id) + "#kontakt-formular";
    shooting.innerHTML = '<span aria-hidden="true">?</span>' + (g.id === "kunst" ? "Lust auf ein Projekt?" : "Kontaktieren Sie mich");
    body.append(shooting);

    // Bei nur 1–2 Bildern weniger Spalten, damit keine leeren Spalten entstehen
    if (g.bilder.length < 3) ziel.classList.add("galerie--" + g.bilder.length);

    // Kein Kontextmenü (Rechtsklick „Bild speichern“) auf Galeriebildern
    ziel.addEventListener("contextmenu", (e) => e.preventDefault());
  }

  /* ------------------------------------------------------------------------
     Warenkorb-Speicher (im Browser des Besuchers)
     ------------------------------------------------------------------------ */
  const SPEICHER = "swf-warenkorb";
  let speicherNotfall = [];

  function korbLesen() {
    try {
      const roh = localStorage.getItem(SPEICHER);
      const daten = roh ? JSON.parse(roh) : [];
      return Array.isArray(daten) ? daten.filter((p) => PRODUKTE.some((x) => x.id === p.id) && DRUCKARTEN[p.format]) : [];
    } catch (e) {
      return speicherNotfall;
    }
  }
  function korbSpeichern(korb) {
    speicherNotfall = korb;
    try { localStorage.setItem(SPEICHER, JSON.stringify(korb)); } catch (e) { /* z. B. privater Modus */ }
    zahlAktualisieren();
  }
  function zahlAktualisieren() {
    const zahl = korbLesen().reduce((s, p) => s + p.menge, 0);
    document.querySelectorAll(".warenkorb-zahl").forEach((el) => {
      el.textContent = zahl;
      el.hidden = zahl === 0;
    });
  }
  function inKorb(id, format, menge) {
    const korb = korbLesen();
    const vorhanden = korb.find((p) => p.id === id && p.format === format);
    if (vorhanden) vorhanden.menge += menge;
    else korb.push({ id: id, format: format, menge: menge });
    korbSpeichern(korb);
  }

  /* ------------------------------------------------------------------------
     2c. Shop
     ------------------------------------------------------------------------ */
  function formatOptionen(gewaehlt) {
    return Object.keys(DRUCKARTEN).map((k) =>
      '<option value="' + k + '"' + (k === gewaehlt ? " selected" : "") + ">" + DRUCKARTEN[k].name + "</option>"
    ).join("");
  }

  function baueShop() {
    const ziel = document.getElementById("shop");
    if (!ziel) return;
    ziel.innerHTML = PRODUKTE.map((p) =>
      '<article class="produkt einblenden" data-id="' + p.id + '">' +
        '<div class="produkt__bild"><img src="' + p.bild + '" alt="' + esc(p.titel) + '" loading="lazy" draggable="false"></div>' +
        '<div class="produkt__zeile">' +
          '<h3 class="produkt__titel">' + esc(p.titel) + '<span class="produkt__untertitel">' + esc(p.untertitel) + "</span></h3>" +
          '<label class="sr-only" for="format-' + p.id + '">Druckart für ' + esc(p.titel) + "</label>" +
          '<select class="auswahl" id="format-' + p.id + '">' + formatOptionen("poster") + "</select>" +
        "</div>" +
        '<div class="produkt__zeile">' +
          '<span class="produkt__preis" aria-live="polite">' + euro.format(p.preise.poster) + "<small>inkl. MwSt., zzgl. Versand</small></span>" +
          '<button class="button" type="button">In den Warenkorb</button>' +
        "</div>" +
      "</article>"
    ).join("");

    ziel.querySelectorAll(".produkt").forEach((el) => {
      const p = PRODUKTE.find((x) => x.id === el.dataset.id);
      const auswahl = el.querySelector("select");
      const preis = el.querySelector(".produkt__preis");
      const knopf = el.querySelector(".button");
      auswahl.addEventListener("change", () => {
        preis.firstChild.textContent = euro.format(p.preise[auswahl.value]);
      });
      knopf.addEventListener("click", () => {
        inKorb(p.id, auswahl.value, 1);
        knopf.textContent = "✓ Hinzugefügt";
        knopf.classList.add("ist-hinzugefuegt");
        clearTimeout(knopf._t);
        knopf._t = setTimeout(() => { knopf.textContent = "In den Warenkorb"; knopf.classList.remove("ist-hinzugefuegt"); }, 1600);
      });
    });
    ziel.addEventListener("contextmenu", (e) => { if (e.target.tagName === "IMG") e.preventDefault(); });
  }

  /* ------------------------------------------------------------------------
     2d. Warenkorb
     ------------------------------------------------------------------------ */
  function baueWarenkorb() {
    const liste = document.getElementById("wk-liste");
    if (!liste) return;
    const summeEl = document.getElementById("wk-zwischensumme");
    const versandEl = document.getElementById("wk-versand");
    const gesamtEl = document.getElementById("wk-gesamt");
    const kasse = document.getElementById("kasse");
    const checks = kasse.querySelectorAll("input[type=checkbox]");
    const paypal = document.getElementById("paypal");
    const meldung = document.getElementById("kasse-meldung");

    function zeichnen() {
      const korb = korbLesen();
      if (korb.length === 0) {
        liste.innerHTML = '<div class="wk-leer"><h2>Dein Warenkorb ist leer</h2><p>Im Shop findest du ausgewählte Motive als Poster, Hochglanzdruck oder Leinwand.</p><a class="button" href="shop.html">Zum Shop</a></div>';
        kasse.hidden = true;
        return;
      }
      kasse.hidden = false;
      let zwischen = 0;
      liste.innerHTML =
        '<div class="wk-kopf" aria-hidden="true"><span></span><span>Motiv</span><span>Druckart</span><span>Menge</span><span style="text-align:right">Summe</span><span></span></div>' +
        korb.map((pos, i) => {
          const p = PRODUKTE.find((x) => x.id === pos.id);
          const einzel = p.preise[pos.format];
          const summe = einzel * pos.menge;
          zwischen += summe;
          return '<div class="wk-zeile" data-index="' + i + '">' +
            '<div class="wk-zeile__bild"><img src="' + p.bild + '" alt=""></div>' +
            '<div class="wk-zeile__titel">' + esc(p.titel) + "<small>" + esc(p.untertitel) + " · " + euro.format(einzel) + " pro Stück</small></div>" +
            '<div class="wk-zeile__format"><label class="sr-only" for="wk-format-' + i + '">Druckart</label><select class="auswahl" id="wk-format-' + i + '" data-aktion="format">' + formatOptionen(pos.format) + "</select></div>" +
            '<div class="wk-zeile__menge"><div class="menge"><button type="button" data-aktion="minus" aria-label="Menge verringern">−</button><span aria-live="polite">' + pos.menge + '</span><button type="button" data-aktion="plus" aria-label="Menge erhöhen">+</button></div></div>' +
            '<div class="wk-zeile__summe">' + euro.format(summe) + "</div>" +
            '<button class="loeschen" type="button" data-aktion="loeschen" aria-label="' + esc(p.titel) + ' entfernen" title="Entfernen">' + ICON_MUELL + "</button>" +
          "</div>";
        }).join("");

      const versand = zwischen >= VERSAND.kostenlosAb ? 0 : VERSAND.kosten;
      summeEl.textContent = euro.format(zwischen);
      versandEl.textContent = versand === 0 ? "kostenlos" : euro.format(versand);
      gesamtEl.textContent = euro.format(zwischen + versand);
    }

    liste.addEventListener("click", (e) => {
      const knopf = e.target.closest("button[data-aktion]");
      if (!knopf) return;
      const i = Number(knopf.closest(".wk-zeile").dataset.index);
      const korb = korbLesen();
      const aktion = knopf.dataset.aktion;
      if (aktion === "plus") korb[i].menge = Math.min(korb[i].menge + 1, 99);
      if (aktion === "minus") korb[i].menge = Math.max(korb[i].menge - 1, 1);
      if (aktion === "loeschen") korb.splice(i, 1);
      korbSpeichern(korb);
      zeichnen();
    });
    liste.addEventListener("change", (e) => {
      if (e.target.dataset.aktion !== "format") return;
      const i = Number(e.target.closest(".wk-zeile").dataset.index);
      const korb = korbLesen();
      const neu = e.target.value;
      const doppelt = korb.findIndex((p, j) => j !== i && p.id === korb[i].id && p.format === neu);
      if (doppelt > -1) { korb[doppelt].menge += korb[i].menge; korb.splice(i, 1); }
      else korb[i].format = neu;
      korbSpeichern(korb);
      zeichnen();
    });

    // Bezahlen erst nach Zustimmung zu Datenschutz und AGB
    const pruefen = () => { paypal.disabled = !Array.from(checks).every((c) => c.checked); };
    checks.forEach((c) => c.addEventListener("change", pruefen));
    pruefen();
    paypal.addEventListener("click", () => {
      meldung.hidden = false;
      meldung.textContent = "Vorschau: Die Bezahlung mit PayPal wird in einem späteren Schritt angebunden. Es wurde nichts bestellt.";
    });

    zeichnen();
  }

  /* ------------------------------------------------------------------------
     2e. Kontaktformular
     ------------------------------------------------------------------------ */
  function baueKontakt() {
    const form = document.getElementById("kontakt-formular");
    if (!form) return;
    const auswahl = form.querySelector("#bereich");
    auswahl.innerHTML = '<option value="">Bitte wählen</option>' +
      GALERIEN.filter((g) => g.id !== "kunst").map((g) => '<option value="' + g.id + '">' + esc(g.titel) + "</option>").join("") +
      '<option value="druck">Kunstdruck / Shop</option><option value="sonstiges">Sonstiges</option>';
    const bereich = new URLSearchParams(location.search).get("bereich");
    if (bereich && auswahl.querySelector('option[value="' + CSS.escape(bereich) + '"]')) auswahl.value = bereich;
    else if (bereich === "kunst") auswahl.value = "druck";

    const meldung = document.getElementById("kontakt-meldung");
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!form.reportValidity()) return;
      meldung.hidden = false;
      meldung.textContent = "Vorschau: Der Versand des Formulars wird in einem späteren Schritt eingerichtet. Es wurden keine Daten übertragen.";
    });
  }

  /* ------------------------------------------------------------------------
     Sanftes Einblenden beim Scrollen
     ------------------------------------------------------------------------ */
  function einblenden() {
    const elemente = document.querySelectorAll(".einblenden");
    if (!("IntersectionObserver" in window)) { elemente.forEach((el) => el.classList.add("ist-sichtbar")); return; }
    const beobachter = new IntersectionObserver((eintraege) => {
      eintraege.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("ist-sichtbar"); beobachter.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
    elemente.forEach((el) => beobachter.observe(el));
  }

  /* Start */
  baueKopf();
  baueHero();
  baueKacheln();
  baueGalerie();
  baueShop();
  baueWarenkorb();
  baueKontakt();
  baueFuss();
  baueSocial();
  zahlAktualisieren();
  einblenden();
})();
