// =====================================================================
//  PODCASTSTUDIO – INSTELLINGEN
//  Gemaakt met het bedieningspaneel (beheer.html) op 15 december 2026 om 16:45.
//  Je kunt dit bestand ook met de hand aanpassen: let dan goed op
//  aanhalingstekens en komma's. Makkelijker: gebruik beheer.html.
//
//  Let op: alles in dit bestand is voor iedereen te lezen (Ctrl+U).
//  Zet hier NOOIT wachtwoorden of namen van kinderen in.
// =====================================================================

const CONFIG = {
  // Apps Script-URL. De web-app-URL van Apps Script (eindigt op /exec). Leeg
  // = geen Apps Script; dan wordt Gmail of downloaden gebruikt.
  APPS_SCRIPT_URL: "",

  // Gedeelde code. Moet precies gelijk zijn aan GEDEELDE_CODE in Code.gs.
  // Geen echte beveiliging: iedereen kan hem lezen.
  GEDEELDE_CODE: "verander-mij-podcast-2026",

  // Gmail: naar wie gaat de mail?. Eén mailadres per regel. Leeg = geen
  // Gmail-knop. Let op: deze adressen zijn openbaar.
  GMAIL_ONTVANGERS: [
    "SA.deoeij@student.han.nl"
  ],

  // Groepsnamen. Eén groep per regel. Geen namen van kinderen. Gebruik je
  // Apps Script? Zet dezelfde namen in GELDIGE_GROEPEN in Code.gs.
  GROEPEN: [
    "Groepje 1",
    "Groepje 2",
    "Groepje 3",
    "Groepje 4",
    "Groepje 5",
    "Groepje 6",
    "Groepje 7"
  ],

  // Maximale opnameduur (minuten). Daarna stopt de opname vanzelf.
  MAX_MINUTEN: 8,

  // Woorden per minuut. Alleen voor de GESCHATTE spreektijd bij het script.
  WOORDEN_PER_MINUUT: 120,

  // Waarschuwing vóór het einde (minuten). Zo lang vóór het einde verschijnt
  // 'Rond jullie podcast af'.
  WAARSCHUWING_MINUTEN_VOOR_EINDE: 1,

  // Stiltewaarschuwing na (seconden). Hoort de microfoon zo lang niets, dan
  // verschijnt 'We horen bijna niets'.
  STILTE_WAARSCHUWING_SECONDEN: 8,

  // Aftellen vóór het opnemen (seconden). 0 = niet aftellen.
  AFTELLEN_SECONDEN: 3,

  // Naam van de leerkrachten. Bijvoorbeeld in 'is nu bij meester Gijs en
  // meester Ruben'.
  LEERKRACHTEN: "Sofie",

  // Geluidskwaliteit. Hoger = beter geluid, maar grotere bestanden.
  AUDIO_BITS_PER_SECONDE: 64000,

  // Wachttijd inleveren (seconden). Zo lang wachten we op Apps Script voordat
  // we het inleveren als mislukt zien.
  UPLOAD_TIMEOUT_SECONDEN: 180,

  // Hoe kinderen de leerkracht noemen. Bijvoorbeeld 'de meester' of 'de juf',
  // in 'Vraag de meester om hulp'.
  LEERKRACHT_AANSPREEKVORM: "Sofie",

  // Standaard lettergrootte autocue (pixels). Kinderen kunnen het zelf nog
  // groter of kleiner maken.
  LETTERGROOTTE: 36,

  // Standaard scrollsnelheid (1 t/m 10). Snelheid van automatisch scrollen.
  SCROLLSNELHEID: 3,

  // Automatisch scrollen staat standaard aan. Uit = de kinderen zetten het
  // zelf aan.
  AUTOSCROLL_AAN: false,

  // Kleuren als #rrggbb. Sprekers: de kleuren in de autocue, in de volgorde
  // waarin ze voor het eerst praten.
  KLEUREN: {
    "hoofdkleur": "#4b2fd0",
    "achtergrond": "#f4f2fb",
    "autocue": "#14161f",
    "sprekers": [
      "#ffd966",
      "#7fd8ff",
      "#ffa3cf",
      "#9feb9f",
      "#ffbd80",
      "#cdbfff"
    ]
  },

  // Eigen teksten op de schermen. Staat een tekst hier niet, dan gebruikt de
  // app de standaardtekst.
  TEKSTEN: {
    "groep-label": "Jullie namen",
    "titel-voorbeeld": "Bijvoorbeeld: Het feest van de doden",
    "uitleg-tekst": "Zet op elke regel eerst wie er praat, dan een dubbele punt (:), en dan wat diegene zegt. Bijvoorbeeld: \n",
    "voorbeeld-script": "Sanne: Vandaag gaan wij het hebben over het feest van de doden\nJos: Ja, dit hebben wij onderzocht.\nPim: Eerst beginnen we met ... (inleiding van jullie onderwerp)",
    "stilte-melding": "🔇 We horen bijna niets. Praten jullie hard genoeg en dicht bij de Chromebook? Beweegt de groene balk niet? Vraag dan de juf. ",
    "knop-inleveren": "✓ Inleveren bij juf",
    "gmail-intro": "Zo komt jullie podcast bij de juf. Doe de stappen één voor één.",
    "mail-aanhef": "Hallo Sofie,"
  }
};
