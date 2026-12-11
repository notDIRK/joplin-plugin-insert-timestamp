# Insert Timestamp — Joplin-Plugin

[English](README.md) · **Deutsch**

Fügt an der Cursorposition einen kompakten Zeitstempel wie `2026-12-11-14-35-07` ein.
Joplins eingebautes „Datum und Uhrzeit einfügen“ (`Strg+Umschalt+T`) nutzt das Datums- und Zeitformat
aus den Einstellungen, also mit Leerzeichen und Doppelpunkten. Dieses Plugin erzeugt eine Zeichenkette
ohne beides, passend für Dateinamen, Notiztitel, Protokolleinträge und IDs.

## Funktionen

- **Toolbar-Button** (Uhr-Symbol) in der Editor-Toolbar des Markdown- und des Rich-Text-Editors
- **Tastenkürzel** `Strg+Alt+D` (Joplins `Strg+Alt+T` ist schon mit „Schlagwörter setzen“ belegt)
- **Menüeintrag** *Bearbeiten → Zeitstempel einfügen*, das Kürzel steht daneben
- **Einstellbares Format** unter *Werkzeuge → Optionen → Zeitstempel einfügen*
- Texte auf Englisch und Deutsch, je nach Joplins Spracheinstellung

Verwendet wird die lokale Zeit, 24-Stunden-Format, mit führenden Nullen.

## Installation

In Joplin: *Werkzeuge → Optionen → Plugins*, nach **Insert Timestamp** suchen, installieren, Joplin neu starten.

Von Hand: die `.jpl`-Datei aus den
[Releases](https://github.com/notDIRK/joplin-plugin-insert-timestamp/releases) laden und
*Werkzeuge → Optionen → Plugins → ⚙ → Aus Datei installieren* wählen.

## Benutzung

Cursor an die gewünschte Stelle setzen, dann den Uhr-Button klicken, `Strg+Alt+D` drücken oder
*Bearbeiten → Zeitstempel einfügen* wählen. Das Kürzel lässt sich unter
*Werkzeuge → Optionen → Tastenkürzel* ändern.

### Format

Standard: `YYYY-MM-DD-HH-mm-ss` → `2026-12-11-14-35-07`

| Platzhalter | Bedeutung | Beispiel |
|---|---|---|
| `YYYY` | Jahr | `2026` |
| `YY` | Jahr, zweistellig | `26` |
| `MM` | Monat | `01`–`12` |
| `DD` | Tag | `01`–`31` |
| `HH` | Stunde, 24 h | `00`–`23` |
| `mm` | Minute (klein geschrieben) | `00`–`59` |
| `ss` | Sekunde | `00`–`59` |
| `[Text]` | wird unverändert eingefügt | `[um]` → `um` |

Alle anderen Zeichen bleiben stehen. Ein leeres Format bedeutet Standard.
Die Platzhalter folgen der Konvention, die Joplin für seine eigenen Datumseinstellungen nutzt: **großes `MM` ist der Monat, kleines `mm` die Minute.**
Beispiele: `YYYYMMDD_HHmmss` → `20261211_143507`, `[Log] YYYY-MM-DD HH:mm` → `Log 2026-12-11 14:35`.

Bei der Umstellung von Sommer- auf Winterzeit gibt es dieselbe lokale Uhrzeit zweimal. Der Zeitstempel zeigt dann
zweimal dieselbe Uhrzeit, weil er keine Zeitzone enthält.

## Handy-App (Android / iOS)

- **Android: funktioniert.** Getestet mit Joplin 3.7.12 unter Android 14 (Emulator): Der Uhr-Button steht
  am Ende der Editor-Toolbar (Toolbar seitlich wischen) und fügt den Zeitstempel an der Cursorposition in
  der lokalen Zeit des Geräts ein. Die Format-Einstellung steht unter *Konfiguration → Insert Timestamp*.
  Die Plugin-Unterstützung ist unter Android standardmäßig aus: *Konfiguration → Plugins → Plugin-Unterstützung
  aktivieren*. Danach das Plugin aus der Plugin-Liste oder über *Erweiterte Einstellungen → Aus Datei
  installieren* (`.jpl`) installieren.
- **iOS: vorerst nicht verfügbar.** Die iOS-App bietet nur Plugins an, die das Joplin-Team als *empfohlen*
  markiert hat, und kann keine Plugins aus Dateien installieren.
- Menüs und Tastenkürzel gibt es in der Handy-App nicht; dort gilt der Toolbar-Button.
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

## Wie ich arbeite

Dieses Plugin ist mit Hilfe eines KI-Programmierassistenten (Claude) entstanden. Jede Änderung prüfe und
teste ich, bevor sie veröffentlicht wird. Die Tests entstehen vor dem Code.

## Haftungsausschluss

Dies ist ein unabhängiges Community-Plugin, ohne Verbindung zum Joplin-Projekt und nicht von ihm
unterstützt. Nutzung auf eigene Gefahr.

## Lizenz

[MIT](LICENSE)
