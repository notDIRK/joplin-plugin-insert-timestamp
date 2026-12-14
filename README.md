# Insert Timestamp — Joplin plugin

![Insert Timestamp by notDIRK: your own stamp, any date format, one key: Ctrl+Alt+D](images/banner.png)

**English** · [Deutsch](README.de.md)

- **Your own stamp:** any date/time format plus your name, note, notebook path, a link to the note, bold and line breaks
- **One key or one click:** `Ctrl+Alt+D`, toolbar button, menu — desktop and Android
- **Template editor** with live preview and examples

> **Also part of [Notebook Multitool](https://joplinapp.org/plugins/plugin/io.github.notdirk.notebook-multitool/).**
> The same stamp is built into Notebook Multitool by notDIRK — synced notebook order, favorites, colors,
> subpages and the notDIRK style. Switch it on under *Tools → Options → Notebook Multitool* and uninstall
> this plugin first: both use the toolbar button and `Ctrl+Alt+D`. Your template is not taken over.

Inserts a configurable stamp at the cursor position, by default `*** 2026-12-11 14:35:07 ***`.
The stamp is a line of your own text with placeholders: any date/time format, your name, the note
title, a link to the note, the notebook and its path, note and notebook ids, time zone, computer name,
a line break, bold and italic.

![Template editor with live preview](images/screenshot-template-editor.png)

## Features

- **Toolbar button** (clock icon) in the editor toolbar of the Markdown and the Rich Text editor
- **Keyboard shortcut** `Ctrl+Alt+D` (Joplin's `Ctrl+Alt+T` is already used for "Set tags")
- **Menu item** *Edit → Insert timestamp*, with the shortcut shown next to it
- **Template editor** *Tools → Edit timestamp template…*: live preview, examples, full help,
  **Reset to default**
- **Reset** at any time: *Tools → Reset timestamp template* (or the button in the template editor)
- Template and name also under *Tools → Options → Insert Timestamp*
- English and German texts, following Joplin's language setting

## Installation

In Joplin: *Tools → Options → Plugins*, search for **Insert Timestamp**, install, restart Joplin.

Manual: download the `.jpl` file from the
[releases](https://github.com/notDIRK/joplin-plugin-insert-timestamp/releases) and choose
*Tools → Options → Plugins → ⚙ → Install from file*.

## Usage

Place the cursor where the stamp should go, then click the clock button, press `Ctrl+Alt+D`
or choose *Edit → Insert timestamp*. You can change the shortcut under
*Tools → Options → Keyboard Shortcuts*.

### Template

Default: `*** {YYYY-MM-DD HH:mm:ss} ***` → `*** 2026-12-11 14:35:07 ***`

Text outside `{braces}` is inserted exactly as typed. Inside braces you write either a named placeholder
or a date/time format.

| Placeholder | Result |
|---|---|
| `{YYYY-MM-DD HH:mm:ss}` | date/time in any format, built from the tokens below |
| `{user}` | your name: setting *Name for {user}*, otherwise the login name of the computer (desktop only) |
| `{note}` | title of the current note |
| `{notebook}` | notebook of the current note |
| `{path}` | notebook path from the top level, e.g. `Work / Projects` |
| `{notelink}` | Joplin link to the current note, e.g. `[Meeting notes](:/0123…)` |
| `{noteid}` / `{notebookid}` | id of the current note / of its notebook |
| `{tz}` | time zone, e.g. `Europe/Berlin` |
| `{host}` | computer name (desktop only) |
| `{iso}` | ISO 8601 with offset, e.g. `2026-12-11T14:35:07+01:00` |
| `{unix}` | seconds since 1970 (Unix time) |
| `{br}` | line break |
| `{b}…{/b}` | bold (Markdown `**`) |
| `{i}…{/i}` | italic (Markdown `*`) |
| `{{` `}}` | a literal `{` or `}` |

| Token | Meaning | Token | Meaning |
|---|---|---|---|
| `YYYY` / `YY` | year `2026` / `26` | `HH` / `H` | hour `00`–`23` / `0`–`23` |
| `MMMM` / `MMM` | month name `December` / `Dec` | `hh` / `h` | hour `01`–`12` / `1`–`12` |
| `MM` / `M` | month `01`–`12` / `1`–`12` | `A` / `a` | `AM`/`PM` / `am`/`pm` |
| `DD` / `D` | day `01`–`31` / `1`–`31` | `mm` / `m` | minute `00`–`59` / `0`–`59` |
| `dddd` / `ddd` | weekday `Friday` / `Fri` | `ss` / `s` | second `00`–`59` / `0`–`59` |
| `WW` / `W` | ISO week `01`–`53` / `1`–`53` | `Q` | quarter `1`–`4` |
| `Z` / `ZZ` | UTC offset `+01:00` / `+0100` | `[text]` | text kept as is |

**Upper-case `MM` is the month, lower-case `mm` the minute** (the convention Joplin uses for its own date
settings). Month and weekday names follow Joplin's language. An unknown `{placeholder}` stays visible, so a
typo shows up in the preview. An empty template means the default.

Examples:

| Template | Result |
|---|---|
| `{b}{dddd, MMMM D, YYYY}{/b} – {user}` | **Friday, December 11, 2026** – alex |
| `## {YYYY-MM-DD}{br}` | a heading with the date, cursor on the next line |
| `[{HH:mm}] ` | `[14:35] ` |
| `Week {WW}/{YYYY}` | `Week 50/2026` |
| `{YYYYMMDD_HHmmss}` | `20261211_143507` (the compact format of version 1.0) |

Updating from 1.0: a format you had changed is taken over as `{your format}`; the 1.0 default becomes the new default.

During the switch from summer to winter time the same local time occurs twice. The stamp then shows the
same wall-clock time twice, unless you add `Z`.

## Mobile app (Android / iOS)

- **Android: works.** Tested with Joplin 3.7.12 on Android 14 (emulator): the clock button appears at the
  end of the editor toolbar (scroll the toolbar sideways) and inserts the timestamp at the cursor in the
  device's local time; the settings are available under *Configuration → Insert Timestamp*.
  Plugin support is off by default on Android: *Configuration → Plugins → Enable plugin support*. Then install
  the plugin from the plugin list or with *Advanced settings → Install from file* (`.jpl`).
- **iOS: not available for now.** The iOS app only offers plugins that the Joplin team has marked as
  *recommended*, and it cannot install plugins from a file.
- Menus and keyboard shortcuts do not exist in the mobile app; use the toolbar button. The template editor is
  therefore not reachable on mobile; change the template under *Configuration → Insert Timestamp* (empty field =
  default). `{user}` stays empty on mobile unless *Name for {user}* is set; `{host}` stays empty. The Android test above covered
  version 1.0; version 1.1 has not been tested on Android yet.
- If you have customised the mobile editor toolbar, a new plugin button is not added automatically; add it
  in the toolbar settings.

## Development

```bash
npm ci
npm test          # unit tests (time zone fixed to Europe/Berlin to test DST changes)
npm run typecheck
npm run dist      # builds publish/io.github.notdirk.insert-timestamp.jpl
```

Load the build into Joplin for testing: *Tools → Options → Plugins → Advanced settings →
Development plugins*, enter the path of the `dist` folder, restart Joplin.

## Support

Please open an [issue](https://github.com/notDIRK/joplin-plugin-insert-timestamp/issues).

## Author

**notDIRK** – [notdirk.de](https://notdirk.de) · GitHub [@notDIRK](https://github.com/notDIRK)

## How I work

This plugin was written with the help of an AI coding assistant (Claude). Every change is reviewed
and tested by me before it is released. Tests are written before the code.

## Disclaimer

This is an independent community plugin. It is not affiliated with or endorsed by the Joplin project.
Use at your own risk.

## License

[MIT](LICENSE)
