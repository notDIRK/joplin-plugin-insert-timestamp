# Changelog

All notable changes to this project are documented in this file.
The format is based on [Keep a Changelog 1.1.0](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [1.1.1] - 2026-12-14

### Changed
- README: banner, the main features on top, and a note that the same stamp is built into
  [Notebook Multitool](https://joplinapp.org/plugins/plugin/io.github.notdirk.notebook-multitool/).
  No change to the plugin itself.

## [1.1.0] - 2026-12-13

### Added
- Stamp template: free text with placeholders in `{braces}`: any date/time format, `{user}`, `{note}`,
  `{notebook}`, `{path}` (notebook path), `{notelink}` (link to the note), `{noteid}`, `{notebookid}`,
  `{tz}` (time zone), `{host}` (computer name), `{iso}`, `{unix}`, `{br}` (line break), `{b}…{/b}` (bold), `{i}…{/i}` (italic), `{{ }}`.
- More date/time tokens: `M D H h hh m s A a MMM MMMM ddd dddd W WW Q Z ZZ`; month and weekday names follow
  Joplin's language.
- Template editor (*Tools → Edit timestamp template…*) with live preview, examples, help and
  *Reset to default*.
- Command *Tools → Reset timestamp template*.
- Setting *Name for {user}* (empty = login name of the computer, desktop only).
- Icon, screenshots and promo tile for the Joplin plugin directory.

### Changed
- Default stamp is now `*** {YYYY-MM-DD HH:mm:ss} ***` (e.g. `*** 2026-12-11 14:35:07 ***`).
  A format changed in 1.0 is taken over as `{format}`; `{YYYY-MM-DD-HH-mm-ss}` gives the 1.0 output.

## [1.0.0] - 2026-12-11

### Added
- Command "Insert timestamp" that inserts the current local time at the cursor,
  default format `YYYY-MM-DD-HH-mm-ss` (e.g. `2026-12-11-14-35-07`).
- Editor toolbar button (Markdown and Rich Text editor).
- Edit menu item with the shortcut `Ctrl+Alt+D` (desktop).
- Setting for the format: tokens `YYYY YY MM DD HH mm ss`, literal text in `[brackets]`.
- English and German texts, chosen from Joplin's language setting.

[Unreleased]: https://github.com/notDIRK/joplin-plugin-insert-timestamp/compare/v1.1.0...HEAD
[1.1.0]: https://github.com/notDIRK/joplin-plugin-insert-timestamp/compare/v1.0.0...v1.1.0
[1.0.0]: https://github.com/notDIRK/joplin-plugin-insert-timestamp/releases/tag/v1.0.0
