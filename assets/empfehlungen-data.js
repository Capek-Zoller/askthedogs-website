// ASK THE DOGS – Produktempfehlungen
// Reihenfolge = zeitliche Reihenfolge (älteste zuerst). Neue Empfehlung EINFACH ANS ENDE anhängen –
// die Website zeigt auf der Empfehlungen-Seite und bei den Hunden automatisch die NEUESTE zuerst an.
// Pflichtfelder: id, dogKey, dogName, dogBreed, quote, productImg, productName, productSub, reasons (3 Stichpunkte), link
const EMPFEHLUNGEN = [
  {
    "id": "fluffino-handtuch",
    "category": "Pflege & Fell",
    "dogKey": "luna",
    "dogName": "Luna",
    "dogBreed": "Golden Retriever",
    "quote": "Wir sind waschechte Wasserratten.",
    "productImg": "assets/fluffino-handtuch.jpg",
    "productName": "Fluffino Hundehandtuch – 2er Set",
    "productSub": "120 × 70 cm, Mikrofaser",
    "reasons": [
      "Extra saugfähig – trocknet schneller, als Luna sich schütteln kann",
      "Doppelpack: immer eins bereit, während das andere in der Wäsche ist",
      "Waschbar bei 60 °C – hält auch schlammige Tage aus"
    ],
    "link": "https://link.amazon/B028kjtnp",
    "pageTitle": "Luna empfiehlt: Fluffino Hundehandtuch – ASK THE DOGS"
  },
  {
    "id": "angst-bei-hunden-buch",
    "category": "Wohlbefinden & Komfort",
    "dogKey": "roqsy",
    "dogName": "Roqsy",
    "dogBreed": "Bolonka Zwetna",
    "quote": "Ein Buch. Über MICH.",
    "productImg": "assets/angst-bei-hunden-buch.jpg",
    "productName": "„Angst bei Hunden“",
    "productSub": "Martin Rütter mit Andrea Buisman · Kosmos Verlag",
    "reasons": [
      "Erklärt, wie man erste Anzeichen von Angst und Unsicherheit erkennt",
      "Zeigt, welche Ursachen dahinterstecken – Genetik, Erfahrung, Sozialisierung",
      "Gibt konkrete Wege zu mehr Selbstvertrauen und Lebensqualität für den Hund"
    ],
    "link": "https://link.amazon/B0bnvMl8w",
    "pageTitle": "Roqsy empfiehlt: „Angst bei Hunden“ – ASK THE DOGS"
  },
  {
    "id": "transportbox",
    "category": "Unterwegs & Auto",
    "dogKey": "luna",
    "dogName": "Luna",
    "dogBreed": "Golden Retriever",
    "quote": "Sicher ist sicher – auch im Kofferraum.",
    "productImg": "assets/transportbox.jpg",
    "productName": "EUGAD Hunde-Transportbox",
    "productSub": "Aluminium, 92 × 65 × 66 cm, für Kofferraum",
    "reasons": [
      "Stabile Aluminium-Konstruktion – hält auch bei einer Vollbremsung",
      "Sicherheitsverschluss, der bei einem Unfall nicht einfach aufspringt",
      "Passt in die meisten Kofferräume – leicht und trotzdem robust"
    ],
    "link": "https://link.amazon/B0fgjnI6O",
    "pageTitle": "Luna empfiehlt: Hunde-Transportbox – ASK THE DOGS"
  },
  {
    "id": "hunderampe",
    "category": "Wohlbefinden & Komfort",
    "dogKey": "frida",
    "dogName": "Frida",
    "dogBreed": "Riesenschnauzer, Senior",
    "quote": "Freiheit für Frida.",
    "productImg": "assets/hunderampe.jpg",
    "productName": "Klappbare Teleskop-Hunderampe",
    "productSub": "Aluminium, bis 90 kg Belastung",
    "reasons": [
      "Rutschfest und stabil – kein Wackeln beim Rauf- oder Runtergehen",
      "Lang genug für einen sanften Einstieg, ganz ohne steiles Klettern",
      "Klappbar und leicht im Kofferraum zu verstauen"
    ],
    "link": "https://link.amazon/B021x7Fib",
    "pageTitle": "Frida empfiehlt: Auto-Hunderampe – ASK THE DOGS"
  },
  {
    "id": "brustgeschirr",
    "category": "Kleidung & Zubehör",
    "dogKey": "louis",
    "dogName": "Louis",
    "dogBreed": "Französische Bulldogge",
    "quote": "C'est si bon – purer Komfort.",
    "productImg": "assets/brustgeschirr.jpg",
    "productName": "curli Vest Harness, Air-Mesh",
    "productSub": "Brustgeschirr statt Halsband",
    "reasons": [
      "Atmungsaktives Air-Mesh – schneidet nicht ein und schnürt nicht die Luft ab",
      "Unterfütterte Schnalle für zusätzlichen Komfort",
      "Klettverschluss – mit einer Hand angezogen, ein Klick, fertig"
    ],
    "link": "https://link.amazon/B01jCQ9F6",
    "pageTitle": "Louis empfiehlt: Hunde-Brustgeschirr – ASK THE DOGS"
  },
  {
    "id": "dorsch-doerrfisch",
    "category": "Fressen & Trinken",
    "dogKey": "louis",
    "dogName": "Louis",
    "dogBreed": "Französische Bulldogge",
    "quote": "Kein Trostpflaster – eine echte Belohnung.",
    "productImg": "assets/dorsch-doerrfisch.jpg",
    "productName": "ROQSY Natur-Dörrfisch, 100 % Dorsch",
    "productSub": "200 g, fettarm, getreidefrei",
    "reasons": [
      "Mager, kaum Fett, viel Eiweiß – eine Belohnung, die nicht gegen die Diät arbeitet",
      "Single-Protein und getreidefrei, ohne Zusätze",
      "Schonend getrocknet, Made in Germany"
    ],
    "link": "https://link.amazon/B04gHyyDN",
    "pageTitle": "Louis empfiehlt: Dorsch-Dörrfisch – ASK THE DOGS"
  },
  {
    "id": "ohrpflege-fingerpads",
    "category": "Pflege & Fell",
    "dogKey": "luna",
    "dogName": "Luna",
    "dogBreed": "Golden Retriever",
    "quote": "Trockene Ohren sind besonders wichtig.",
    "productImg": "assets/ohrpflege-fingerpads.jpg",
    "productName": "Canosept Ohrpflege-Fingerpads",
    "productSub": "50 Stück, für die tägliche Reinigung",
    "reasons": [
      "Praktische Fingerpads – einfache Reinigung ganz ohne Watte oder Tropfen",
      "Entfernt Schmutz und Ohrenschmalz zuverlässig",
      "Ideal nach dem Schwimmen oder Baden – gerade bei Hängeohren wichtig"
    ],
    "link": "https://link.amazon/B0iLsbqHx",
    "pageTitle": "Luna empfiehlt: Ohrpflege-Fingerpads – ASK THE DOGS"
  },
  {
    "id": "autositz",
    "category": "Unterwegs & Auto",
    "dogKey": "roqsy",
    "dogName": "Roqsy",
    "dogBreed": "Bolonka Zwetna",
    "quote": "Großes Kino – im Sitzen.",
    "productImg": "assets/autositz.jpg",
    "productName": "GL Glenslave Hunde-Autositz",
    "productSub": "dicke Polsterung, Bezug abnehmbar & waschbar",
    "reasons": [
      "Dicke Polsterung für sicheren, bequemen Halt beim Fahren",
      "Erhöhte Sitzposition – bestes Kino durch die Scheibe",
      "Bezug abnehmbar und waschbar, auch nach nassen oder schmutzigen Pfoten"
    ],
    "link": "https://link.amazon/B0iDxoaSo",
    "pageTitle": "Roqsy empfiehlt: Hunde-Autositz – ASK THE DOGS"
  },
  {
    "id": "schnueffelteppich",
    "category": "Spielen & Training",
    "dogKey": "felix",
    "dogName": "Felix",
    "dogBreed": "West Highland White Terrier",
    "quote": "Das ist wie Jagen im Wald – nur besser.",
    "productImg": "assets/schnueffelteppich.jpg",
    "productName": "OSDUE Schnüffelteppich",
    "productSub": "50 × 50 cm, für alle Hunderassen",
    "reasons": [
      "Schnüffeln, graben, kratzen, suchen – fordert die Nase wie Jagen im Wald oder Graben im Garten",
      "Ideal zum Verstecken von Leckerlis – sinnvolle Beschäftigung für drinnen und draußen",
      "Waschbar und robust, für alle Hunderassen geeignet"
    ],
    "link": "https://link.amazon/B0axyrVjH",
    "pageTitle": "Felix empfiehlt: Schnüffelteppich – ASK THE DOGS"
  },
  {
    "id": "furminator",
    "category": "Pflege & Fell",
    "dogKey": "luna",
    "dogName": "Luna",
    "dogBreed": "Golden Retriever",
    "quote": "Einmal schütteln – und es schneit Haare!",
    "productImg": "assets/furminator.jpg",
    "productName": "FURminator deShedding-Tool",
    "productSub": "Größe L, für langhaariges Fell",
    "reasons": [
      "Entfernt bis zu 99 % der losen Unterwolle beim Fellwechsel",
      "Sanft und hautschonend – ideal für zwei Anwendungen pro Woche",
      "Spürbar weniger Haare auf Couch, im Auto und in der Wohnung"
    ],
    "link": "https://link.amazon/B010Obnit",
    "pageTitle": "Luna empfiehlt: FURminator deShedding-Tool – ASK THE DOGS"
  },
  {
    "id": "tierhaarentferner",
    "category": "Pflege & Fell",
    "dogKey": "luna",
    "dogName": "Luna",
    "dogBreed": "Golden Retriever",
    "quote": "Nicht viele Haare sind auch genug.",
    "productImg": "assets/tierhaarentferner.jpg",
    "productName": "BluePet RolloTollo Tierhaarentferner",
    "productSub": "mit Mini-Fusselrolle, wiederverwendbar",
    "reasons": [
      "Zieht Tierhaare mühelos aus Polstern, Kleidung und Autositzen",
      "Einfach abrollen, Kammer leeren, fertig – keine Einwegteile nötig",
      "Kinderleicht zu handhaben und zu reinigen"
    ],
    "link": "https://link.amazon/B0awea0Vz",
    "pageTitle": "Luna empfiehlt: BluePet Tierhaarentferner – ASK THE DOGS"
  },
  {
    "id": "pfotentrimmer",
    "category": "Pflege & Fell",
    "dogKey": "frida",
    "dogName": "Frida",
    "dogBreed": "Riesenschnauzer, Senior",
    "quote": "Heute stehe ich wie ein Fels auf meinen vier Pfoten.",
    "productImg": "assets/pfotentrimmer.jpg",
    "productName": "oneisall Pfotentrimmer für Hunde",
    "productSub": "2 Geschwindigkeitsstufen, wasserdicht, USB-C",
    "reasons": [
      "Schert Haare zwischen den Pfotenballen sicher und geräuscharm (49 dB)",
      "Wasserdicht, kabellos und dank USB-C in 2 Stunden einsatzbereit",
      "Vibrationsarm und leise – auch für unsichere Hunde gut geeignet"
    ],
    "link": "https://link.amazon/B056HgCGh",
    "pageTitle": "Frida empfiehlt: oneisall Pfotentrimmer – ASK THE DOGS"
  },
  {
    "id": "hundeschermaschine",
    "category": "Pflege & Fell",
    "dogKey": "roqsy",
    "dogName": "Roqsy",
    "dogBreed": "Bolonka Zwetna",
    "quote": "Das ist fast wie entspanntes Streicheln.",
    "productImg": "assets/schermaschine.jpg",
    "productName": "oneisall Hundeschermaschine",
    "productSub": "6 Kammaufsätze, leise, für langes Fell",
    "reasons": [
      "Extra leise – kein stressiges Surren, ideal für sensible Hunde",
      "6 Kammaufsätze für unterschiedliche Fellhöhen, plus Kamm und Schere im Set",
      "Akkubetrieben mit LED-Anzeige, zuverlässig auch bei dichtem oder lockigem Fell"
    ],
    "link": "https://link.amazon/B0566Pzjy",
    "pageTitle": "Roqsy empfiehlt: oneisall Hundeschermaschine – ASK THE DOGS"
  },
  {
    "id": "anti-schling-napf",
    "category": "Fressen & Trinken",
    "dogKey": "louis",
    "dogName": "Louis",
    "dogBreed": "Französische Bulldogge",
    "quote": "Jeder Happen muss erobert werden – mon Dieu!",
    "productImg": "assets/anti-schling-napf.jpg",
    "productName": "OHMO Anti-Schling-Napf",
    "productSub": "spülmaschinenfest, für langsameres Fressen",
    "reasons": [
      "Verlangsamt das Fressen um bis zu das Zehnfache – bessere Verdauung, weniger Blähbauch",
      "Bereichert die Mahlzeit durch interaktives 'Erobern' jedes Happens",
      "Spülmaschinenfest und ohne Krümel-Chaos nach dem Essen"
    ],
    "link": "https://link.amazon/B079qXpL6",
    "pageTitle": "Louis empfiehlt: OHMO Anti-Schling-Napf – ASK THE DOGS"
  },
  {
    "id": "augenpflege-pads",
    "category": "Pflege & Fell",
    "dogKey": "felix",
    "dogName": "Felix",
    "dogBreed": "West Highland White Terrier",
    "quote": "Ich bin wieder schneeweiß im Gesicht – wie sich das gehört, hihi.",
    "productImg": "assets/augenpflege-pads.jpg",
    "productName": "Canosept Augenpflege-Pads",
    "productSub": "100 Stück, mit Aloe Vera, entfernt Tränenflecken",
    "reasons": [
      "Entfernt Tränenflecken zuverlässig und sanft",
      "Mit beruhigendem Aloe-Vera-Extrakt für die empfindliche Augenpartie",
      "Fertig getränkte Pads – schnell und einfach, kein Einweichen nötig"
    ],
    "link": "https://link.amazon/B04QrqCr5",
    "pageTitle": "Felix empfiehlt: Canosept Augenpflege-Pads – ASK THE DOGS"
  },
  {
    "id": "hundemantel",
    "category": "Kleidung & Zubehör",
    "dogKey": "louis",
    "dogName": "Louis",
    "dogBreed": "Französische Bulldogge",
    "quote": "Außen wetterfest, innen weich und warm – c'est parfait!",
    "productImg": "assets/hundemantel.jpg",
    "productName": "LUOWAN Hundemantel mit Geschirr",
    "productSub": "wasserdicht, mit integriertem Geschirr und Reißverschluss",
    "reasons": [
      "Wasserdicht außen, weich gefüttert innen – hält auch bei kaltem Herbstregen warm",
      "Geschirr und Reißverschluss fix eingebaut – kein separates Anziehen nötig",
      "Weiter Brustschnitt, passt auch breiteren Rassen wie Französischen Bulldoggen"
    ],
    "link": "https://link.amazon/B053GwiTy",
    "pageTitle": "Louis empfiehlt: LUOWAN Hundemantel – ASK THE DOGS"
  },
  {
    "id": "ortho-bett",
    "category": "Wohlbefinden & Komfort",
    "dogKey": "frida",
    "dogName": "Frida",
    "dogBreed": "Riesenschnauzer, Senior",
    "quote": "Kein Druck mehr auf Schultern und Hüfte.",
    "productImg": "assets/ortho-bett.jpg",
    "productName": "BEDSURE Orthopädisches Hundebett",
    "productSub": "Memory-Schaum, für große Hunde",
    "reasons": [
      "Memory-Schaum entlastet Gelenke, Schultern und Hüfte",
      "Rutschfester Boden – auch für ältere Hunde ein sicherer Stand",
      "Bezug abnehmbar und waschbar"
    ],
    "link": "https://link.amazon/B0aaqVZz7",
    "pageTitle": "Frida empfiehlt: Orthopädisches Hundebett – ASK THE DOGS"
  },
  {
    "id": "natur-shampoo",
    "category": "Pflege & Fell",
    "dogKey": "felix",
    "dogName": "Felix",
    "dogBreed": "West Highland White Terrier",
    "quote": "Nach dem Schlammloch ist vor dem Kuscheln.",
    "productImg": "assets/natur-shampoo.jpg",
    "productName": "ROQSY Natur-Hundeshampoo",
    "productSub": "Vegan, pH-neutral, mild, für empfindliche Haut",
    "reasons": [
      "Mild und natürlich – ganz ohne Hautjucken",
      "Wäscht auch hartnäckigen Schlammloch-Duft zuverlässig raus",
      "Sanfte Formel, die Fell und Haut nicht austrocknet"
    ],
    "link": "https://link.amazon/B0hkJBLKE",
    "pageTitle": "Felix empfiehlt: Natur-Hundeshampoo – ASK THE DOGS"
  },
  {
    "id": "snackball",
    "category": "Spielen & Training",
    "dogKey": "luna",
    "dogName": "Luna",
    "dogBreed": "Golden Retriever",
    "quote": "Seit ich diesen Snack-Ball hab, bin ich glücklich!",
    "productImg": "assets/snackball.jpg",
    "productName": "PawsOnly Snack-Ball",
    "productSub": "Größe L, zum Befüllen mit Futter und Kaustangen",
    "reasons": [
      "Beschäftigung, wenn der Hund allein zu Hause ist – die Zeit vergeht wie im Flug",
      "Lässt sich mit Trockenfutter oder Leckerlis befüllen",
      "Auch Kaustangen passen hinein – so wird Kauen zum Spiel"
    ],
    "link": "https://link.amazon/B0ghPRGfH",
    "pageTitle": "Luna empfiehlt: PawsOnly Snack-Ball – ASK THE DOGS"
  },
  {
    "id": "maulkorb-baskerville",
    "category": "Kleidung & Zubehör",
    "dogKey": "frida",
    "dogName": "Frida",
    "dogBreed": "Riesenschnauzer, Senior",
    "quote": "Sehr bequem – ich kann hecheln, trinken und sogar Leckerlis nehmen.",
    "productImg": "assets/baskerville-maulkorb.jpg",
    "productName": "Baskerville Ultra Maulkorb",
    "productSub": "Größe 5, formbar, ermöglicht Hecheln und Trinken",
    "reasons": [
      "Patentiertes Design ermöglicht Hecheln und Trinken – auch bei Hitze oder Stress",
      "Mit warmem Wasser individuell an die Schnauzenform anpassbar",
      "Robustes TPE-Material verhindert Bisse zuverlässig, gepolsterte Riemen für bequemen Sitz"
    ],
    "link": "https://link.amazon/B040DgKDM",
    "pageTitle": "Frida empfiehlt: Baskerville Ultra Maulkorb – ASK THE DOGS"
  },
  {
    "id": "kong-senior",
    "category": "Spielen & Training",
    "dogKey": "louis",
    "dogName": "Louis",
    "dogBreed": "Französische Bulldogge",
    "quote": "Ich muss es nur durch die Gegend rollen – dann fallen die Leckerlies raus!",
    "productImg": "assets/kong-senior.jpg",
    "productName": "KONG Senior Hundespielzeug",
    "productSub": "Größe M, hüpft unberechenbar, befüllbar mit Leckerlies",
    "reasons": [
      "Der unregelmäßige Hüpfer sorgt für Bewegung und Spaß beim Spielen und Apportieren",
      "Mit Leckerlies und Futter befüllbar – das beschäftigt jeden Feinschmecker",
      "Weicher Naturkautschuk, sanft zu Zähnen und Zahnfleisch"
    ],
    "link": "https://link.amazon/B07P2Oae9",
    "pageTitle": "Louis empfiehlt: KONG Senior Hundespielzeug – ASK THE DOGS"
  },
  {
    "id": "curli-vest-harness-camo",
    "category": "Kleidung & Zubehör",
    "dogKey": "roqsy",
    "dogName": "Roqsy",
    "dogBreed": "Bolonka Zwetna",
    "quote": "Stylish, oder? Und so leicht – ich spüre es kaum!",
    "productImg": "assets/curli-vest-harness-camo.jpg",
    "productName": "curli Vest Harness Brustgeschirr, Air-Mesh",
    "productSub": "Camo, mit D-Ring-Buckle, in verschiedenen Größen",
    "reasons": [
      "Leicht, luftdurchlässig und schnelltrocknend dank Air-Mesh",
      "Zum Anlegen einfach hineinsteigen, ein Klick, fertig",
      "Robust, in verschiedenen Farben und Größen erhältlich"
    ],
    "link": "https://link.amazon/B03aL5Ll5",
    "pageTitle": "Roqsy empfiehlt: curli Vest Harness Camo – ASK THE DOGS"
  },
  {
    "id": "koskill-leuchthalsband",
    "category": "Kleidung & Zubehör",
    "dogKey": "frida",
    "dogName": "Frida",
    "dogBreed": "Riesenschnauzer, Senior",
    "quote": "Jetzt sieht mich jeder – auch im dunklen Herbst!",
    "productImg": "assets/koskill-leuchthalsband.jpg",
    "productName": "KOSKILL LED Leuchthalsband",
    "productSub": "3 Leuchtfarben, 3 Modi, wasserdicht, per Micro-USB aufladbar",
    "reasons": [
      "Sehr hell leuchtend – in der Dunkelheit gut sichtbar, für mehr Sicherheit bei Herbst- und Winterspaziergängen",
      "3 Leuchtfarben und 3 Leuchtmodi, einfach per ON/OFF-Schalter bedienbar",
      "Weicher, voll verstellbarer Gurt, wasserdicht und per Micro-USB aufladbar"
    ],
    "link": "https://link.amazon/B0eyQLb7a",
    "pageTitle": "Frida empfiehlt: KOSKILL LED Leuchthalsband – ASK THE DOGS"
  },
  {
    "id": "kofferraumschutz",
    "category": "Unterwegs & Auto",
    "dogKey": "luna",
    "dogName": "Luna",
    "dogBreed": "Golden Retriever",
    "quote": "Endlich Herbst! Regen! Pfützen! Matsch!",
    "productImg": "assets/kofferraumschutz.jpg",
    "productName": "HELDENWERK Kofferraumschutz mit Seiten- & Ladekantenschutz",
    "productSub": "universal, wasserdicht, kratzfest, rutschfest, waschbar",
    "reasons": [
      "Wasserdicht und kratzfest – schützt Kofferraum, Seiten und Ladekante vor Matsch und Pfoten",
      "Rutschfest und universal passend, mit Seiten- und Stoßstangenschutz",
      "Waschbar und klein zusammenrollbar – schnell sauber, platzsparend verstaut"
    ],
    "link": "https://link.amazon/B02C21kXx",
    "pageTitle": "Luna empfiehlt: HELDENWERK Kofferraumschutz — ASK THE DOGS"
  },
  {
    "id": "hundetreppe",
    "category": "Wohlbefinden & Komfort",
    "dogKey": "louis",
    "dogName": "Louis",
    "dogBreed": "Französische Bulldogge",
    "quote": "Expedition Sofa, Etappe eins!",
    "productImg": "assets/hundetreppe.jpg",
    "productName": "EHEYCIGA Hundetreppe für kleine Hunde, 40 cm hoch",
    "productSub": "3 Stufen, gelenkschonend, hochdichter Schaumstoff, rutschfest, grau",
    "reasons": [
      "Gelenkschonend: drei flache Stufen statt Sprung aufs Sofa oder Bett",
      "Hochdichter Schaumstoff – stabil und trotzdem angenehm weich",
      "Rutschfest und 40 cm hoch – ideal für kleine Hunde"
    ],
    "link": "https://link.amazon/B06L3kaq6",
    "pageTitle": "Louis empfiehlt: EHEYCIGA Hundetreppe – ASK THE DOGS"
  },
  {
    "id": "leckerlibeutel",
    "category": "Spielen & Training",
    "dogKey": "felix",
    "dogName": "Felix",
    "dogBreed": "West Highland White Terrier",
    "quote": "Rückruf? Klappt bei mir PERFEKT – wenn die TASCHE dabei ist!",
    "productImg": "assets/leckerlibeutel.jpg",
    "productName": "funPETic Futterbeutel, Leckerli-Tasche mit 4 Fächern",
    "productSub": "4 Tragevarianten, wasserabweisend, mit Kotbeutelspender",
    "reasons": [
      "4 Fächer: Leckerlis, Schlüssel und Kleinkram sind immer griffbereit",
      "4 Tragevarianten – Bauchgurt, Schultergurt, Gürtelclip oder Gürtelschlaufe",
      "Wasserabweisend und mit Kotbeutelspender – ideal für Training und Spaziergang"
    ],
    "link": "https://link.amazon/B0eT6HxXe",
    "pageTitle": "Felix empfiehlt: funPETic Futterbeutel – ASK THE DOGS"
  },
  {
    "id": "trinkflasche",
    "category": "Unterwegs & Auto",
    "dogKey": "roqsy",
    "dogName": "Roqsy",
    "dogBreed": "Bolonka Zwetna",
    "quote": "Heute geht's auf den Berg, juhuuu!",
    "productImg": "assets/trinkflasche.jpg",
    "productName": "Hunde-Trinkflasche für unterwegs, 1 Liter, Edelstahl",
    "productSub": "3-in-1 mit Wassernapf und Futternapf, doppelwandig isoliert",
    "reasons": [
      "3-in-1: Flasche, Wassernapf und Futternapf in einem – nur ein Teil im Rucksack",
      "Edelstahl, doppelwandig isoliert – 1 Liter Wasser für Wanderung, Spaziergang und Camping",
      "Näpfe abschraubbar und spülmaschinengeeignet"
    ],
    "link": "https://link.amazon/B03XU2uGr",
    "pageTitle": "Roqsy empfiehlt: Hunde-Trinkflasche 3-in-1 – ASK THE DOGS"
  },
  {
    "id": "futterdummy",
    "category": "Spielen & Training",
    "dogKey": "luna",
    "dogName": "Luna",
    "dogBreed": "Golden Retriever",
    "quote": "Werfen – holen – bringen – und wieder von vorn! Das liebe ich!",
    "productImg": "assets/futterdummy.jpg",
    "productName": "GIZZY Futterdummy, orange, für Training & Apportieren",
    "productSub": "strapazierfähiges Nylon, ca. 24 cm, mit Weitwurfschlaufe und Reflektor",
    "reasons": [
      "Strapazierfähiges Nylon, weich im Maul – robust für Apportieren und Training",
      "Weitwurfschlaufe und Reflektor – gut zu werfen und auch in der Dämmerung sichtbar",
      "Reißverschluss-Fach (ca. 770 ml) zum Befüllen mit Leckerlis"
    ],
    "link": "https://link.amazon/B00Q4V7uC",
    "pageTitle": "Luna empfiehlt: GIZZY Futterdummy – ASK THE DOGS"
  },
  {
    "id": "chuckit-glow",
    "category": "Spielen & Training",
    "dogKey": "felix",
    "dogName": "Felix",
    "dogBreed": "West Highland White Terrier",
    "quote": "Ballspielen trotz Dunkelheit? Mit dem Chuckit Glow sooo ein Spaß!",
    "productImg": "assets/chuckit-glow.jpg",
    "productName": "Chuckit! Max Glow Ball, Small (5,2 cm)",
    "productSub": "leuchtet im Dunkeln, zum Apportieren bei Dunkelheit",
    "reasons": [
      "Leuchtet im Dunkeln – Ballspielen und Apportieren auch in der Dämmerung",
      "Tagsüber im Licht aufladen (mind. 3 Minuten), dann leuchtet er abends von selbst",
      "Small mit 5,2 cm – passend für kleine Hunde"
    ],
    "description": "Der Chuckit! Max Glow Ball ist ein Apportierball, der im Dunkeln leuchtet. Er lädt sich bei Tageslicht oder unter einer Lampe auf und gibt das Licht danach wieder ab – ideal für Spaziergänge in der Dämmerung und in der dunklen Jahreszeit. In der Größe Small (5,2 cm) ist er für kleine Hunde wie Felix gemacht.",
    "benefits": [
      "Leuchtet im Dunkeln – du siehst jederzeit, wo der Ball liegt und wohin dein Hund rennt",
      "Einfach aufzuladen: mindestens 3 Minuten ins Licht halten, dann leuchtet er abends von selbst",
      "Ballspielen und Apportieren auch an dunklen Morgen und Abenden",
      "Small mit 5,2 cm – passende Größe für kleine Hunde",
      "Lässt die Leuchtkraft nach: einfach wieder kurz ins Licht halten"
    ],
    "suitable": "Für kleine Hunde, die gern Bällen hinterherjagen, und für alle, die im Herbst und Winter früh morgens oder nach der Arbeit unterwegs sind. Für mittelgroße und große Hunde gibt es den Ball in größeren Varianten.",
    "link": "https://link.amazon/B00wcAB8r",
    "pageTitle": "Felix empfiehlt: Chuckit! Max Glow Ball – ASK THE DOGS"
  },
  {
    "id": "zahnpflege-fingerpads",
    "category": "Pflege & Fell",
    "dogKey": "roqsy",
    "dogName": "Roqsy",
    "dogBreed": "Bolonka Zwetna",
    "quote": "Mein Lächeln ist mein Kapital. Gepflegt wird es mit dem Finger-Pad. Ohne Bürste. Ohne Drama.",
    "productImg": "assets/zahnpflege-fingerpads.jpg",
    "productName": "Canosept Zahnpflege Finger-Pads für Hunde",
    "productSub": "50 Stück, reinigen mit dem Finger – ohne Zahnbürste",
    "reasons": [
      "Reinigen mit dem Finger – ganz ohne Zahnbürste und Zahnpasta",
      "Reduzieren die Bildung von Plaque und fördern frischen Atem",
      "50 Stück in praktischer Spender-Box"
    ],
    "description": "Die Canosept Zahnpflege Finger-Pads sind Fingerlinge zur Zahnreinigung für Hunde. Du streifst ein Pad über den Finger und reinigst damit die Zähne – ohne Zahnbürste und ohne Zahnpasta. Laut Hersteller reduzieren sie die Bildung von Plaque und helfen gegen Mundgeruch. 50 Stück liegen in einer praktischen Spender-Box.",
    "benefits": [
      "Einfache Anwendung: Pad auf den Finger, Zähne reinigen – kein Hantieren mit Zahnbürste und Zahnpasta",
      "Reduzieren die Bildung von Plaque",
      "Fördern frischen Atem und wirken gegen Mundgeruch",
      "50 Stück in der Spender-Box – reicht für viele Anwendungen",
      "Laut Produktangaben für alle Altersklassen geeignet"
    ],
    "suitable": "Für alle Hunde, die eine Zahnbürste nicht mögen oder bei denen das Putzen damit schwierig ist – und für alle, die die Zahnpflege einfach und ohne Drama in den Alltag einbauen möchten.",
    "link": "https://link.amazon/B009wbIUe",
    "pageTitle": "Roqsy empfiehlt: Canosept Zahnpflege Finger-Pads – ASK THE DOGS"
  },
  {
    "id": "napfunterlage-sanozoo",
    "category": "Fressen & Trinken",
    "dogKey": "louis",
    "dogName": "Louis",
    "dogBreed": "Französische Bulldogge",
    "quote": "Ich schlabbere – oui – ich geb's zu. Früher gab es Überschwemmung. Heute fängt die MATTE alles auf.",
    "productImg": "assets/napfunterlage-sanozoo.jpg",
    "productName": "SANOZOO Napfunterlage",
    "productSub": "beidseitig rutschfest, wasserundurchlässig, waschbar – Made in Germany",
    "reasons": [
      "Beidseitig rutschfest – Napf und Matte bleiben an Ort und Stelle",
      "Wasserundurchlässig und waschbar, auch in der Spül- oder Waschmaschine (bis 60 Grad)",
      "Öko-Tex-100-zertifiziert und Made in Germany"
    ],
    "description": "Die SANOZOO Napfunterlage fängt verschüttetes Wasser und Futter auf und schützt so den Boden. Sie ist beidseitig rutschfest und wasserundurchlässig, sodass der Napf nicht wandert und nichts durchsickert. Zum Reinigen genügt Abwischen oder Abspülen, für gründliche Sauberkeit darf sie in die Spül- oder Waschmaschine (bis 60 Grad). Es gibt sie in über 200 Kombinationen aus Farbe, Form und Größe, und sie lässt sich bei Bedarf zuschneiden.",
    "benefits": [
      "Beidseitig rutschfest – hält den Napf auch bei sehr aktiven Hunden an Ort und Stelle",
      "Wasserundurchlässig – schützt den Boden vor Wasser und Futterresten",
      "Einfach zu reinigen: abwischen, abspülen oder in die Spül- bzw. Waschmaschine (bis 60 Grad)",
      "Öko-Tex-100-zertifiziert, frei von schädlichen Chemikalien, Farbstoffen, Gummi und Silikonen",
      "Made in Germany, in über 200 Kombinationen aus Farbe, Form und Größe, zuschneidbar",
      "Auch outdoor geeignet und platzsparend zusammenrollbar für unterwegs"
    ],
    "suitable": "Für alle Hunde, die beim Trinken und Fressen gern kleckern und schlabbern, und für Halter, die einen trockenen Boden möchten. Laut Hersteller auch ideal für ältere Hunde, denen das Stehen nicht mehr so leichtfällt. Wähle Farbe, Form und Größe passend zu Napf und Wohnung.",
    "link": "https://link.amazon/B02qLI3VE",
    "pageTitle": "Louis empfiehlt: SANOZOO Napfunterlage – ASK THE DOGS"
  },
  {
    "id": "ivvi-probiotic",
    "category": "Wohlbefinden & Komfort",
    "dogKey": "roqsy",
    "dogName": "Roqsy",
    "dogBreed": "Bolonka Zwetna",
    "quote": "Lippen lecken, schlucken, schmatzen, nachts keine Ruhe! Ich mag kein Feuerwerk. Schon gar nicht im Bauch! Wenn auch dein Hund ein Feuerwerk im Bauch hat: Versuch's mit ivvi Probiotic – mir hilft es!",
    "productImg": "assets/probiotic-ivvi.jpg",
    "productName": "ivvi PROBIOTIC Hunde-Leckerli",
    "productSub": "Probiotika als Leckerli – 60 Snacks mit Huhn, Kürbis & Leinsamen",
    "reasons": [
      "Reguliert die Darmflora mit 2 Probiotikastämmen (Bacillus subtilis & Enterococcus faecium)",
      "Reich an Kürbisfleisch, Leinsamen und Hafer für eine gesunde Verdauung",
      "Als tägliches Leckerli einfach zu füttern – keine Kapseln oder Pulver nötig"
    ],
    "description": "ivvi PROBIOTIC sind Probiotika im Leckerli-Format: 60 Snacks (270 g) mit Huhn, Kürbis und Leinsamen. Laut Hersteller enthalten sie zwei Probiotikastämme sowie MicroFOS ULTRA, eine Kombination aus Präbiotika FOS, MOS und Beta-Glucan, die die Mikroflora des Darms unterstützt. Dazu kommen Kürbisfleisch, Leinsamen, Hafer und Kürbiskerne als Quelle von Ballaststoffen, Vitaminen und Antioxidantien.",
    "benefits": [
      "2 Probiotikastämme (Bacillus subtilis und Enterococcus faecium) zur Regulierung der Darm- und Verdauungsgesundheit",
      "MicroFOS ULTRA: Kombination aus Präbiotika FOS, MOS und Beta-Glucan zur Unterstützung der Mikroflora des Darms",
      "Kürbisfleisch – reich an löslichen und unlöslichen Ballaststoffen für eine gut funktionierende Verdauung",
      "Leinsamen – eine Kulturpflanze, reich an Ballaststoffen und Omega-3-Fettsäuren",
      "Hafer mit Beta-Glucan und Kürbiskerne mit Vitaminen, Ballaststoffen und Antioxidantien",
      "60 Snacks mit Huhn – als Leckerli leicht zu geben"
    ],
    "suitable": "Für Hunde, deren Bauch öfter mal Theater macht, und für Halter, die die Darmflora ihres Hundes mit einem Leckerli statt mit Pulver oder Tabletten unterstützen möchten. Bei anhaltenden Verdauungsproblemen bitte den Tierarzt fragen.",
    "link": "https://link.amazon/B085SCnu9",
    "pageTitle": "Roqsy empfiehlt: ivvi PROBIOTIC – ASK THE DOGS"
  },
  {
    "id": "kauspielzeug-buygoo",
    "category": "Spielen & Training",
    "dogKey": "felix",
    "dogName": "Felix",
    "dogBreed": "West Highland White Terrier",
    "quote": "Tauziehen ist ganz einfach. Wer loslässt, verliert. Ich lasse nie los. Hihi.",
    "productImg": "assets/kauspielzeug-buygoo.jpg",
    "productName": "BUYGOO Kauspielzeug-Set",
    "productSub": "6 Spielzeuge aus Baumwollseil zum Kauen, Werfen und Zerren",
    "reasons": [
      "6 verschiedene Spielzeuge in einem Set – Tauziehen, Werfen und Kauen mit Abwechslung",
      "Aus Baumwollseil, griffig für kleine Hundekiefer",
      "Verschiedene Formen und Größen von 6 bis 29 cm"
    ],
    "description": "Das BUYGOO Kauspielzeug-Set enthält sechs Spielzeuge aus Baumwollseil: Seile mit Griff und Knoten, Hantel, Knotenball und Zugschlaufen. Sie eignen sich zum Zerren, Werfen und Kauen und sind laut Produktbild griffig für kleine Hundekiefer. Mit sechs verschiedenen Formen ist für jede Spielrunde etwas dabei – vom Tauziehen mit dem Menschen bis zum Kauen allein.",
    "benefits": [
      "6 Spielzeuge in einem Set – viel Abwechslung für wenig Geld",
      "Aus Baumwollseil, griffig für kleine Hundekiefer",
      "Zum Zerren (Tauziehen), Werfen und Kauen geeignet",
      "Verschiedene Formen: Seile mit Knoten, Hantel, Zugschlaufen und Knotenball",
      "Größen von ca. 6 cm (Ball) bis 29 cm – handlich für kleine und mittlere Hunde",
      "Bunt in Grün, Blau und Orange – gut zu sehen und zu finden"
    ],
    "suitable": "Für verspielte Hunde, die gern zerren, tauziehen und kauen, vor allem kleine und mittelgroße Rassen. Beim Spielen bitte dabeibleiben und das Spielzeug austauschen, sobald es kaputt geht oder sich Fäden lösen.",
    "link": "https://link.amazon/B0czmoMs6",
    "pageTitle": "Felix empfiehlt: BUYGOO Kauspielzeug-Set – ASK THE DOGS"
  },
  {
    "id": "regenmantel-trixie",
    "category": "Kleidung & Zubehör",
    "dogKey": "frida",
    "dogName": "Frida",
    "dogBreed": "Riesenschnauzer, Senior",
    "quote": "Ich bin ein Riesenschnauzer, und ich bin nicht aus Zucker. Aber nass werde ich trotzdem nicht gern! Wenn auch dein Hund bei Regen ungern nass wird: Der Trixie Regenmantel Vimy hält ihn trocken!",
    "productImg": "assets/regenmantel-trixie.jpg",
    "productName": "TRIXIE Hunde-Regenmantel Vimy",
    "productSub": "wasserdicht und windundurchlässig, mit reflektierenden Elementen, verstellbar",
    "reasons": [
      "Wasserdicht und windundurchlässig – schützt vor Nässe und Kälte",
      "Reflektierende Elemente und auffällige Farbe für mehr Sicherheit im Dunkeln",
      "Schnalle am Bauchgurt – schnell an- und auszuziehen und individuell verstellbar"
    ],
    "description": "Der TRIXIE Regenmantel Vimy hält Hunde bei Regen trocken. Das Material ist laut Hersteller wasserdicht und windundurchlässig und schützt so vor Nässe und Kälte, besonders wetterempfindliche, kurzhaarige und ältere Hunde. Reflektierende Elemente und die auffällige Farbe sorgen im Herbst und Winter für mehr Sicherheit im Dunkeln. Über die Schnalle am Bauchgurt lässt sich der Mantel schnell an- und ausziehen und individuell anpassen.",
    "benefits": [
      "Wasserdicht und windundurchlässig – schützt vor Nässe und Kälte",
      "Reflektierende Elemente und auffällige Farbe – mehr Sicherheit im Dunkeln",
      "Schnalle am Bauchgurt – schnell an- und auszuziehen",
      "Individuell verstellbar für eine gute Passform",
      "Pflegeleicht: Schmutz lässt sich abwischen, bei 30 Grad waschbar",
      "In verschiedenen Größen erhältlich – achte auf Rückenlänge und Bauchumfang deines Hundes"
    ],
    "suitable": "Für Hunde, die bei Regen ungern nass werden, besonders für wetterempfindliche, kurzhaarige und ältere Hunde. Miss vor dem Kauf Rückenlänge und Bauchumfang deines Hundes und wähle danach die passende Größe.",
    "link": "https://link.amazon/B09NVTtt6",
    "pageTitle": "Frida empfiehlt: TRIXIE Hunde-Regenmantel Vimy – ASK THE DOGS"
  },
  {
    "id": "fellpflegehandschuh-drzoo",
    "category": "Pflege & Fell",
    "dogKey": "louis",
    "dogName": "Louis",
    "dogBreed": "Französische Bulldogge",
    "quote": "Mmm. Streicheln mit Mehrwert. Frauchen trägt einen Handschuh, der meine losen Haare mitnimmt. Ich bekomme mehr Streicheleinheiten. Das Sofa bekommt weniger Haare. Win-win. Oui.",
    "productImg": "assets/fellpflegehandschuh-drzoo.jpg",
    "productName": "DR Zoo Fellpflegehandschuh",
    "productSub": "Handschuh-Paar mit weichen Noppen – Haare einfach abziehen",
    "reasons": [
      "748 weiche Noppen schonen Haut und Fell – das Fell haftet am Handschuh und lässt sich wie ein Teppich abziehen",
      "Für Kurz- und Langhaar, trockenes und nasses Fell",
      "Streicheln und Fellpflege in einem – viele Hunde lieben es"
    ],
    "description": "Der DR Zoo Fellpflegehandschuh verbindet Streicheln und Fellpflege: Du streichelst deinen Hund wie gewohnt, und der Handschuh nimmt dabei lose Haare mit. Laut Hersteller haben beide Handflächen insgesamt 748 weiche Noppen, die Haut und Fell schonen. Das Fell bleibt am Handschuh haften und lässt sich danach wie ein Teppich abziehen. Er wird als Paar mit Klettverschluss geliefert, in den Größen S, M und L, und ist eine deutsche Marke.",
    "benefits": [
      "Streicheln mit Mehrwert – lose Haare bleiben im Handschuh statt auf dem Sofa",
      "748 weiche Noppen auf beiden Handflächen schonen Haut und Fell",
      "Fell haftet am Handschuh und lässt sich wie ein Teppich abziehen",
      "Für Kurz- und Langhaar, trockenes und nasses Fell – täglich anwendbar, auch im Fellwechsel",
      "Handschuh-Paar in den Größen S, M und L mit Klettverschluss – beidhändig nutzbar",
      "Deutsche Marke – auch für Katzen, Pferde und Kleintiere geeignet"
    ],
    "suitable": "Für alle Hunde, die gern gestreichelt werden und haaren, vor allem für Kurzhaar- und Langhaarrassen im Fellwechsel, und für alle, die weniger Haare auf Sofa und Kleidung möchten. Wähle die Größe passend zu deiner Hand.",
    "link": "https://link.amazon/B0aL4rdss",
    "pageTitle": "Louis empfiehlt: DR Zoo Fellpflegehandschuh – ASK THE DOGS"
  },
  {
    "id": "hundepullover-hunter",
    "category": "Kleidung & Zubehör",
    "dogKey": "felix",
    "dogName": "Felix",
    "dogBreed": "West Highland White Terrier",
    "quote": "Frauchen sagt: Es hat –3 Grad – dir ist kalt. Ich sage: Ich bin ein Westie. Mir ist nie kalt. Aber schön kuschelig ist er schon. Pscht – das bleibt unter uns. Hihi.",
    "productImg": "assets/hundepullover-hunter.jpg",
    "productName": "HUNTER Genf Hundepullover",
    "productSub": "pflegeleicht und elastisch, mit umschlagbarem Rollkragen",
    "reasons": [
      "Weicher Strickpullover – hält warm bei kühlem Wetter",
      "Elastisch und anschmiegsam – volle Bewegungsfreiheit, ohne einzuengen",
      "Pflegeleicht: bei 30 °C in der Maschine waschbar"
    ],
    "description": "Der HUNTER Genf ist ein weicher Strickpullover aus Polyester für kalte Tage. Das elastische Material passt sich an und lässt deinem Hund volle Bewegungsfreiheit. Der hohe Kragen lässt sich individuell umschlagen, und die geschlossene Bauchseite gibt zusätzlichen Schutz vor Kälte. Der Pullover ist pflegeleicht und bei 30 °C in der Maschine waschbar.",
    "benefits": [
      "Weicher Strickpullover – kuschelige Wärme an kalten Tagen",
      "Elastisches, anschmiegsames Material – volle Bewegungsfreiheit",
      "Hoher, individuell umschlagbarer Rollkragen",
      "Geschlossene Bauchseite für zusätzlichen Kälteschutz",
      "Pflegeleicht: bei 30 °C in der Maschine waschbar",
      "Stilvoller Look in Anthrazit – in mehreren Größen erhältlich"
    ],
    "suitable": "Für Hunde, die bei kühlem Wetter einen warmen, bequemen Pullover brauchen – oder die einfach gern gut aussehen. Miss vor dem Kauf Halsumfang, Bauchumfang und Rückenlänge deines Hundes. Die in diesem Beitrag verlinkte Größe 25 passt zu Halsumfang 20–27 cm, Bauchumfang 33–41 cm und Rückenlänge 25 cm.",
    "link": "https://link.amazon/B09WFIipn",
    "pageTitle": "Felix empfiehlt: HUNTER Genf Hundepullover – ASK THE DOGS"
  },
  {
    "id": "rollleine-flexi",
    "category": "Unterwegs & Auto",
    "dogKey": "louis",
    "dogName": "Louis",
    "dogBreed": "Französische Bulldogge",
    "quote": "Frauchen hat eine Roll-Leine gekauft. Acht Meter Auslauf! Jetzt gehe ICH spazieren, und Frauchen kommt mit. Oui.",
    "productImg": "assets/rollleine-flexi.jpg",
    "productName": "flexi Classic S Roll-Leine, 8 m",
    "productSub": "die original flexi Leine, Made in Germany, für Hunde bis 12 kg",
    "reasons": [
      "8 m Seil – viel Auslauf beim Spaziergang",
      "Die original flexi Leine, seit 1973, Made in Germany",
      "Größe S für Hunde bis 12 kg"
    ],
    "description": "Die flexi Classic in Größe S ist eine Roll-Leine mit 8 m Seil in Schwarz, geeignet für Hunde bis 12 kg. Dein Hund bekommt Auslauf, um seine Umgebung zu erkunden, und du behältst dabei die Kontrolle. Laut Hersteller entsteht jede original flexi Leine im eigenen Werk in Bargteheide bei Hamburg und wird im firmeneigenen Testzentrum auf Sicherheit und Funktion geprüft.",
    "benefits": [
      "8 m Seil – mehr Freiheit beim Schnuppern und Erkunden",
      "Dein Hund erkundet, du behältst jederzeit die Kontrolle",
      "Größe S für Hunde bis 12 kg",
      "Die original flexi Leine – seit 1973, Made in Germany",
      "Vom Hersteller im eigenen Testzentrum auf Sicherheit und Funktion geprüft",
      "Robuste Konstruktion für den täglichen Einsatz – kurze Runde oder lange Tour"
    ],
    "suitable": "Für Hunde bis 12 kg, die auf Spaziergängen gern schnuppern und die Umgebung erkunden, und für alle, die ihrem Hund mehr Auslauf geben möchten. Eine Roll-Leine eignet sich nur dort, wo Leinenführung mit viel Auslauf erlaubt und sicher ist. Achte auf das maximale Hundegewicht der gewählten Größe.",
    "link": "https://link.amazon/B08sJ4PPW",
    "pageTitle": "Louis empfiehlt: flexi Classic S Roll-Leine 8 m – ASK THE DOGS"
  },
  {
    "id": "chuckit-ultra-ball",
    "category": "Spielen & Training",
    "dogKey": "luna",
    "dogName": "Luna",
    "dogBreed": "Golden Retriever",
    "quote": "Zwei Bälle. Ein Hund. Frauchen wirft. Ich bringe. Sie wirft. Ich bringe. Ich nenne das: Dauerauftrag. Für immer und ewig – haha.",
    "productImg": "assets/chuckit-ultra-ball.jpg",
    "productName": "Chuckit! Ultra Ball Medium, 2er-Pack",
    "productSub": "Apportierball aus Gummi, schwimmt, hohe Sprungkraft",
    "reasons": [
      "Dicker Gummikern für ausdauerndes Apportieren",
      "Hohe Sprungkraft und schwimmfähig – für Wiese und Wasser",
      "Leuchtend orange-blaue Farben, gut zu finden"
    ],
    "description": "Der Chuckit! Ultra Ball in Größe Medium kommt als 2er-Pack. Laut Hersteller besteht er aus Naturkautschuk mit einem dicken Gummikern, springt hoch, schwimmt auf dem Wasser und ist durch die orange-blauen Farben in hohem Gras oder auf dem Wasser gut zu sehen. Die glatte Gummioberfläche ist leicht zu reinigen. Der Ball ist mit den Chuckit! Ballwerfern (Launchern) kompatibel, die du separat kaufen kannst.",
    "benefits": [
      "2 Bälle im Pack – einer zum Werfen, einer zum Bringen",
      "Dicker Gummikern und stabile Wände für langes Spielen",
      "Hohe Sprungkraft durch hochfedernden Naturkautschuk",
      "Schwimmt auf dem Wasser – auch für See und Pool geeignet",
      "Leuchtend orange und blau – in Gras und Wasser gut zu finden",
      "Kompatibel mit Chuckit! Ballwerfern (separat erhältlich)"
    ],
    "suitable": "Für Hunde, die gern apportieren, besonders für mittelgroße und große Hunde, die Land- und Wasserspiele lieben. Beachte die Größe: Die Ausführung Medium ist ein Ball in mittlerer Größe, es gibt den Ball auch in kleineren und größeren Varianten. Benutze Spielzeug nur unter deiner Aufsicht.",
    "link": "https://link.amazon/B0gNXoEkG",
    "pageTitle": "Luna empfiehlt: Chuckit! Ultra Ball Medium – ASK THE DOGS"
  },
  {
    "id": "enzymreiniger-hauszauber",
    "category": "Wohlbefinden & Komfort",
    "dogKey": "felix",
    "dogName": "Felix",
    "dogBreed": "West Highland White Terrier",
    "quote": "Ich dufte. Nach Gartenloch, Pfütze und Fuchs – meine eigene Kreation – hihi. Frauchen nennt es Gestank. Und sprüht ein Zeug auf den Teppich, das Gerüche löst. Mein Duft – weg. So schade – schnief.",
    "productImg": "assets/enzymreiniger-hauszauber.jpg",
    "productName": "hauszauber Enzymreiniger, 1 l",
    "productSub": "Geruchsentferner für Polster, Textilien und Böden",
    "reasons": [
      "Enzyme neutralisieren üble Gerüche, statt sie nur zu überdecken",
      "Sprühfertig für Polster, Textilien und Böden",
      "Frischer Duft nach dem Spaziergang im Flur"
    ],
    "description": "Der hauszauber Enzymreiniger ist ein Geruchsentferner in der 1-Liter-Sprühflasche. Laut Hersteller neutralisiert er mithilfe von Enzymen üble Gerüche, zum Beispiel von Hundeurin oder Katzenurin, auf Sofa, Teppich, Textilien und Böden und hinterlässt einen frischen Wäscheduft. Die Flasche reicht laut Angabe für bis zu 1.500 Sprühstöße. Der Reiniger wird in Deutschland hergestellt.",
    "benefits": [
      "Neutralisiert Gerüche, statt sie nur zu überdecken",
      "Für Polster, Textilien und Böden geeignet",
      "Sprühfertig in der 1-Liter-Flasche",
      "Bis zu 1.500 Sprühstöße pro Flasche",
      "Frischer Duft, der nicht aufdringlich wirkt",
      "Hergestellt in Deutschland"
    ],
    "suitable": "Für alle, die Hundegeruch oder Urinflecken aus Teppich, Sofa oder Textilien entfernen möchten. Teste den Reiniger vorab an einer unauffälligen Stelle. Laut Produktseite enthält er Duftstoffe (Hexylsalicylat), die allergische Reaktionen hervorrufen können, und das Sicherheitsdatenblatt gibt es auf Anfrage. Bewahre ihn außerhalb der Reichweite von Hunden auf.",
    "link": "https://link.amazon/B0g2NzuUX",
    "pageTitle": "Felix empfiehlt: hauszauber Enzymreiniger – ASK THE DOGS"
  },
  {
    "id": "printplanet-adventskalender",
    "category": "Fressen & Trinken",
    "dogKey": "louis",
    "dogName": "Louis",
    "dogBreed": "Französische Bulldogge",
    "quote": "Frauchen ist im Dezember-Modus. Sie rennt, sie zählt, sie schreibt Listen! Ich sitze hier und frage mich: Wozu der Stress? Ein Tag, ein Türchen. Und wenn's sein muss – ein Tag, zwei Türchen. Zu spät gibt's nicht. N'est-ce pas?",
    "productImg": "assets/printplanet-adventskalender.jpg",
    "productName": "printplanet Hunde-Adventskalender „Mir doch egal“",
    "productSub": "24 Türchen mit Leckerlis und humorvollem Spruch",
    "reasons": [
      "24 verschiedene Überraschungen statt immer dasselbe Leckerli",
      "Laut Anbieter ohne Konservierungsstoffe, nur hochwertige Zutaten",
      "Der humorvolle Spruch ist auch für Menschen ein Blickfang"
    ],
    "description": "Der printplanet Hunde-Adventskalender im Motiv „Mir doch egal, ob ich ein Hund bin, ich will trotzdem einen Adventskalender“ ist mit Marken-Leckerlis von Animal Lovers gefüllt. Hinter den 24 Türchen warten laut Anbieter verschiedene Überraschungen, ohne Konservierungsstoffe und nur mit hochwertigen Zutaten. Der Kalender misst 32,5 × 22,5 × 2,7 cm.",
    "benefits": [
      "24 Türchen mit verschiedenen Leckerli-Überraschungen",
      "Gefüllt mit Marken-Leckerlis von Animal Lovers",
      "Laut Anbieter ohne Konservierungsstoffe",
      "Humorvoller Spruch als Blickfang",
      "Maße: 32,5 × 22,5 × 2,7 cm",
      "Weitere Hunderassen-Motive sind bei Amazon über die Suche zu finden"
    ],
    "suitable": "Für Hunde, die sich auf ein tägliches Türchen bis Weihnachten freuen sollen. Hinweise zu Zutaten und Fütterung stehen auf der Amazon-Produktseite. Gib die Leckerlis in Maßen und achte darauf, dass sie zu deinem Hund passen, etwa bei Unverträglichkeiten.",
    "link": "https://link.amazon/B0bq6d8ih",
    "pageTitle": "Louis empfiehlt: printplanet Hunde-Adventskalender – ASK THE DOGS"
  },
  {
    "id": "feandrea-hundebett",
    "category": "Wohlbefinden & Komfort",
    "dogKey": "roqsy",
    "dogName": "Roqsy",
    "dogBreed": "Bolonka Zwetna",
    "quote": "Frauchen sagt: Roqsy, Gassi! Ich sage nichts. Ich schaue nur. Ich hab' mich eingegraben. Draußen ist es kalt. Hier ist Flausch. Ich bleib hier.",
    "productImg": "assets/feandrea-hundebett.jpg",
    "productName": "Feandrea Hundebett flauschig, 60 cm",
    "productSub": "Rundes Plüschbett in Hyazinthgrau, waschbar",
    "reasons": [
      "Langer, weicher Plüsch und erhöhte Ränder – ein warmer Rückzugsort",
      "Bezug und Innenkissen sind waschbar, Polsterung herausnehmbar",
      "Rutschfeste Unterseite mit Gumminoppen"
    ],
    "description": "Das Feandrea Hundebett ist ein rundes Donut-Bett in Hyazinthgrau mit 60 cm Durchmesser. Laut Hersteller hat es 4 cm langen Plüsch, eine weiche PP-Baumwollfüllung und erhöhte Ränder, die Geborgenheit geben. Die Polsterung in der Mitte lässt sich herausnehmen: Über den Reißverschluss an der Unterseite kann der Bezug abgenommen und zusammen mit dem Innenkissen gewaschen werden. Die Unterseite hat Gumminoppen gegen Verrutschen.",
    "benefits": [
      "Weicher, langer Plüsch zum Eingraben und Kuscheln",
      "Erhöhte Ränder als Rückzugsort",
      "Bezug mit Reißverschluss, Bezug und Innenkissen waschbar",
      "Polsterung in der Mitte herausnehmbar",
      "Rutschfeste Unterseite mit Gumminoppen",
      "Rundes Format mit 60 cm Durchmesser"
    ],
    "suitable": "Für kleine Hunde und Katzen, die gern kuschelig und geschützt liegen. Laut Hersteller ist das Bett für Hunde und Katzen bis 11 kg ausgelegt. Miss deinen Hund vorher aus, damit er in der Größe von 60 cm bequem Platz hat. Wenn dein Hund gern kaut, behalte ihn im Blick.",
    "link": "https://link.amazon/B05TD4qJX",
    "pageTitle": "Roqsy empfiehlt: Feandrea Hundebett – ASK THE DOGS"
  },
  {
    "id": "reavet-pflegetuecher",
    "category": "Pflege & Fell",
    "dogKey": "roqsy",
    "dogName": "Roqsy",
    "dogBreed": "Bolonka Zwetna",
    "quote": "Wenn wir im Winter heimkommen, gibt es immer einen Pfotenwisch – mit Feuchttüchern, wenn's draußen trocken ist. Wenn's salznass ist, bekommen meine Pfoten ein lauwarmes Bad.",
    "productImg": "assets/reavet-pflegetuecher.jpg",
    "productName": "ReaVET Premium Pflegetücher, 100 Stück",
    "productSub": "Extra große, parfümfreie Feuchttücher mit Aloe Vera",
    "reasons": [
      "Extra groß (20 × 26 cm) – ein Tuch reicht für mehrere Pfoten",
      "Laut Anbieter weich, reißfest und parfümfrei",
      "100 Stück im Spenderbeutel zum Wiederverschließen"
    ],
    "description": "Die ReaVET Premium Pflegetücher sind extra große Feuchttücher für Hunde und kommen im 100er-Pack. Laut Anbieter sind sie mit natürlicher Aloe Vera ausgestattet, parfümfrei, reißfest und weich. Mit einem Format von 20 × 26 cm eignen sie sich für den schnellen Pfotenwisch nach dem Spaziergang oder zwischendurch für Fell und Körper.",
    "benefits": [
      "100 Tücher pro Packung",
      "Extra groß, 20 × 26 cm",
      "Mit natürlicher Aloe Vera",
      "Parfümfrei",
      "Reißfest und weich",
      "Praktisch für den Pfotenwisch nach dem Gassi"
    ],
    "suitable": "Für Hunde, deren Pfoten nach dem Spaziergang schnell gesäubert werden sollen, etwa wenn es draußen nass oder schmutzig ist. Bei salznassen Wegen im Winter ist ein lauwarmes Pfotenbad gründlicher. Wenn die Haut deines Hundes gereizt oder verletzt ist, lass dich tierärztlich beraten.",
    "link": "https://link.amazon/B0hlKSGxJ",
    "pageTitle": "Roqsy empfiehlt: ReaVET Premium Pflegetücher – ASK THE DOGS"
  },
  {
    "id": "osdue-schnueffelteppich-39",
    "category": "Spielen & Training",
    "dogKey": "felix",
    "dogName": "Felix",
    "dogBreed": "West Highland White Terrier",
    "quote": "Juhuuu! Ich darf offiziell schnüffeln! Draußen heißt es immer: Felix, mach weiter! Felix, komm schon! Und bei DEM Wetter macht es auch KEINEN Spaß! Aber hier? Frauchen versteckt Leckerlis im Schnüffelteppich, und ich darf sie suchen! Mit Erlaubnis. Und ohne Eile. Das macht Spaß! Hihi.",
    "productImg": "assets/osdue-schnueffelteppich-39.jpg",
    "productName": "OSDUE Schnüffelteppich, 39 × 39 cm",
    "productSub": "Zum Verstecken von Leckerlis, Trainingsmatte für alle Hunderassen",
    "reasons": [
      "Leckerlis lassen sich in Blüten und Falten verstecken – zum Suchen und Schnüffeln",
      "Beschäftigung für drinnen, auch bei schlechtem Wetter",
      "Mit 39 × 39 cm handlich und für alle Hunderassen gedacht"
    ],
    "description": "Der OSDUE Schnüffelteppich ist eine interaktive Matte zum Verstecken von Leckerlis, gedacht als Beschäftigung und Trainingsmatte, auch für Welpen. Er misst 39 × 39 cm und ist laut Anbieter für alle Hunderassen geeignet. Die Leckerlis werden zwischen den Stoffblüten und Falten versteckt, dein Hund sucht sie mit der Nase, ganz in seinem Tempo.",
    "benefits": [
      "Interaktives Hundespielzeug zum Verstecken von Leckerlis",
      "Trainingsmatte, auch für Welpen",
      "Für alle Hunderassen geeignet (laut Anbieter)",
      "Größe 39 × 39 cm",
      "Fordert die Nase und beschäftigt drinnen",
      "Bunte Stoffblüten und Falten als Verstecke"
    ],
    "suitable": "Für Hunde, die gern suchen und schnüffeln, auch an Regentagen oder wenn ein Spaziergang ausfällt. Beginne mit leicht erreichbaren Leckerlis und mache es nach und nach schwerer. Lass deinen Hund nur unter Aufsicht schnüffeln und achte darauf, dass er den Stoff nicht zerkaut oder frisst.",
    "link": "https://link.amazon/B017QKf8S",
    "pageTitle": "Felix empfiehlt: OSDUE Schnüffelteppich 39 × 39 cm – ASK THE DOGS"
  },
  {
    "id": "keewah-ausstecher-set",
    "category": "Fressen & Trinken",
    "dogKey": "luna",
    "dogName": "Luna",
    "dogBreed": "Golden Retriever",
    "quote": "Frauchen backt schon seit Tagen Weihnachtskekse. Aber heute bin ich dran! Heute backt sie Hundekekse! Mit Knochen, mit Pfoten und mit einem Hund, der aussieht wie ich. Fast. Die Weihnachtskekse sind nur für Menschen, mit Zucker und Schokolade. Meine sind nur für mich – mit Leberwurst – Mmmm. Backst auch du Hundekekse? Mit diesen Ausstechern wird es ein Fest! Die kann ich wirklich empfehlen!",
    "productImg": "assets/keewah-ausstecher-set.jpg",
    "productName": "Keewah Ausstecher-Set für Hundekekse, 3 Stück",
    "productSub": "Rostfreier Stahl, Formen Hund, Pfote und Knochen, spülmaschinengeeignet",
    "reasons": [
      "Drei Formen – Hund, Pfote und Knochen – für abwechslungsreiche Hundekekse",
      "Rostfreier Stahl mit scharfen Kanten für saubere Ränder",
      "Spülmaschinengeeignet und damit schnell wieder sauber"
    ],
    "description": "Das Keewah Ausstecher-Set besteht aus drei Formen aus rostfreiem Stahl: ein Hund, eine Pfote und ein Knochen. Damit lassen sich selbstgebackene Hundekekse ausstechen, zum Beispiel in der Weihnachtszeit. Laut Anbieter sind die Formen aus lebensmittelechtem Material und spülmaschinengeeignet.",
    "benefits": [
      "3-teiliges Set aus rostfreiem Stahl",
      "Formen: Hund, Pfote und Knochen",
      "Scharfe Kanten für saubere Hundekekse",
      "Spülmaschinengeeignet",
      "Auch als Motto für eine Hunde-Party oder Geschenk-Kekse gedacht",
      "Schöne Idee für gemeinsames Backen in der Adventszeit"
    ],
    "suitable": "Für alle, die Hundekekse selbst backen möchten. Verwende dafür ein hundegeeignetes Rezept ohne Zucker und ohne Schokolade, denn Schokolade ist für Hunde giftig. Menschenkekse sind nichts für Hunde. Beim Backen die Formen und heiße Bleche außer Reichweite deines Hundes halten.",
    "link": "https://link.amazon/B03LYHhhi",
    "recipe": { "url": "rezepte/hundekekse-mit-leberwurst.html", "label": "Rezeptidee: Hundekekse mit Leberwurst" },
    "pageTitle": "Luna empfiehlt: Keewah Ausstecher-Set für Hundekekse – ASK THE DOGS"
  },
  {
    "id": "weihnachts-halstuch-set",
    "category": "Kleidung & Zubehör",
    "dogKey": "louis",
    "dogName": "Louis",
    "dogBreed": "Französische Bulldogge",
    "quote": "Frauchen kommt mit einem Halstuch. Mit Weihnachtsmännern drauf! Bon. – Ein Hund von Welt trägt das mit Würde. – Und ehrlich? Es steht mir. – Oui. Trägt dein Hund zu Weihnachten auch ein Halstuch? Dieses Set hat zwei Stück, in verschiedenen Farben. Das kann ich wirklich empfehlen!",
    "productImg": "assets/weihnachts-halstuch-set.jpg",
    "productName": "Weihnachts-Halstuch für Hunde, 2er Set",
    "productSub": "Dreieckstuch 63 × 44 × 44 cm, 2 Designs, für kleine und mittelgroße Hunde",
    "reasons": [
      "Zwei Halstücher mit Weihnachtsmotiven in Rot und Grün im Set",
      "Dreieckstuch mit 63 × 44 × 44 cm für kleine und mittelgroße Hunde",
      "Schnell umgebunden – für Weihnachtsfotos und Spaziergänge in der Adventszeit"
    ],
    "description": "Das Set besteht aus zwei Dreieckstüchern für Hunde mit Weihnachtsmotiven wie Weihnachtsmännern, Socken und Zuckerstangen, ein Tuch in Rot und eines in Grün. Jedes Tuch misst 63 × 44 × 44 cm und ist laut Anbieter für kleine und mittelgroße Hunde gedacht.",
    "benefits": [
      "2 Halstücher im Set",
      "Zwei Designs: Rot und Grün mit Weihnachtsmotiven",
      "Dreieckstuch, Maße 63 × 44 × 44 cm",
      "Für kleine und mittelgroße Hunde (laut Anbieter)",
      "Weihnachtliche Motive wie Weihnachtsmänner und Zuckerstangen",
      "Passend für Weihnachtsfotos und die Adventszeit"
    ],
    "suitable": "Für kleine und mittelgroße Hunde, die zu Weihnachten ein Halstuch tragen dürfen. Binde das Tuch nicht zu eng und lass deinen Hund damit nicht unbeaufsichtigt, damit er es nicht zerkaut oder sich darin verfängt. Mit dem Maß von 63 × 44 × 44 cm sollte es deinem Hund bequem passen, miss vorher am besten den Halsumfang.",
    "link": "https://link.amazon/B0a6l1lOv",
    "pageTitle": "Louis empfiehlt: Weihnachts-Halstuch für Hunde, 2er Set – ASK THE DOGS"
  },
  {
    "id": "nobleza-hundehandtuch",
    "category": "Pflege & Fell",
    "dogKey": "roqsy",
    "dogName": "Roqsy",
    "dogBreed": "Bolonka Zwetna",
    "quote": "Ein Skandal! Ich darf mich nicht mehr schütteln! Sagt Frauchen. Und jetzt? Handtuch! Rubbeln von links, rubbeln von rechts. Ich sitze da und tu' so, als wär' mir das egal. Ist es aber nicht! – Es ist wunderbar. Aber pst! – nicht weitersagen, hihi. Dieses Handtuch ist weich, saugfähig und hat Taschen für Frauchens Hände. Das kann ich wirklich empfehlen!",
    "productImg": "assets/nobleza-hundehandtuch.jpg",
    "productName": "Nobleza Hundehandtuch, Mikrofaser, 106 × 66 cm",
    "productSub": "Weich und saugfähig, mit Taschen für die Hände",
    "reasons": [
      "Weiche, saugfähige Mikrofaser zum Abtrocknen nach Regen oder Bad",
      "Taschen für die Hände machen das Rubbeln bequemer",
      "Mit 106 × 66 cm groß genug, um auch größere Hunde einzuwickeln"
    ],
    "description": "Das Nobleza Hundehandtuch ist ein großes Mikrofaser-Handtuch mit den Maßen 106 × 66 cm. Es ist laut Anbieter weich und saugfähig und hat zwei aufgesetzte Taschen, in die du beim Abtrocknen deine Hände stecken kannst. Der Anbieter nennt es geeignet für jeden Hund und jede Katze.",
    "benefits": [
      "Mikrofaser, weich und saugfähig",
      "Größe 106 × 66 cm",
      "Zwei Taschen für die Hände beim Abtrocknen",
      "Für alle Hunde geeignet (laut Anbieter)",
      "Auch für Katzen gedacht",
      "Praktisch nach dem Gassi bei Regen oder nach dem Baden"
    ],
    "suitable": "Für Hunde, die nach Regen, Pfützen oder dem Baden gründlich abgetrocknet werden sollen. Wickle deinen Hund nach dem Bad zuerst ein und rubble dann sanft in Wuchsrichtung des Fells. Bei langem oder dichtem Fell kann das Fell danach noch feucht sein und sollte weiter getrocknet und gekämmt werden.",
    "link": "https://link.amazon/B00uIMgWW",
    "pageTitle": "Roqsy empfiehlt: Nobleza Hundehandtuch 106 × 66 cm – ASK THE DOGS"
  },
  {
    "id": "belly-pfotenbalsam",
    "category": "Pflege & Fell",
    "dogKey": "frida",
    "dogName": "Frida",
    "dogBreed": "Riesenschnauzer, Senior",
    "quote": "Frauchen cremt sich jeden Abend die Hände ein. Winter eben. Ich dachte: Das ist ein Privileg. Aber jetzt, wo die Wege gestreut werden und ich knietief durch Streusalz wate – bekommen meine Pfoten auch eine Creme. Das ist Gleichberechtigung!",
    "productImg": "assets/belly-pfotenbalsam.jpg",
    "productName": "Belly Pfotenbalsam, 50 g",
    "productSub": "Pfotenschutz gegen Kälte, Eis und Streusalz",
    "reasons": [
      "Schützt laut Anbieter die Pfoten vor Kälte, Eis und Streusalz",
      "Nicht-fettende Formel, zieht schnell ein und hinterlässt keine fettigen Abdrücke",
      "Handliche 50-g-Flasche, hergestellt in Deutschland"
    ],
    "description": "Der Belly Pfotenbalsam mit Arnika und Sheabutter ist für Hunde und Katzen gedacht und kommt in einer 50-g-Pumpflasche. Laut Anbieter legt er einen schützenden Film um die Pfotenballen und schützt vor Trockenheit, Rissen und Reizungen durch Streusalz. Die nicht-fettende Formel zieht schnell ein, ohne fettige Abdrücke im Haus zu hinterlassen. Hergestellt wird er in Deutschland.",
    "benefits": [
      "Schutz vor Kälte, Eis und Streusalz",
      "Pflegt trockene, rissige und gereizte Pfoten",
      "Nicht-fettende Formel ohne Rückstände",
      "Mit Arnika und Sheabutter",
      "Handliche 50-g-Flasche, passt in die Jackentasche",
      "Hergestellt in Deutschland"
    ],
    "suitable": "Für Hunde (und Katzen), deren Pfoten im Winter durch Kälte, Eis und Streusalz beansprucht werden. Laut Anbieter trägst du den Balsam am besten vor dem Spaziergang auf. Schau dir die Pfoten deines Hundes regelmäßig an, und hole dir bei wunden oder stark verletzten Pfoten tierärztlichen Rat.",
    "link": "https://link.amazon/B08yTrT8d",
    "pageTitle": "Frida empfiehlt: Belly Pfotenbalsam – ASK THE DOGS"
  },
  {
    "id": "dokas-minis-entenbrust",
    "category": "Fressen & Trinken",
    "dogKey": "louis",
    "dogName": "Louis",
    "dogBreed": "Französische Bulldogge",
    "quote": "Gute Vorsätze? Moi? Natürlich! Frauchen sagt: Dieses Jahr gibt es nur ein Leckerli. Ich sage: Bon. Immer nur eins. Und dann noch eins. Oui. Meine Empfehlung: die Entenbrust-Würfel von Dokas. Winzig klein und soooo gut!",
    "productImg": "assets/dokas-minis-entenbrust.jpg",
    "productName": "DOKAS Minis Entenbrust, 9 × 70 g",
    "productSub": "Kleine Belohnungshappen für Training und zwischendurch",
    "reasons": [
      "Winzige Würfel – perfekt zum Belohnen, ohne satt zu machen",
      "Soja-, getreide- und glutenfrei, ohne Zuckerzusatz",
      "Wiederverschließbare Beutel, praktisch für unterwegs"
    ],
    "description": "Die DOKAS Minis Entenbrust sind sehr kleine Snackwürfel und kommen als 9er-Pack mit je 70 g. Laut Hersteller bestehen sie im Fleischanteil zu 100 % aus Entenbrustfilet, sind soja-, getreide- und glutenfrei, ohne Zuckerzusatz und fettarm. Enthaltenes L-Carnitin kann laut Hersteller die Fettverbrennung unterstützen. Die Snacks werden regelmäßig vom SGS Institut Fresenius kontrolliert und sind als Belohnung zwischen den Mahlzeiten gedacht.",
    "benefits": [
      "Sehr kleine Würfel – ideal für Training und Belohnungen",
      "Im Fleischanteil 100 % Entenbrustfilet",
      "Soja-, getreide- und glutenfrei, ohne Zuckerzusatz",
      "Fettarm, mit L-Carnitin",
      "Wiederverschließbare Beutel für unterwegs",
      "Regelmäßige Qualitätskontrolle durch das SGS Institut Fresenius"
    ],
    "suitable": "Für Hunde, die beim Training oder zwischendurch kleine Belohnungen bekommen sollen, auch für kleine Hunde und Welpen. Die Minis sind ein Ergänzungsfuttermittel, füttere sie als Belohnung zwischen den Mahlzeiten und reduziere die tägliche Futtermenge nach Bedarf. Stelle immer frisches Wasser bereit und gib die Snacks nur unter Aufsicht.",
    "link": "https://link.amazon/B00Oc0pIM",
    "pageTitle": "Louis empfiehlt: DOKAS Minis Entenbrust – ASK THE DOGS"
  }
];
