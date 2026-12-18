/* ==========================================================
   PORTFOLIO DATA
   Nieuw project? Kopieer een blok en pas het aan.
   - category: "web" | "webshop" | "app" | "branding" | "grafisch"
   - size: "wide" (volle breedte) | "tall" (2 rijen hoog) | leeg (halve breedte)
   - shot: screenshot → getoond in een browserframe op `cover.bg` (shotPos: uitsnede, standaard "top center")
   - image: cover-afbeelding (voor branding/grafisch)
   - book: bladerbaar boek { pages, path, title, ratio }
   - gallery: afbeeldingen in de case-weergave
   ========================================================== */
import { asset } from "../utils/asset";

export const CATEGORIES = {
  web: "Website",
  webshop: "Webshop",
  app: "Applicatie",
  branding: "Branding",
  grafisch: "Grafisch ontwerp",
};

/* Tabs op de portfoliopagina, in deze volgorde */
export const TABS = [
  ["web", "Websites"],
  ["webshop", "Webshops"],
  ["app", "Applicaties"],
  ["branding", "Branding"],
  ["grafisch", "Grafisch ontwerp"],
];

const bg = (from, mid, to) => `radial-gradient(120% 95% at 50% 0%, ${from} 0%, ${mid} 55%, ${to} 100%)`;

const betti = {
  id: "betti-ortho",
  title: "Betti Ortho",
  subtitle: "Website voor een orthodontiepraktijk in Amsterdam-Zuid",
  category: "web",
  size: "wide",
  role: "Design & development",
  client: "Betti Ortho",
  stack: ["WordPress", "Elementor", "Responsive"],
  url: "https://bettiortho.com/",
  shot: asset("img/betti-ortho.jpg"),
  cover: { bg: bg("#3a4a3e", "#1a211c", "#121614"), domain: "bettiortho.com" },
  intro:
    "Een complete website voor een orthodontiepraktijk die patiënten van 4 tot 80 jaar behandelt: behandelingen, praktische informatie (spoed, FAQ, tips), kosten, aanmelden en verwijzen, aangevuld met patiëntervaringen. Responsive gebouwd, zodat patiënten op elk apparaat snel vinden wat ze zoeken.",
  gallery: [{ src: asset("img/betti-ortho.jpg"), caption: "Homepage" }],
};

const shanoi = {
  id: "shanoi-jansen",
  title: "Shanoi Jansen",
  subtitle: "Portfoliowebsite voor een grafisch ontwerper en fotograaf",
  category: "web",
  role: "Design & development",
  client: "Shanoi Jansen",
  stack: ["HTML/CSS/JS", "Vercel", "Responsive"],
  url: "https://shanoi-jansen-portfolio.vercel.app/",
  shot: asset("img/shanoi-jansen.jpg"),
  cover: { bg: bg("#4a3a2d", "#221c17", "#161311"), domain: "shanoi-jansen-portfolio.vercel.app" },
  intro:
    "Een portfoliowebsite voor grafisch ontwerper, fotograaf en videograaf Shanoi Jansen. Een rustige, editorial vormgeving met grote serif-koppen, die het werk overzichtelijk opsplitst in Design en Photo & video. Gedeployed via Vercel.",
  gallery: [{ src: asset("img/shanoi-jansen.jpg"), caption: "Homepage" }],
};

const waag = {
  id: "waag-futurelab",
  title: "Waag Futurelab",
  subtitle: "React-app: ontwerp je eigen verftuin",
  category: "app",
  role: "Design & development",
  client: "Waag Futurelab",
  stack: ["React", "3D", "Responsive"],
  url: "https://project-information-design-tan.vercel.app/",
  shot: asset("img/waag-futurelab.jpg"),
  cover: { bg: bg("#3d4728", "#1c2015", "#131510"), domain: "project-information-design.vercel.app" },
  intro:
    "Waag Futurelab wilde bewustwording creëren rond duurzaam textiel verven met kleurstof uit planten. Ik bouwde een webapplicatie, volledig in React, waarin gebruikers hun eigen tuinsituatie schetsen: ze stellen de afmetingen in, filteren op zonlicht en gewenste verfkleur, plaatsen planten in een 3D-model en zien direct hoe hun tuin eruitziet en welke verf je uit die planten haalt. Een tuinontwerp is te delen via een link, QR-code of print.",
  gallery: [{ src: asset("img/waag-futurelab.jpg"), caption: "Tuin ontwerpen in 3D, met resultaten per plant en verfkleur" }],
};

const bettiBranding = {
  id: "betti-branding",
  title: "Betti Ortho — huisstijl",
  subtitle: "Visual identity voor een orthodontiepraktijk",
  category: "branding",
  size: "wide",
  role: "Brand identity",
  client: "Betti Ortho",
  stack: ["Logo", "Brand book", "Toepassingen"],
  image: asset("img/betti/cover.jpg"),
  imagePos: "center",
  intro:
    "De visuele identiteit van Betti Ortho: elegant, eerlijk, minimalistisch en vriendelijk. Het brand book beschrijft het logo-systeem, kleurenpalet, textuur, typografie, grafische elementen en fotografie, en laat zien hoe het merk landt op social media, de website, drukwerk, interieur en merchandise.",
  book: { pages: 39, path: asset("img/betti/brandbook/"), title: "Betti Ortho — Visual Identity", ratio: "16 / 9" },
  gallery: [],
};

const poster = {
  id: "groen-voor-iedereen",
  title: "Groen voor iedereen?",
  subtitle: "Infographic: bereikbaarheid van Vondelpark vs. Flevopark",
  category: "grafisch",
  size: "tall",
  role: "Research & information design",
  stack: ["Datavisualisatie", "Infographic"],
  image: asset("img/poster-vondelpark.jpg"),
  intro:
    "Een informatieposter over hoe verschillen in bereikbaarheid de ervaring van stedelijk groen beïnvloeden. De poster vergelijkt ligging, vervoerswijze, leeftijdsverdeling en bezoekfrequentie van het Vondelpark en het Flevopark in kaarten, isometrische grafieken en bubble-matrices.",
  gallery: [{ src: asset("img/poster-vondelpark.jpg"), caption: "Volledige poster", tall: true }],
};

const puurWebsite = {
  id: "puur-website",
  title: "PUUR Facility Partners",
  subtitle: "Website voor een schoonmaak- en facilitair bedrijf",
  category: "web",
  role: "Design & development",
  client: "PUUR Facility Partners",
  stack: ["WordPress", "Elementor", "Responsive"],
  url: "https://puurfacilitypartners.nl/",
  shot: asset("img/puur-website.jpg"),
  cover: { bg: bg("#1f3a52", "#131d27", "#0f141a"), domain: "puurfacilitypartners.nl" },
  intro:
    "De website van PUUR, gebouwd in lijn met de nieuwe huisstijl. De site presenteert de diensten (totaal facilitair, VvE-schoonmaak, specialistisch, bouw en ongediertebestrijding), innovatie & duurzaamheid, missie en visie, werken bij en een contactformulier.",
  gallery: [{ src: asset("img/puur-website.jpg"), caption: "Homepage" }],
};

const experteeth = {
  id: "experteeth",
  title: "Experteeth®",
  subtitle: "Shopify-webshop voor een tandpastamerk",
  category: "webshop",
  status: "Binnenkort live",
  role: "Design & development",
  client: "Experteeth®",
  stack: ["Shopify", "E-commerce", "Responsive"],
  shot: asset("img/experteeth.jpg"),
  shotPos: "left top",
  cover: { bg: bg("#1f4150", "#13222a", "#0f171c"), domain: "experteeth.nl" },
  intro:
    "Een Shopify-webshop voor het tandpastamerk Experteeth®, van ontwerp tot werkende winkel. De webshop staat op het punt om gepubliceerd te worden.",
  gallery: [{ src: asset("img/experteeth.jpg"), caption: "Homepage" }],
};

const puurBranding = {
  id: "puur-branding",
  title: "PUUR — huisstijl",
  subtitle: "Brand book, logo-systeem en bestickering bedrijfswagen",
  category: "branding",
  size: "wide",
  role: "Brand identity",
  client: "PUUR Facility Partners",
  stack: ["Logo", "Brand book", "Car wrap"],
  image: asset("img/puur/p1.jpg"),
  imagePos: "center",
  intro:
    "Een complete visuele identiteit voor PUUR: vriendelijk, duurzaam, professioneel en eerlijk. Het brand book legt het logo-systeem, kleurenpalet, typografie, grafische elementen en fotografie vast, en vertaalt dat naar social media, visitekaartjes en de bestickering van de bedrijfswagen.",
  book: { pages: 24, path: asset("img/puur/brandbook/"), title: "PUUR Brand Book", ratio: "842 / 595" },
  gallery: [{ src: asset("img/puur/auto.jpg"), caption: "Bestickering bedrijfswagen" }],
};

/* ---------- Teamprojecten ---------- */
const DESIGN = "Design";
const DESIGN_BUILD = "Design & development";

/* Helper voor projecten waar ik in een team aan meewerkte */
const team = ({ id, title, subtitle, category, role, client, url, domain, colors, intro, size, shotPos }) => ({
  id,
  title,
  subtitle,
  category,
  size,
  role,
  client: client || title,
  url,
  shot: asset(`img/${id}.jpg`),
  shotPos,
  cover: { bg: bg(...colors), domain },
  intro,
  gallery: [{ src: asset(`img/${id}.jpg`), caption: "Homepage" }],
});

const endeavour = team({
  id: "endeavour",
  title: "Endeavour Commerce",
  subtitle: "Website van een Shopify Plus-bureau",
  category: "web",
  role: DESIGN_BUILD,
  url: "https://commerce.endeavour.nl/",
  domain: "commerce.endeavour.nl",
  colors: ["#2a3550", "#161b28", "#10131b"],
  intro:
    
    "De website van Endeavour Commerce, het Shopify Plus-onderdeel van digital agency Endeavour. De site laat zien wat het bureau doet, van platformmigraties en B2B-oplossingen tot high-end D2C-webshops, met pagina's voor diensten, integraties, cases en events. Ik hielp mee aan het ontwerp en de bouw van het e-commercegedeelte van de website, waarin het bureau zijn Shopify-diensten presenteert.",
});

const envalueWebsite = team({
  id: "envalue-website",
  title: "Envalue",
  subtitle: "Website voor een vastgoeddataplatform",
  category: "web",
  role: DESIGN_BUILD,
  url: "https://www.envalue.com/nl",
  domain: "envalue.com",
  colors: ["#2f4a3d", "#18231e", "#111714"],
  intro:
    
    "De website van Envalue, een platform dat inzicht geeft in de waarde van vastgoed. Bezoekers vullen direct op de homepage een adres in en zien meteen de geschatte waarde, duurzaamheid en marktpositie van een woning of bedrijfsgebouw. De site legt daarnaast de diensten uit, van vastgoedadvies tot het platform zelf. Ik hielp mee aan het ontwerp en de bouw van de website.",
});

const envaluePlatform = team({
  id: "envalue-platform",
  title: "Envalue Platform",
  subtitle: "Platform voor vastgoedwaarderingen en marktdata",
  category: "app",
  role: DESIGN_BUILD,
  client: "Envalue",
  url: "https://app.envalue.com/",
  domain: "app.envalue.com",
  colors: ["#24443a", "#13211c", "#0e1613"],
  intro:
    
    "Het platform van Envalue, waarmee gebruikers de waarde van een gebouw opzoeken, analyses maken voor meerdere adressen tegelijk, marktrapporten per buurt, wijk of gemeente bekijken en gebouwen, percelen en gebieden op de kaart selecteren. Het platform is beschikbaar in het Nederlands en het Engels. Ik hielp mee aan het ontwerp en de bouw van het platform, in React en TypeScript.",
});

const bynouck = team({
  id: "bynouck",
  title: "ByNouck",
  subtitle: "Webshop voor een sieradenmerk",
  category: "webshop",
  role: DESIGN,
  url: "https://bynouck.nl/",
  domain: "bynouck.nl",
  colors: ["#4a3b2c", "#221b15", "#161210"],
  intro: 
    "De webshop van sieradenmerk ByNouck, met kettingen, oorbellen, bedels en hangers. De webshop draait om beeld, met grote productfoto's en duidelijke categorieën, zodat bezoekers snel vinden wat bij ze past. Ik hielp mee aan het ontwerp van de webshop, en in het bijzonder aan de Design your own-configuratie, waarmee klanten zelf hun eigen sieraad samenstellen.",
});

const knitted = team({
  id: "knit-ted",
  title: "knit—ted",
  subtitle: "Webshop voor een kledingmerk",
  category: "webshop",
  role: DESIGN,
  url: "https://knit-ted.com/nl",
  domain: "knit-ted.com",
  colors: ["#45403a", "#201e1b", "#151413"],
  intro: 
    "De webshop van kledingmerk knit—ted. Een rustige, editorial vormgeving met veel witruimte en grote campagnebeelden, zodat de collectie zelf centraal staat. De webshop is beschikbaar in meerdere talen. Ik hielp mee aan het ontwerp van de webshop.",
});

const sensista = team({
  id: "sensista",
  title: "Sensista",
  subtitle: "Webshop voor een gelnagellakmerk",
  category: "webshop",
  role: DESIGN_BUILD,
  url: "https://sensistastudio.com/",
  domain: "sensistastudio.com",
  colors: ["#5a2a2d", "#271618", "#1a1011"],
  intro: 
    "De webshop van Sensista, een merk voor de perfecte gelmanicure thuis. De webshop laat de kleuren en producten goed tot hun recht komen en helpt nieuwe klanten op weg met een starter set en uitleg over het gebruik. Ik hielp mee aan het ontwerp en de bouw van de webshop, en in het bijzonder aan de bundelconfiguratie, waarmee klanten zelf hun eigen set samenstellen.",
});

const oor = team({
  id: "oor",
  title: "OOR Shop",
  subtitle: "Webshop voor muziekmagazine OOR",
  category: "webshop",
  role: DESIGN_BUILD,
  url: "https://shop.oor.nl/",
  domain: "shop.oor.nl",
  colors: ["#4d2424", "#221414", "#170f0f"],
  intro:
    
    "De webshop van muziekmagazine OOR, met boeken, magazines, vinyl, fine art prints en merch. Abonnees krijgen korting op vinyl, en nieuwe releases en edities staan prominent op de homepage. Ik hielp mee aan het ontwerp en de bouw van de webshop.",
});

const ducq = team({
  id: "ducq",
  title: "DUCQ",
  subtitle: "Webshop voor een pannenmerk",
  category: "webshop",
  role: DESIGN_BUILD,
  url: "https://www.ducq.com/",
  domain: "ducq.com",
  colors: ["#3e3229", "#1d1814", "#141110"],
  intro: 
    "De webshop van DUCQ, een pannencollectie voor thuiskoks die precisie en stijl belangrijk vinden. Grote sfeerbeelden laten de producten in gebruik zien, aangevuld met het verhaal achter het merk, een overzicht van winkels en een lookbook. Ik hielp mee aan het ontwerp en de bouw van de webshop.",
});

const ticketfindr = team({
  id: "ticketfindr",
  title: "Ticket FindR",
  subtitle: "Webshop voor concert- en festivaltickets",
  category: "webshop",
  role: DESIGN_BUILD,
  url: "https://ticketfindr.nl/",
  domain: "ticketfindr.nl",
  colors: ["#3f2650", "#1d1526", "#130f19"],
  intro:
    
    "Ticket FindR, een platform om veilig tickets en resale kaarten te kopen voor concerten, festivals, sport en andere evenementen, ook als ze uitverkocht zijn. Bezoekers zoeken op artiest, genre, locatie of datum en kunnen zelf onderhandelen over de ticketprijs. Ik hielp mee aan het ontwerp en de bouw van de webshop.",
});

const alphamen = team({
  id: "the-alpha-men",
  title: "The Alpha Men",
  subtitle: "Webshop voor verzorgingsproducten voor mannen",
  category: "webshop",
  role: DESIGN,
  url: "https://thealphamen.nl/",
  domain: "thealphamen.nl",
  colors: ["#4a4030", "#211d17", "#151311"],
  intro: 
    "De webshop van The Alpha Men, met haar-, baard-, gezichts- en lichaamsverzorging, scheerproducten en parfum voor mannen, van het eigen merk en andere topmerken. Ik hielp mee aan het ontwerp van de webshop, en in het bijzonder aan de collectiepagina, waar bezoekers producten per categorie en merk bekijken en filteren.",
});

/* Volgorde per tab (filters tonen deze volgorde) */
export const PROJECTS = [
  betti, shanoi, endeavour, envalueWebsite, puurWebsite,
  bynouck, knitted, sensista, oor, ducq, ticketfindr, alphamen, experteeth,
  waag, envaluePlatform,
  bettiBranding, puurBranding,
  poster,
];

/* Indeling bij "Alles": breed (wide) / hoog (tall) / half. Zo sluit het raster zonder gaten. */
export const ALL_LAYOUT = [
  ["betti-ortho", "wide"], ["shanoi-jansen"], ["endeavour"], ["envalue-website"], ["puur-website"],
  ["bynouck", "wide"], ["knit-ted"], ["sensista"], ["oor"], ["ducq"],
  ["ticketfindr", "wide"], ["the-alpha-men"], ["experteeth"],
  ["groen-voor-iedereen", "tall"], ["waag-futurelab"], ["envalue-platform"],
  ["betti-branding", "wide"], ["puur-branding", "wide"],
];

/* Uitgelicht op de homepage (eerste = breed) */
export const FEATURED = ["betti-ortho", "sensista", "waag-futurelab"];
