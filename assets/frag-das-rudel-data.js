// ASK THE DOGS – Frag das Rudel Fragen/Antworten
// Reihenfolge = zeitliche Reihenfolge (älteste zuerst). Neue Antwort EINFACH ANS ENDE anhängen –
// die Übersicht zeigt automatisch die NEUESTE zuerst an.
// Pflichtfelder: id, dogKey, dogName, title, teaser, tags (Array aus {key, label})
const FRAGEN = [
  {
    "id": "warum-dreht-sich-mein-hund-im-kreis",
    "dogKey": "felix",
    "dogName": "Felix",
    "title": "Warum dreht sich mein Hund im Kreis, bevor er sich hinlegt?",
    "teaser": "Ein uralter Instinkt aus der Wildnis – erklärt von jemandem, der ihn immer noch nicht abgelegt hat.",
    "tags": [
      { "key": "verhalten", "label": "Verhalten" }
    ]
  },
  {
    "id": "warum-hat-mein-hund-angst-bei-gewitter",
    "dogKey": "roqsy",
    "dogName": "Roqsy",
    "title": "Warum hat mein Hund solche Angst bei Gewitter?",
    "teaser": "Roqsy kennt das Problem aus erster Pfote – und erklärt, was Frauchen dabei geholfen hat, es wirklich zu verstehen.",
    "tags": [
      { "key": "angst", "label": "Angst & Stress" },
      { "key": "koerpersprache", "label": "Körpersprache" }
    ]
  },
  {
    "id": "warum-legt-mein-hund-den-kopf-schief",
    "dogKey": "luna",
    "dogName": "Luna",
    "title": "Warum legt mein Hund den Kopf schief, wenn ich mit ihm rede?",
    "teaser": "Luna erklärt, was im Kopf passiert, wenn ein Wort mal nicht zum Alltag gehört.",
    "tags": [
      { "key": "koerpersprache", "label": "Körpersprache" }
    ]
  },
  {
    "id": "warum-schlaeft-mein-hund-im-alter-mehr",
    "dogKey": "frida",
    "dogName": "Frida",
    "title": "Warum schläft mein Hund im Alter so viel mehr?",
    "teaser": "Frida erklärt, was bei Senior-Hunden normal ist – und was beim Schlafen wirklich hilft.",
    "tags": [
      { "key": "pflege", "label": "Pflege" }
    ]
  },
  {
    "id": "warum-wedelt-mein-hund-beim-fressen",
    "dogKey": "louis",
    "dogName": "Louis",
    "title": "Warum wedelt mein Hund beim Fressen mit dem Schwanz?",
    "teaser": "Louis verrät, was hinter dem wedelnden Schwanz beim Napf wirklich steckt.",
    "tags": [
      { "key": "verhalten", "label": "Verhalten" }
    ]
  },
  {
    "id": "warum-wandert-mein-hund-nachts-durchs-haus",
    "dogKey": "frida",
    "dogName": "Frida",
    "title": "Warum wandert mein älterer Hund nachts durchs Haus?",
    "teaser": "Frida erklärt, was hinter der nächtlichen Unruhe steckt – und wann der Tierarzt gefragt ist.",
    "tags": [
      { "key": "verhalten", "label": "Verhalten" }
    ]
  },
  {
    "id": "warum-knurrt-mein-hund-beim-spielen",
    "dogKey": "felix",
    "dogName": "Felix",
    "title": "Warum knurrt mein Hund beim Spielen?",
    "teaser": "Felix erklärt, warum Spielknurren größer klingt – und woran du erkennst, wann es wirklich nur Spiel ist.",
    "tags": [
      { "key": "verhalten", "label": "Verhalten" }
    ]
  },
  {
    "id": "warum-bringt-mein-hund-besuchern-spielzeug",
    "dogKey": "luna",
    "dogName": "Luna",
    "title": "Warum bringt mein Hund jedem Besucher ein Spielzeug?",
    "teaser": "Luna erklärt, was Retrievern im Blut liegt – und warum bei ihr kein Gast ohne Quietschtier begrüßt wird.",
    "tags": [
      { "key": "verhalten", "label": "Verhalten" }
    ]
  },
  {
    "id": "warum-weckt-mich-mein-hund-nach-der-zeitumstellung",
    "dogKey": "roqsy",
    "dogName": "Roqsy",
    "title": "Warum weckt mich mein Hund nach der Zeitumstellung eine Stunde zu früh?",
    "teaser": "Roqsy erklärt, warum die Zeitumstellung für Hundebäuche ein Schock ist – und wie du das Frühstück sanft verschiebst.",
    "tags": [
      { "key": "verhalten", "label": "Verhalten" }
    ]
  },
  {
    "id": "spuert-mein-hund-wenn-ich-traurig-bin",
    "dogKey": "frida",
    "dogName": "Frida",
    "title": "Spürt mein Hund, wenn ich traurig bin?",
    "teaser": "Frida erklärt, wie Hunde merken, wenn ihre Menschen traurig sind – und warum Trost bei ihr Gewicht hat.",
    "tags": [
      { "key": "verhalten", "label": "Verhalten" }
    ]
  },
  {
    "id": "warum-gaehnt-mein-hund-wenn-ich-gaehne",
    "dogKey": "louis",
    "dogName": "Louis",
    "title": "Warum gähnt mein Hund, wenn ich gähne?",
    "teaser": "Louis erklärt, warum Gähnen ansteckend ist – und warum Hunde einfach mitgähnen.",
    "tags": [
      { "key": "verhalten", "label": "Verhalten" }
    ]
  },
  {
    "id": "warum-stupst-mein-hund-mich-an",
    "dogKey": "luna",
    "dogName": "Luna",
    "title": "Warum stupst mein Hund mich an?",
    "teaser": "Luna erklärt, warum Hunde ihre Menschen anstupsen – und warum es so gut funktioniert.",
    "tags": [
      { "key": "verhalten", "label": "Verhalten" }
    ]
  },
  {
    "id": "warum-legt-sich-mein-hund-auf-getragene-socken",
    "dogKey": "roqsy",
    "dogName": "Roqsy",
    "title": "Warum legt sich mein Hund auf meine getragenen Socken?",
    "teaser": "Roqsy erklärt, warum Hunde sich auf getragene Socken legen – und was der Geruch von Herrchen für Hunde bedeutet.",
    "tags": [
      { "key": "verhalten", "label": "Verhalten" }
    ]
  },
  {
    "id": "was-schenke-ich-meinem-hund-zu-weihnachten",
    "dogKey": "luna",
    "dogName": "Luna",
    "title": "Was kann ich meinem Hund zu Weihnachten schenken?",
    "teaser": "Luna erklärt, worauf es bei einem Hundegeschenk ankommt – und warum ein Geschenk, das täglich benutzt wird, zehn vergessene schlägt.",
    "tags": [
      { "key": "alltag", "label": "Alltag" }
    ]
  },
  {
    "id": "wie-kalt-ist-zu-kalt-fuer-meinen-hund",
    "dogKey": "felix",
    "dogName": "Felix",
    "title": "Ab wie viel Minusgraden ist es für meinen Hund draußen zu kalt?",
    "teaser": "Felix erklärt, warum es keine feste Gradzahl gibt – und woran du erkennst, dass deinem Hund kalt ist.",
    "tags": [
      { "key": "alltag", "label": "Alltag" }
    ]
  },
  {
    "id": "was-tun-bei-silvester-angst",
    "dogKey": "roqsy",
    "dogName": "Roqsy",
    "title": "Was kann ich tun, wenn mein Hund zu Silvester panisch vor Angst ist?",
    "teaser": "Roqsy erklärt, wie du deinem Hund den Silvesterabend erleichterst – mit Rückzugsplatz, Ruhe und einem rechtzeitigen Besuch beim Tierarzt.",
    "tags": [
      { "key": "angst", "label": "Angst & Stress" }
    ]
  },
  {
    "id": "darf-mein-hund-nuesse-und-mandarinen",
    "dogKey": "luna",
    "dogName": "Luna",
    "title": "Darf mein Hund Nüsse und Mandarinen mitknabbern?",
    "teaser": "Luna erklärt, wie viel Mandarine für Hunde in Ordnung ist, welche Nüsse tabu sind und welche ein Hund in kleinen Mengen bekommen darf.",
    "tags": [
      { "key": "wohlbefinden", "label": "Wohlbefinden" }
    ]
  }
];
