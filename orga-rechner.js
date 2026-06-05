/*
 * ORGA-Rechner – Produktionsdatum aus der ORGA-/DAM-Nummer
 * von Peugeot / Citroën / Opel (PSA / Stellantis).
 *
 * Algorithmus abgeleitet vom oeffentlichen ORGA-Rechner auf https://www.mittns.de
 * (Mittns Peugeot Forum). Sauber neu implementiert; Werte 1:1 uebernommen.
 *
 * Kernidee:
 *   Produktionsdatum = 08.11.1976  +  (ORGA-Nummer in Tagen)
 *   ORGA-Nummer 1 entspricht dem 09.11.1976 (Beginn der Zaehlung).
 */
(function () {
  "use strict";

  // Fixpunkt der ORGA-Zaehlung. 08.11.1976 + N Tage = Produktionsdatum.
  var BASIS_MS = Date.parse("1976-11-08T00:00:00");
  var TAG_MS   = 86400000; // 24 * 60 * 60 * 1000

  // Werkscodes (Zeichen 6-7 der ORGA-/DAM-Nummer) -> Produktionsort.
  var WERKE = {
    "76": "Trnava (Slowakei)",
    "77": "Buenos Aires (Argentinien)",
    "78": "Porto Real (Brasilien)",
    "81": "Poissy (Frankreich)",
    "82": "Villaverde (Spanien)",
    "83": "Ryton (Vereinigtes Königreich)",
    "85": "Vesoul (Frankreich)",
    "88": "Mulhouse (Frankreich)",
    "89": "Sochaux (Frankreich)",
    "CA": "Aulnay sous Bois (Frankreich)",
    "CJ": "Rennes la Janais (Frankreich)",
    "FL": "Mangualde (Portugal)",
    "FV": "Vigo (Spanien)",
    "U4": "Dangel (Frankreich)",
    "U5": "Pinin Farina (Italien)",
    "U6": "Sevel Sud (Italien)",
    "U7": "Heuliez (Frankreich)",
    "U8": "Sevel-Nord Sud Val Di Sangro (Italien)",
    "U9": "Sevel-Nord Valenciennes (Frankreich)",
    "UB": "Newco (Brasilien)",
    "UJ": "Ägypten",
    "UT": "Kolín (Tschechien)",
    "UW": "Wuhan (China)",
    "UY": "Graz (Österreich) / Magna Steyr",
    "YA": "Indonesien (Asien)",
    "YC": "Nigeria (Westafrika)",
    "RL": "Rüsselsheim",
    "VB": "Saragossa (Spanien)"
  };

  var WOCHENTAGE = ["Sonntag", "Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag"];
  var MONATE = ["Januar", "Februar", "März", "April", "Mai", "Juni",
                "Juli", "August", "September", "Oktober", "November", "Dezember"];

  function $(id) { return document.getElementById(id); }

  function leeren() {
    ["o_datum", "o_tag", "o_monat", "o_quartal", "o_ort", "o_band", "o_prodnr"].forEach(function (id) {
      var el = $(id);
      if (el) { el.textContent = "—"; }
    });
  }

  // Kernfunktion: ORGA-Nummer (1..99999) -> Date des Produktionstags.
  function orgaZuDatum(orgaNummer) {
    return new Date(BASIS_MS + orgaNummer * TAG_MS);
  }

  // Global verfuegbar fuer den inline oninput-Handler.
  window.orgaBerechnen = function () {
    leeren();
    var fehlerEl = $("orgaFehler");
    if (fehlerEl) { fehlerEl.textContent = ""; }

    var eingabe = $("orgaEingabe").value.trim();
    if (eingabe === "") { return; }

    var orgaStr  = eingabe.substring(0, 5);   // ORGA-Nummer
    var werkCode = eingabe.substring(5, 7);   // Werkscode
    var band     = eingabe.substring(7, 8);   // Montageband
    var prodNr   = eingabe.substring(8, 12);  // Produktionsnummer

    var orgaNummer = Number(orgaStr);
    if (isNaN(orgaNummer) || orgaNummer < 1 || orgaNummer > 99999) {
      if (fehlerEl) { fehlerEl.textContent = "Fehler: Bitte überprüfe Deine Eingabe."; }
      return;
    }

    var d = orgaZuDatum(orgaNummer);

    $("o_datum").textContent   = d.getDate() + "." + (d.getMonth() + 1) + "." + d.getFullYear();
    $("o_tag").textContent     = WOCHENTAGE[d.getDay()];
    $("o_monat").textContent   = MONATE[d.getMonth()];
    $("o_quartal").textContent = Math.floor((d.getMonth() + 3) / 3); // = floor(Monat/3) + 1
    $("o_ort").textContent     = WERKE[werkCode] || (eingabe.length > 5 ? "Unbekannt" : "—");
    $("o_band").textContent    = band || "—";
    $("o_prodnr").textContent  = prodNr.length > 0 ? Number(prodNr) : "—";
  };

  // Enter-Taste loest die Berechnung ebenfalls aus.
  document.addEventListener("DOMContentLoaded", function () {
    var feld = $("orgaEingabe");
    if (feld) {
      feld.addEventListener("keypress", function (e) {
        if (e.key === "Enter") { e.preventDefault(); window.orgaBerechnen(); }
      });
    }
  });
})();
