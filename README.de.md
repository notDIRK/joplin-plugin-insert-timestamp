# Insert Timestamp — Joplin-Plugin

![Insert Timestamp von notDIRK: dein eigener Stempel, jedes Datumsformat, eine Taste: Strg+Alt+D](images/banner.png)

[English](README.md) · **Deutsch**

- **Dein eigener Stempel:** jedes Datums-/Zeitformat, dazu dein Name, Notiz, Notizbuch-Pfad, Link auf die Notiz, fett und Zeilenumbruch
- **Eine Taste oder ein Klick:** `Strg+Alt+D`, Knopf in der Werkzeugleiste, Menü — Desktop und Android
- **Vorlagen-Editor** mit Live-Vorschau und Beispielen

> **Auch Teil von [Notebook Multitool](https://joplinapp.org/plugins/plugin/io.github.notdirk.notebook-multitool/).**
> Derselbe Stempel steckt im Notebook Multitool von notDIRK — synchronisierte Notizbuch-Reihenfolge, Favoriten,
> Farben, Unterseiten und der notDIRK-Stil. Dort unter *Werkzeuge → Optionen → Notebook Multitool* einschalten und dieses
> Plugin vorher deinstallieren: Beide nutzen den Werkzeugleisten-Knopf und `Strg+Alt+D`. Die eigene Vorlage wird nicht übernommen.

Fügt an der Cursorposition einen einstellbaren Stempel ein, standardmäßig `*** 2026-12-11 14:35:07 ***`.
Der Stempel ist eine Zeile mit eigenem Text und Platzhaltern: beliebiges Datums- und Zeitformat, dein Name,
der Notiztitel, ein Link auf die Notiz, das Notizbuch und sein Pfad, Notiz- und Notizbuch-ID, Zeitzone,
Rechnername, Zeilenumbruch, fett und kursiv.

![Vorlagen-Editor mit Live-Vorschau](images/screenshot-template-editor.png)

## Funktionen

- **Toolbar-Button** (Uhr-Symbol) in der Editor-Toolbar des Markdown- und des Rich-Text-Editors
- **Tastenkürzel** `Strg+Alt+D` (Joplins `Strg+Alt+T` ist schon mit „Schlagwörter“ belegt)
- **Menüeintrag** *Bearbeiten → Zeitstempel einfügen*, mit dem Kürzel daneben
- **Vorlagen-Editor** *Werkzeuge → Zeitstempel-Vorlage bearbeiten…*: Live-Vorschau, Beispiele, vollständige
  Hilfe, **Standard wiederherstellen**
- **Zurücksetzen** jederzeit: *Werkzeuge → Zeitstempel-Vorlage zurücksetzen* (oder der Knopf im Vorlagen-Editor)
- Vorlage und Name auch unter *Werkzeuge → Optionen → Zeitstempel einfügen*
- Texte auf Deutsch und Englisch, passend zur Spracheinstellung von Joplin

## Installation

In Joplin: *Werkzeuge → Optionen → Plugins*, nach **Insert Timestamp** suchen, installieren, Joplin neu starten.

Von Hand: die `.jpl`-Datei aus den
[Releases](https://github.com/notDIRK/joplin-plugin-insert-timestamp/releases) herunterladen und
*Werkzeuge → Optionen → Plugins → ⚙ → Aus Datei installieren* wählen.

## Benutzung

Cursor an die gewünschte Stelle setzen, dann den Uhr-Button klicken, `Strg+Alt+D` drücken oder
*Bearbeiten → Zeitstempel einfügen* wählen. Das Kürzel lässt sich unter
*Werkzeuge → Optionen → Tastenkürzel* ändern.

### Vorlage

Standard: `*** {YYYY-MM-DD HH:mm:ss} ***` → `*** 2026-12-11 14:35:07 ***`

Text außerhalb von `{Klammern}` wird genau so eingefügt. In Klammern steht entweder ein benannter Platzhalter
oder ein Datums- und Zeitformat.

| Platzhalter | Ergebnis |
|---|---|
| `{YYYY-MM-DD HH:mm:ss}` | Datum/Uhrzeit in beliebigem Format aus den Bausteinen unten |
| `{user}` | dein Name: Einstellung *Name für {user}*, sonst der Anmeldename des Computers (nur Desktop) |
| `{note}` | Titel der aktuellen Notiz |
| `{notebook}` | Notizbuch der aktuellen Notiz |
| `{path}` | Notizbuch-Pfad von oben, z. B. `Arbeit / Projekte` |
| `{notelink}` | Joplin-Link auf die aktuelle Notiz, z. B. `[Besprechung](:/0123…)` |
| `{noteid}` / `{notebookid}` | ID der aktuellen Notiz / ihres Notizbuchs |
| `{tz}` | Zeitzone, z. B. `Europe/Berlin` |
| `{host}` | Rechnername (nur Desktop) |
| `{iso}` | ISO 8601 mit Zeitzone, z. B. `2026-12-11T14:35:07+01:00` |
| `{unix}` | Sekunden seit 1970 (Unix-Zeit) |
| `{br}` | Zeilenumbruch |
| `{b}…{/b}` | fett (Markdown `**`) |
| `{i}…{/i}` | kursiv (Markdown `*`) |
| `{{` `}}` | eine echte `{` oder `}` |

| Baustein | Bedeutung | Baustein | Bedeutung |
|---|---|---|---|
| `YYYY` / `YY` | Jahr `2026` / `26` | `HH` / `H` | Stunde `00`–`23` / `0`–`23` |
| `MMMM` / `MMM` | Monatsname `Dezember` / `Dez.` | `hh` / `h` | Stunde `01`–`12` / `1`–`12` |
| `MM` / `M` | Monat `01`–`12` / `1`–`12` | `A` / `a` | `AM`/`PM` / `am`/`pm` |
| `DD` / `D` | Tag `01`–`31` / `1`–`31` | `mm` / `m` | Minute `00`–`59` / `0`–`59` |
| `dddd` / `ddd` | Wochentag `Freitag` / `Fr.` | `ss` / `s` | Sekunde `00`–`59` / `0`–`59` |
| `WW` / `W` | Kalenderwoche `01`–`53` / `1`–`53` | `Q` | Quartal `1`–`4` |
| `Z` / `ZZ` | Abstand zu UTC `+01:00` / `+0100` | `[Text]` | Text unverändert |

**Großes `MM` ist der Monat, kleines `mm` die Minute** (wie in Joplins eigenen Datumseinstellungen).
Monats- und Wochentagsnamen folgen Joplins Sprache. Ein unbekannter `{Platzhalter}` bleibt sichtbar, so fällt
ein Tippfehler in der Vorschau auf. Eine leere Vorlage bedeutet den Standard.

Beispiele:

| Vorlage | Ergebnis |
|---|---|
| `{b}{dddd, D. MMMM YYYY}{/b} – {user}` | **Freitag, 11. Dezember 2026** – alex |
| `## {YYYY-MM-DD}{br}` | Überschrift mit Datum, Cursor in der nächsten Zeile |
| `[{HH:mm}] ` | `[14:35] ` |
| `KW {WW}/{YYYY}` | `KW 50/2026` |
| `{YYYYMMDD_HHmmss}` | `20261211_143507` (das kompakte Format von Version 1.0) |

Update von 1.0: Ein geändertes Format wird als `{dein Format}` übernommen; wer den Standard von 1.0 hatte,
bekommt den neuen Standard.

Beim Wechsel von Sommer- auf Winterzeit gibt es dieselbe Uhrzeit zweimal. Der Stempel zeigt dann zweimal
dieselbe Uhrzeit, außer du nimmst `Z` mit auf.

## Handy-App (Android / iOS)

- **Android: funktioniert.** Getestet mit Joplin 3.7.12 unter Android 14 (Emulator): Der Uhr-Button steht
  am Ende der Editor-Toolbar (Toolbar seitlich wischen) und fügt den Zeitstempel an der Cursorposition in
  der lokalen Zeit des Geräts ein. Die Einstellungen stehen unter *Konfiguration → Zeitstempel einfügen*.
  Die Plugin-Unterstützung ist unter Android standardmäßig aus: *Konfiguration → Plugins → Plugin-Unterstützung
  aktivieren*. Danach das Plugin aus der Plugin-Liste oder über *Erweiterte Einstellungen → Aus Datei
  installieren* (`.jpl`) installieren.
- **iOS: vorerst nicht verfügbar.** Die iOS-App bietet nur Plugins an, die das Joplin-Team als *empfohlen*
  markiert hat, und kann keine Plugins aus Dateien installieren.
- Menüs und Tastenkürzel gibt es in der Handy-App nicht; dort gilt der Toolbar-Button. Den Vorlagen-Editor
  erreicht man auf dem Handy deshalb nicht; die Vorlage lässt sich unter *Konfiguration → Zeitstempel einfügen*
  ändern (leeres Feld = Standard). `{user}` bleibt auf dem Handy leer, außer *Name für {user}* ist gesetzt; `{host}` bleibt leer.
  Der Android-Test oben betraf Version 1.0; Version 1.1 ist auf Android noch nicht getestet.
- Wer die Toolbar des mobilen Editors angepasst hat, bekommt einen neuen Plugin-Button nicht automatisch
  angezeigt; er lässt sich in den Toolbar-Einstellungen hinzufügen.

## Entwicklung

```bash
npm ci
npm test          # Unit-Tests (Zeitzone fest Europe/Berlin, um Sommer-/Winterzeit zu prüfen)
npm run typecheck
npm run dist      # baut publish/io.github.notdirk.insert-timestamp.jpl
```

Zum Testen in Joplin laden: *Werkzeuge → Optionen → Plugins → Erweiterte Einstellungen →
Entwicklungs-Plugins*, Pfad des Ordners `dist` eintragen, Joplin neu starten.

## Support

Bitte ein [Issue](https://github.com/notDIRK/joplin-plugin-insert-timestamp/issues) eröffnen.

## Autor

**notDIRK** – [notdirk.de](https://notdirk.de) · GitHub [@notDIRK](https://github.com/notDIRK)

## Wie ich arbeite

Dieses Plugin ist mit Hilfe eines KI-Programmierassistenten (Claude) entstanden. Jede Änderung prüfe und
teste ich, bevor sie veröffentlicht wird. Die Tests entstehen vor dem Code.

## Haftungsausschluss

Dies ist ein unabhängiges Community-Plugin, ohne Verbindung zum Joplin-Projekt und nicht von ihm
unterstützt. Nutzung auf eigene Gefahr.

## Lizenz

[MIT](LICENSE)
