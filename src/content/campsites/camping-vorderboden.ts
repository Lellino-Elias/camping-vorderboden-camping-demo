import type { CampsiteConfig } from "../types";

const IMG = "/campsites/camping-vorderboden";

const campingVorderboden: CampsiteConfig = {
  name: "Camping Vorderboden",
  shortName: "Vorderboden",
  slug: "camping-vorderboden",
  ort: "Mittelberg",
  region: "Kleinwalsertal",
  brandKind: "Camping",
  regionLong: "Kleinwalsertal · Vorarlberg · Österreich",

  heroVariant: "center",

  claim: "Zuhause in der Natur, auf 1.250 Metern Höhe",
  claimEmphasis: "in der Natur",
  emailDetail: "euer Platz auf 1.250 Metern zwischen Mittelberg und Baad",
  intro:
    "Eingebettet zwischen Mittelberg und Baad, am Ende eines stillen Sackgassentals: ebene Wiesenplätze auf sattem Grün, ein gut sortierter Kiosk und Bergwanderungen, die direkt an deinem Vorzelt beginnen.",

  statement: {
    text: "Hier öffnest du morgens das Vorzelt und blickst direkt in die Walser Bergwelt.",
    emphasis: "die Walser Bergwelt",
  },

  pillars: [
    {
      title: "Mitten in der Bergwelt",
      text: "Ebene Wiesenplätze auf sattem Grün, ringsum nur Wald, Berge und die stille Luft des Kleinwalsertals.",
      image: { src: `${IMG}/gallery-9e680e77c0.webp`, alt: "Stellplätze auf grüner Wiese vor den Bergen am Camping Vorderboden" },
    },
    {
      title: "Kiosk & Gastronomie",
      text: "Brötchenservice, regionale Köstlichkeiten und warme Küche mit Sonnenterrasse — alles direkt am Platz.",
      image: { src: `${IMG}/gallery-5634c9819e.webp`, alt: "Sonnenterrasse der Gastronomie am Camping Vorderboden" },
    },
    {
      title: "Ankommen & Wohlfühlen",
      text: "Familiär geführt von Familie Schwendiger: freundlicher Empfang und ein Platz, der schnell vertraut wird.",
      image: { src: `${IMG}/gallery-62d8be2b28.webp`, alt: "Empfangsgebäude von Camping Vorderboden mit Bergpanorama" },
    },
  ],

  usps: [
    "Auf 1.250 m Höhe",
    "Kiosk & Brötchenservice",
    "Walsercard inklusive",
    "Bushaltestelle am Platz",
    "Wandern ab der Haustür",
    "Hunde willkommen",
  ],

  trust: {
    heading: "Warum Gäste immer wiederkommen",
    headingEmphasis: "immer wiederkommen",
    intro:
      "Familiär geführt von Marion Schwendiger und Team, freundlicher Empfang, saubere Anlagen und eine Lage, von der du sofort loswandern kannst — dafür kommen viele Gäste Jahr für Jahr zurück.",
  },

  awards: [
    {
      label: "Ausgezeichnet auf camping.info",
      image: { src: `${IMG}/award-a3da8fca17.png`, alt: "camping.info Auszeichnung für Camping Vorderboden" },
    },
  ],

  hero: {
    aerial: { src: `${IMG}/gallery-8950a6769c.webp`, alt: "Zelte auf grüner Wiese vor den Bergen am Camping Vorderboden" },
  },

  breather: {
    image: { src: `${IMG}/activity-657ac9bb8f.webp`, alt: "Blühende Alpenrosen vor den Bergen des Kleinwalsertals" },
    line: "Alpenrosen, klare Luft und Berge, so weit der Blick reicht.",
  },

  camping: {
    heading: "Camping am Vorderboden",
    intro:
      "Ebene Wiesenplätze für Zelt, Caravan und Wohnmobil — dazu ein Kiosk mit Gastronomie und kurze Wege hinaus in die Berge.",
    features: [
      {
        title: "Stellplätze auf sattem Grün",
        text: "Ebene Wiesenplätze für Zelt, Caravan und Wohnmobil — morgens zuerst der Blick auf die Gipfel.",
        image: { src: `${IMG}/gallery-172b8c5d49.webp`, alt: "Zelt und Bus auf der Wiese vor den Bergen am Camping Vorderboden" },
      },
      {
        title: "Platz für Caravan & Wohnmobil",
        text: "Großzügige Parzellen, viel Wiese ringsum und genug Raum für Vorzelt und Auto.",
        image: { src: `${IMG}/gallery-dd85d462cb.webp`, alt: "Caravan mit Vorzelt auf der Wiese am Camping Vorderboden" },
      },
      {
        title: "Kiosk mit regionalen Köstlichkeiten",
        text: "Brot, frische Milch aus dem Stall und ein gut sortiertes Sortiment für den Campingtag.",
        image: { src: `${IMG}/gallery-80b48efe98.webp`, alt: "Kiosk und Lebensmittelladen am Camping Vorderboden" },
      },
      {
        title: "Täglich frischer Kuchen",
        text: "Täglich frischer Kuchen, Kaffee und Eis — direkt an der Gastronomie.",
        image: { src: `${IMG}/gallery-6d8ec16937.webp`, alt: "Frisch gebackener Kuchen in der Gastronomie am Camping Vorderboden" },
      },
      {
        title: "Eingebettet ins Talende",
        text: "Der Platz liegt am Ende des Tals zwischen Mittelberg und Baad — ruhig, ohne Durchgangsverkehr.",
        image: { src: `${IMG}/gallery-ed0e08546f.webp`, alt: "Luftbild des Camping Vorderboden im Talgrund des Kleinwalsertals" },
      },
      {
        title: "Treffpunkt & Aufenthalt",
        text: "Im Herzen des Platzes: Anmeldung, Kiosk, Aufenthaltsraum und Terrasse unter freiem Himmel.",
        image: { src: `${IMG}/gallery-6ee235321c.webp`, alt: "Zentrales Gebäude mit Terrasse am Camping Vorderboden" },
      },
    ],
  },

  kinder: {
    heading: "Für die kleinen Gäste",
    intro: "Vom Talgrund aus ist alles nah — und das Kinderprogramm im Kleinwalsertal begleitet den ganzen Sommer.",
    features: [
      {
        title: "Unterwegs mit Burmi",
        text: "Das große Kinderprogramm im Tal — meist mit Maskottchen Burmi, den ganzen Sommer über.",
        image: { src: `${IMG}/kids-90cfb75e3c.webp`, alt: "Kind mit Maskottchen Burmi auf dem Spielplatz im Kleinwalsertal" },
      },
      {
        title: "Familienwanderungen",
        text: "Sanfte Wege starten direkt am Platz — ideal für die ersten Gipfel mit den Kindern.",
        image: { src: `${IMG}/kids-304f177c1b.webp`, alt: "Familie wandert vor den Bergen im Wildental bei Mittelberg" },
      },
    ],
  },

  aktivitaeten: {
    heading: "Raus ins Kleinwalsertal",
    intro: "Wandern, Biken, Klamm und Bergabenteuer — die Walser Bergwelt beginnt direkt vor deinem Vorzelt.",
    items: [
      {
        title: "Wandern im Kleinwalsertal",
        text: "Vom Spazierweg nach Baad bis ins Bärgunt-, Wild- und Gemsteltal — Touren beginnen am Platz.",
        image: { src: `${IMG}/activity-dc786f5cb8.webp`, alt: "Wanderer auf einem Bergweg im Kleinwalsertal" },
      },
      {
        title: "Biken & E-Bike",
        text: "Walser Bergwiesenluft auf zwei Rädern — Verleih für E- und Mountainbike nur 3 km entfernt.",
        image: { src: `${IMG}/activity-15004fdae4.webp`, alt: "Mountainbiker auf einem Bergweg im Kleinwalsertal" },
      },
      {
        title: "Breitachklamm",
        text: "Tief eingeschnittene Schlucht mit Wasserrauschen — ein Klassiker bei jedem Wetter.",
        image: { src: `${IMG}/gallery-adc244528c.webp`, alt: "Steg durch die Breitachklamm im Kleinwalsertal" },
      },
      {
        title: "Abenteuer mit der Bergschule",
        text: "Seilbrücken, Abseilen und Canyoning mit erfahrenen Bergführern — Nervenkitzel für die Familie.",
        image: { src: `${IMG}/activity-aaf4554f72.webp`, alt: "Wanderbrücke über einen Bergbach im Gemsteltal" },
      },
    ],
  },

  anreise: {
    heading: "Anreise bis ans Talende",
    modes: [
      { title: "Mit dem Auto", text: "Über Oberstdorf ins Kleinwalsertal — Vorderboden 1 liegt am Talende zwischen Mittelberg und Baad, rund 15 km ab Oberstdorf." },
      { title: "Mit Bahn & Bus", text: "Ziel- und Endbahnhof ist Oberstdorf (ca. 10 km). Weiter mit dem Walserbus, der zur Hochsaison im 10- bis 20-Minuten-Takt fährt — Haltestelle direkt am Platz." },
      { title: "Aus Richtung Norden", text: "Über die A7 bis Kempten, dann nach Oberstdorf und der Beschilderung ins Kleinwalsertal folgen." },
    ],
  },

  galerie: {
    heading: "Sommer am Vorderboden",
    headingEmphasis: "Sommer",
    intro: "Wiese, Wohnmobile und die Walser Bergwelt ringsum — ein paar Eindrücke vom Platz und seinem Tal.",
    tag: "Kleinwalsertal · 1.250 m",
    moreCount: 20,
    images: [
      { src: `${IMG}/gallery-e03fb897cd.webp`, alt: "Wohnmobile auf der Wiese vor schneebedeckten Gipfeln am Camping Vorderboden" },
      { src: `${IMG}/gallery-4a8401661d.webp`, alt: "Bergpanorama über das Kleinwalsertal" },
      { src: `${IMG}/hero-fb0d558dc2.webp`, alt: "Mittelberg im Kleinwalsertal" },
      { src: `${IMG}/gallery-2ce1ab3a64.webp`, alt: "Caravan mit Vorzelt am Camping Vorderboden" },
    ],
  },

  booking: {
    heading: "Sichere dir deinen Platz im Tal",
    headingEmphasis: "deinen Platz",
    intro: "Sag uns Zeitraum und Personen — Familie Schwendiger prüft die Verfügbarkeit und meldet sich persönlich bei dir.",
    pricesArePlaceholder: true,
    priceNote:
      "Richtpreise — auf der Website sind keine Nächtigungspreise angegeben (bitte bestätigen). Ortstaxe/Kurtaxe zzgl.",
    highlight: { title: "Walsercard inklusive", text: "Bei längerem Aufenthalt gibt es die Allgäu-Walser-Card gratis dazu." },
    categories: [
      { id: "stellplatz", label: "Stellplatz (Caravan/Wohnmobil)", perNight: 38, perExtraGuest: 8 },
      { id: "zelt", label: "Zeltplatz", perNight: 30, perExtraGuest: 7 },
    ],
  },

  kontakt: {
    tel: "+43 5517 6138",
    telHref: "tel:+4355176138",
    mail: "info@camping-vorderboden.at",
    adresse: "Vorderboden 1 · 6993 Mittelberg · Kleinwalsertal",
    coords: { lat: 47.312131617217, lng: 10.1338294 },
  },

  languages: ["DE", "EN", "NL"],

  nav: [
    { label: "Camping", href: "#camping", children: [
      { label: "Stellplätze", href: "#camping" },
      { label: "Kiosk & Gastronomie", href: "#camping" },
    ]},
    { label: "Familie", href: "#kinder" },
    { label: "Aktiv", href: "#aktivitaeten" },
    { label: "Preise & Lage", href: "#booking", children: [
      { label: "Preise", href: "#booking" },
      { label: "Anreise", href: "#anreise" },
    ]},
  ],
};

export default campingVorderboden;
