/* ==========================================================================
   INHALTE DER WEBSITE
   Hier stehen alle Galerien, Bilder und Shop-Produkte.
   Wer später echte Fotos einsetzen möchte, ersetzt nur die Bildpfade
   (z. B. "assets/img/platzhalter/quer-blau.svg" → "assets/img/hochzeit/01.jpg").
   ========================================================================== */

const PH = "assets/img/platzhalter/";

/* Titelbilder der Startseite – wechseln alle 5 Sekunden.
   Weboptimierte Kopien deiner Originale aus „Hompage Herobilder“. */
const HERO_BILDER = [
  { src: "assets/img/hero/hero-1.jpg", alt: "Fotografie von Sam Winkler" },
  { src: "assets/img/hero/hero-2.jpg", alt: "Fotografie von Sam Winkler" },
  { src: "assets/img/hero/hero-3.jpg", alt: "Fotografie von Sam Winkler" },
  { src: "assets/img/hero/hero-4.jpg", alt: "Fotografie von Sam Winkler" }
];
const HERO_TAKT = 5000; // Millisekunden

/* Social Media */
const SOCIAL = [
  { id: "instagram", name: "Instagram", href: "https://www.instagram.com/sam_winkler_fotografie/", handle: "@sam_winkler_fotografie" },
  { id: "tiktok",    name: "TikTok",    href: "https://www.tiktok.com/@sam_winkler_fotografie",   handle: "@sam_winkler_fotografie" },
  { id: "youtube",   name: "YouTube",   href: "https://www.youtube.com/@sam_winkler_fotografie",  handle: "@sam_winkler_fotografie" },
  { id: "whatsapp",  name: "WhatsApp",  href: "https://wa.me/491573989509",                        handle: "0157 3989509" }
];

/* Hilfsfunktion: erzeugt eine Bilderliste aus einem Muster von Formaten */
function platzhalterBilder(muster, toene) {
  return muster.map((format, i) => ({
    src: PH + format + "-" + toene[(i + Math.floor(i / 4)) % toene.length] + ".svg",
    format: format,
    alt: "Platzhalterbild " + (i + 1)
  }));
}

/* Hilfsfunktion: echte Fotos (weboptimierte Kopien in assets/img/galerie/<bereich>/)
   Je Bild nur Breite und Höhe angeben – die Reihenfolge entspricht der Anzeige. */
function fotos(id, titel, masse) {
  return masse.map(([w, h], i) => ({
    src: "assets/img/galerie/" + id + "/" + id + "-" + String(i + 1).padStart(2, "0") + ".jpg",
    w: w, h: h,
    format: h > w ? "hoch" : "quer",
    alt: titel + " – Foto " + (i + 1)
  }));
}

const GALERIEN = [
  {
    id: "hochzeit",
    titel: "Hochzeit",
    seite: "galerie-hochzeit.html",
    zielgruppe: "Privat",
    einleitung: "Echte Momente, ehrliche Emotionen und die kleinen Details eures Tages – unaufdringlich begleitet und zeitlos festgehalten.",
    cover: PH + "hoch-sand.svg",
    bilder: platzhalterBilder(["hoch", "quer", "hoch", "quer", "quer", "hoch", "hoch", "quer", "hoch", "quer", "hoch", "quer"], ["sand", "kupfer", "nebel", "blau"])
  },
  {
    id: "portrait",
    titel: "Portrait",
    seite: "galerie-portrait.html",
    zielgruppe: "Privat",
    einleitung: "Portraits, die zeigen, wer du bist. In entspannter Atmosphäre – im Studio, zu Hause oder draußen.",
    cover: "assets/img/galerie/portrait/portrait-02.jpg",
    breitbild: "assets/img/galerie/portrait/portrait-02.jpg",
    bilder: fotos("portrait", "Portrait", [[1409,2000],[2000,1389],[1419,2000],[1366,2000],[1420,2000],[1280,1920],[1316,2000]])
  },
  {
    id: "werbung",
    titel: "Werbefotografie",
    seite: "galerie-werbung.html",
    zielgruppe: "Business",
    einleitung: "Bilder, die verkaufen: Produkte, Kampagnen und Markenauftritte mit klarer Bildsprache und Wiedererkennungswert.",
    cover: "assets/img/galerie/werbung/werbung-07.jpg",
    breitbild: "assets/img/galerie/werbung/werbung-07.jpg",
    bilder: fotos("werbung", "Werbefotografie", [[1920,1281],[1493,2000],[1391,1920],[1412,2000],[1333,2000],[1333,2000],[2000,1487],[1333,2000],[2000,1327]])
  },
  {
    id: "industrie",
    titel: "Industrie",
    seite: "galerie-industrie.html",
    zielgruppe: "Business",
    einleitung: "Menschen, Maschinen und Prozesse – authentische Industriefotografie für Website, Recruiting und Unternehmenskommunikation.",
    cover: "assets/img/galerie/industrie/industrie-01.jpg",
    breitbild: "assets/img/galerie/industrie/industrie-01.jpg",
    bilder: fotos("industrie", "Industrie", [[2000,1334]])
  },
  {
    id: "natur",
    titel: "Natur",
    seite: "galerie-natur.html",
    zielgruppe: "Kunst & Natur",
    einleitung: "Licht, Landschaft und Stille. Viele dieser Motive gibt es auch als hochwertigen Druck im Shop.",
    cover: "assets/img/galerie/natur/natur-03.jpg",
    breitbild: "assets/img/galerie/natur/natur-03.jpg",
    bilder: fotos("natur", "Natur", [[1391,2000],[1367,2000],[1920,1371],[1387,2000]])
  },
  {
    id: "kunst",
    titel: "Freie Kunst",
    seite: "galerie-kunst.html",
    zielgruppe: "Kunst & Natur",
    einleitung: "Meine freien Arbeiten – Bilder, die ohne Auftrag entstehen und einfach gezeigt werden wollen.",
    cover: "assets/img/galerie/kunst/kunst-01.jpg",
    breitbild: "assets/img/galerie/kunst/kunst-01.jpg",
    bilder: fotos("kunst", "Freie Kunst", [[2000,1558]])
  }
];

/* Druckarten im Shop (Auswahl im Aufklappfeld unter jedem Bild) */
const DRUCKARTEN = {
  poster:    { name: "Poster" },
  hochglanz: { name: "Hochglanzdruck" },
  leinwand:  { name: "Leinwand" }
};

/* Versand (Platzhalterwerte – werden später festgelegt) */
const VERSAND = { kosten: 6.9, kostenlosAb: 150 };

/* Shop-Produkte – Preise sind frei erfunden und nur Platzhalter */
const PRODUKTE = [
  { id: "p01", titel: "Abendlicht",       untertitel: "Natur · 2026",      bild: PH + "hoch-kupfer.svg", preise: { poster: 39, hochglanz: 69, leinwand: 149 } },
  { id: "p02", titel: "Blaue Stunde",     untertitel: "Natur · 2025",      bild: PH + "quer-blau.svg",   preise: { poster: 39, hochglanz: 69, leinwand: 149 } },
  { id: "p03", titel: "Stille",           untertitel: "Freie Kunst · 2026", bild: PH + "hoch-sand.svg",   preise: { poster: 45, hochglanz: 79, leinwand: 169 } },
  { id: "p04", titel: "Nebelfeld",        untertitel: "Natur · 2024",      bild: PH + "quer-nebel.svg",  preise: { poster: 39, hochglanz: 69, leinwand: 149 } },
  { id: "p05", titel: "Fragment I",       untertitel: "Freie Kunst · 2025", bild: PH + "hoch-blau.svg",   preise: { poster: 49, hochglanz: 89, leinwand: 189 } },
  { id: "p06", titel: "Kupferküste",      untertitel: "Natur · 2026",      bild: PH + "quer-kupfer.svg", preise: { poster: 39, hochglanz: 69, leinwand: 149 } },
  { id: "p07", titel: "Linie & Raum",     untertitel: "Freie Kunst · 2024", bild: PH + "quer-sand.svg",   preise: { poster: 45, hochglanz: 79, leinwand: 169 } },
  { id: "p08", titel: "Morgengrau",       untertitel: "Natur · 2025",      bild: PH + "hoch-nebel.svg",  preise: { poster: 39, hochglanz: 69, leinwand: 149 } },
  { id: "p09", titel: "Fragment II",      untertitel: "Freie Kunst · 2026", bild: PH + "hoch-kupfer.svg", preise: { poster: 49, hochglanz: 89, leinwand: 189 } }
];
