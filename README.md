# Insert Timestamp — Joplin plugin

**English** · [Deutsch](README.de.md)

Inserts a compact timestamp such as `2026-12-11-14-35-07` at the cursor position.
Joplin's built-in "Insert date and time" (`Ctrl+Shift+T`) uses the date and time format
from the settings, which contain spaces and colons. This plugin produces a string without
them, so it works well in file names, note titles, log entries and IDs.

## Features

- **Toolbar button** (clock icon) in the editor toolbar of the Markdown and the Rich Text editor
- **Keyboard shortcut** `Ctrl+Alt+D` (Joplin's `Ctrl+Alt+T` is already used for "Set tags")
- **Menu item** *Edit → Insert timestamp*, with the shortcut shown next to it
- **Configurable format** under *Tools → Options → Insert Timestamp*
- English and German texts, following Joplin's language setting

The time is your local time, 24-hour clock, with leading zeros.

## Installation

In Joplin: *Tools → Options → Plugins*, search for **Insert Timestamp**, install, restart Joplin.

Manual: download the `.jpl` file from the
[releases](https://github.com/notDIRK/joplin-plugin-insert-timestamp/releases) and choose
*Tools → Options → Plugins → ⚙ → Install from file*.

## Usage

Place the cursor where the timestamp should go, then click the clock button, press `Ctrl+Alt+D`
or choose *Edit → Insert timestamp*. You can change the shortcut under
*Tools → Options → Keyboard Shortcuts*.

### Format

Default: `YYYY-MM-DD-HH-mm-ss` → `2026-12-11-14-35-07`

| Token | Meaning | Example |
|---|---|---|
| `YYYY` | year | `2026` |
| `YY` | year, two digits | `26` |
| `MM` | month | `01`–`12` |
| `DD` | day | `01`–`31` |
| `HH` | hour, 24 h | `00`–`23` |
| `mm` | minute (lower case) | `00`–`59` |
| `ss` | second | `00`–`59` |
| `[text]` | inserted literally | `[at]` → `at` |

Other characters are kept as they are. An empty format means the default.
The tokens follow the convention that Joplin uses for its own date settings: **upper-case `MM` is the month, lower-case `mm` the minute.**
Examples: `YYYYMMDD_HHmmss` → `20261211_143507`, `[Log] YYYY-MM-DD HH:mm` → `Log 2026-12-11 14:35`.

During the switch from summer to winter time the same local time occurs twice. The timestamp then shows the
same wall-clock time twice, because it carries no time zone.

## Mobile app (Android / iOS)

- **Android: works.** Tested with Joplin 3.7.12 on Android 14 (emulator): the clock button appears at the
  end of the editor toolbar (scroll the toolbar sideways) and inserts the timestamp at the cursor in the
  device's local time; the format setting is available under *Configuration → Insert Timestamp*.
  Plugin support is off by default on Android: *Configuration → Plugins → Enable plugin support*. Then install
  the plugin from the plugin list or with *Advanced settings → Install from file* (`.jpl`).
- **iOS: not available for now.** The iOS app only offers plugins that the Joplin team has marked as
  *recommended*, and it cannot install plugins from a file.
- Menus and keyboard shortcuts do not exist in the mobile app; use the toolbar button.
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

## How I work

This plugin was written with the help of an AI coding assistant (Claude). Every change is reviewed
and tested by me before it is released. Tests are written before the code.

## Disclaimer

This is an independent community plugin. It is not affiliated with or endorsed by the Joplin project.
Use at your own risk.

## License

[MIT](LICENSE)
