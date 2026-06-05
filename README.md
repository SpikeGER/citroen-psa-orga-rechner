# ORGA-Rechner – Peugeot / Citroën / Opel (PSA)

Rechnet die **ORGA-/DAM-Nummer** eines Peugeot-, Citroën- oder Opel-Fahrzeugs
(PSA / Stellantis) in das **Produktionsdatum** um – plus Produktionsort, Band
und Produktionsnummer. Leichtgewichtiges Vanilla-JS-Widget ohne Abhängigkeiten,
direkt in jede Webseite einbindbar.

![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)
![Dependencies: none](https://img.shields.io/badge/dependencies-none-brightgreen.svg)

**🔗 Live-Demo:** https://spikeger.github.io/citroen-psa-orga-rechner/

---

## Was ist die ORGA-Nummer?

Die ORGA-Nummer (auch **RP-** oder **DAM-Nummer**) dient seit dem **08.11.1976**
als Produktionscode für PSA-Fahrzeuge. Sie wird u. a. benötigt, um die korrekten
Teilenummern zu bestimmen. Aufbau der Eingabe:

```
12345 U5 A 0001
│     │  │ └── Produktionsnummer (4 Zeichen)
│     │  └──── Montageband        (1 Zeichen)
│     └─────── Werkscode          (2 Zeichen)
└───────────── ORGA-Nummer        (5 Ziffern, 1–99999)
```

## Wie funktioniert die Berechnung?

Die ORGA-Nummer ist eine simple **fortlaufende Tageszählung** ab einem Fixdatum:

```
Produktionsdatum = 08.11.1976  +  (ORGA-Nummer  ×  1 Tag)
```

Beispiel: ORGA-Nummer `1` → **09.11.1976** (Beginn der Zählung),
ORGA-Nummer `12345` → **27.08.2010**.

Wochentag, Monatsname und Quartal werden anschließend aus diesem Datum
abgeleitet; der Produktionsort ergibt sich aus einer Lookup-Tabelle der
[Werkscodes](#werkscodes).

## Verwendung

### Komplette Seite

Repository klonen und `index.html` im Browser öffnen – fertig.

### In eigene Webseite einbinden

1. `orga-rechner.css` und `orga-rechner.js` in dein Projekt kopieren.
2. CSS im `<head>` und JS vor `</body>` einbinden:

```html
<link rel="stylesheet" href="orga-rechner.css">
...
<script src="orga-rechner.js"></script>
```

3. Das Widget-Markup an die gewünschte Stelle setzen:

```html
<div class="orga-rechner">
  <label for="orgaEingabe"><strong>ORGA- / DAM-Nummer eingeben:</strong></label><br><br>
  <input type="text" id="orgaEingabe" maxlength="12" oninput="orgaBerechnen()" autocomplete="off">
  <p class="hinweis">Aufbau: 5 Ziffern ORGA-Nr. · 2 Zeichen Werk · 1 Zeichen Band · 4 Zeichen Produktionsnr.</p>
  <div id="orgaFehler" class="fehler"></div>
  <table>
    <tr><th>Produktionsdatum</th><td id="o_datum">—</td></tr>
    <tr><th>Wochentag</th><td id="o_tag">—</td></tr>
    <tr><th>Monat</th><td id="o_monat">—</td></tr>
    <tr><th>Quartal</th><td id="o_quartal">—</td></tr>
    <tr><th>Produktionsort</th><td id="o_ort">—</td></tr>
    <tr><th>Band</th><td id="o_band">—</td></tr>
    <tr><th>Produktionsnummer</th><td id="o_prodnr">—</td></tr>
  </table>
</div>
```

> **Hinweis für CMS (z. B. WoltLab, WordPress):** Manche Systeme filtern
> `<script>` oder inline `oninput`-Attribute in Inhaltsfeldern heraus. Binde JS
> und CSS dann über das Theme / einen HTML-Block ein, nicht über den Editor.

## Werkscodes

| Code | Werk | Code | Werk |
|------|------|------|------|
| 76 | Trnava (SK) | U4 | Dangel (FR) |
| 77 | Buenos Aires (AR) | U5 | Pinin Farina (IT) |
| 78 | Porto Real (BR) | U6 | Sevel Sud (IT) |
| 81 | Poissy (FR) | U7 | Heuliez (FR) |
| 82 | Villaverde (ES) | U8 | Sevel-Nord Sud Val Di Sangro (IT) |
| 83 | Ryton (GB) | U9 | Sevel-Nord Valenciennes (FR) |
| 85 | Vesoul (FR) | UB | Newco (BR) |
| 88 | Mulhouse (FR) | UJ | Ägypten |
| 89 | Sochaux (FR) | UT | Kolín (CZ) |
| CA | Aulnay sous Bois (FR) | UW | Wuhan (CN) |
| CJ | Rennes la Janais (FR) | UY | Graz (AT) / Magna Steyr |
| FL | Mangualde (PT) | YA | Indonesien |
| FV | Vigo (ES) | YC | Nigeria |
| RL | Rüsselsheim (DE) | VB | Saragossa (ES) |

## Projektstruktur

```
.
├── index.html         # Demo-Seite (GitHub Pages)
├── orga-rechner.css   # Styles des Widgets
├── orga-rechner.js    # Berechnungslogik
├── LICENSE            # MIT
└── README.md
```

## Quelle & Anerkennung

Der Berechnungsalgorithmus und die Werkscode-Tabelle sind vom öffentlichen
**ORGA-Rechner des [Mittns Peugeot Forums](https://www.mittns.de/core/orga-rechner-de/)**
abgeleitet. Dieses Repository ist eine eigenständige, sauber dokumentierte
Neuimplementierung. Dank an die Mittns-Community für die ursprüngliche Datenbasis.

## Haftungsausschluss

Inoffizielles Hobby-Projekt, **ohne Gewähr** auf Richtigkeit der Ergebnisse.
„Peugeot", „Citroën", „Opel", „PSA" und „Stellantis" sind Marken der jeweiligen
Inhaber; dieses Projekt steht in keiner Verbindung zu ihnen.

## Lizenz

[MIT](LICENSE) © 2026 Michael Werth
