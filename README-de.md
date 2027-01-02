<div align="center">

# dsh-fin-sources

**Schreibgeschütztes Finanzdatenquellen- & CUA-SOP-Governance-Plugin für DSH 0.4.x**

DSH 0.4.x · v0.1.6 · Skill-Only · Konfigurationsfrei

[简体中文](README.md) · [English](README-en.md) · [繁體中文](README-zh-TW.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · **Deutsch** · [Русский](README-ru.md)

</div>

`dsh-fin-sources` (Cordis ID: `perrylink-fin-sources`) ist ein schlankes Skill-Only-Plugin, das den Skill `finance-sources` und den Befehl `/finance-sources` registriert. Es setzt eine dreistufige Lese-Priorität („Offizieller Export / API → Lokale autorisierte Dateien → Menschlich freigegebene CUA SOP“) für Bank-, ERP-, E-Rechnungs- und Zotero-Daten durch und meldet fehlende Vorbedingungen explizit als „nicht ausgeführt“.

## Kernfunktionen

- **Dreistufige Lese-Priorität**: Bevorzugt offizielle Exporte und lokale Dateien gegenüber Bildschirm-Automatisierung.
- **Einheitliches Quelleninventar**: Deckt Bankdaten, ERP (`dsh-kingdee`), E-Rechnungen (`dsh-einvoice`) und Zotero (`dsh-zotero-bridge`) inkl. Format, Freigabestatus, Beweis-Hash und Lücken ab.
- **Strenge CUA-SOP-Gates**: Erlaubt schreibgeschützte CUA erst nach manuellem Login und G0–G3-Freigabe mit Nachweis.
- **Explizite Degradation**: Kennzeichnet fehlende Begleit-Plugins klar als „nicht ausgeführt“.

## Einstiegspunkte

| Typ | Name | Beschreibung |
| --- | --- | --- |
| Skill | `finance-sources` | Legt Lese-Priorität und CUA-SOP-Freigabegrenzen für Finanzdatenquellen fest. |
| Command | `/finance-sources` | Startet Quelleninventar, Beweis-Hashing und Lückenprüfung für eine Periode. |

## Installation

Voraussetzungen: DSH `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0`, Node.js `^24.22.3 || >=26.13.1` (reines ESM, keine Laufzeitabhängigkeiten).

```bash
dsh plugin --profile <name> add dsh-fin-sources
```

Optional kombinierbar mit `dsh-finops-suite`, `dsh-cua-industry-sop` und `dsh-finclose-workbench` oder direkt testbar mit dem synthetischen Beispiel `samples/bank.csv`.

## Konfiguration

Dieses Plugin ist konfigurationsfrei und besitzt keine Schemastery-`Config`-Schlüssel, eigenen Umgebungsvariablen oder lokalen Speicherverzeichnisse. Details zu Begleitpaketen finden sich in [docs/configuration.md](docs/configuration.md).

## Sicherheit und Datenschutz

- **Strikte Lese-Grenze**: Verbietet Schreibzugriffe, Buchungen, Stammdatenänderungen, Zahlungen, Steuererklärungen und Rechnungserstellung.
- **Kein Kontakt mit Zugangsdaten**: Liest, speichert oder überträgt niemals Passwörter, OTPs, UKeys, CAPTCHAs oder API-Keys.
- **Kein Netzwerk & Datenminimierung**: Keine eigene Datenbank, keine Netzwerk- oder Modellaufrufe; Rohdaten gelangen nicht in Logs oder Screenshots.

## Dokumentation und Lizenz

- Marktübersicht (Chinesisch): [docs/MARKET-zh.md](docs/MARKET-zh.md)
- Marktübersicht (Englisch): [docs/MARKET-en.md](docs/MARKET-en.md)
- Screenshot-Storyboard: [docs/SCREENSHOT-STORYBOARD.md](docs/SCREENSHOT-STORYBOARD.md)
- Konfiguration & Ökosystem: [docs/configuration.md](docs/configuration.md) · [docs/family.md](docs/family.md)
- Lizenz: Apache-2.0, siehe [LICENSE](LICENSE)
