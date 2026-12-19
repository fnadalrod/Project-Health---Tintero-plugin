# Project Health

A sidebar panel for [Tintero](https://tintero.app). It shows where your project is saved and checks that every chapter and document still has its text. It never changes your project.

## Install

1. Download `plugin.zip` from the [latest release](../../releases/latest).
2. In Tintero, open **Extensions > Manage Plugins** and click **Install Plugin**.
3. Choose the downloaded `plugin.zip`, review the permissions and accept.

The panel appears in the left sidebar as **Health**. To update, install the newer `plugin.zip` the same way.

## Health

- **Where this project is saved.** The folder Tintero is writing to right now, with a button to copy it. It warns you when that folder is inside a cloud service (iCloud Drive, OneDrive, Dropbox, Google Drive and others), or on an external or network drive, because files there can become unreadable when the service pauses or the drive is disconnected.
- **Chapters and documents.** Reads each one and flags those that look wrong:
  - a chapter saved with words that now reads empty;
  - one whose saved file has text while Tintero shows it empty;
  - one Tintero cannot read at all;
  - one that is empty now but had text in an earlier version.

  For each one it tells you the latest version in View > History that still has text, so you can restore it there.
- **Safety net.** Open tabs with changes not saved to disk yet; chapters and documents with text but no version in their local history (and, worse, no word count either, so nothing would notice if they went blank); the latest local backup and how many items changed after it, with a warning when it is a week old; and what went empty or disappeared since the previous check.
- **Report for support.** A plain-text summary to send to Tintero support. It contains no text from your book: the project name, its folder, the names and word counts of the chapters it flags, the backup gap, the change since the previous check and the latest errors and warnings from the app log.

## Advanced

- **Summary.** When the project was created and last saved, the latest change to any chapter, how many chapters, documents, folders, characters, world elements and notes it has, the words in chapters and in documents, and the chapters and words in each status.
- **Writing, last 14 days.** A bar per day from the word log (accent when the day met its goal), the words logged, the days written, the current streak, the minutes writing and the writing goals.
- **Local history.** The local backups (automatic or manual, with their label) and the chapters and documents changed most recently.
- **History of a chapter or document.** Every version kept in its local history, with its date, words, letters and who made it.
- **Project explorer.** A large dialog with a sortable table of every chapter and document (words, created, modified, versions, snapshots and what the check found). A row opens all its metadata, its local history and its snapshots. Two more tabs list the backups and the writing logged per day, and everything can be searched and copied as JSON.
- **Raw data.** Every collection Tintero keeps for the project (chapters, documents, folders, characters, world, notes, plot grids, boards, collections, tags, images, bookmarks, goals, word and minute logs, timelines, flow maps, sources, audio and PDFs, world templates, backups) as raw JSON, with search and copy.

## Debug

- **Saving, live.** The saves, changes, opened files and tab switches Tintero announces while the panel is open, and how many changes came after the last save.
- **App log.** The last lines Tintero wrote to its console (it keeps 500), errors and warnings first, with a button to copy them all.
- **Check history.** Every check is stored on this device (in the plugin's own storage, not in the project), so you can tell when something broke.
- **Cloud.** For projects with cloud backups: the latest one, what changed since and how many changes are not uploaded yet. Needs Tintero 0.10.14 or later.

## Permissions

It only reads. `fs.read` is used to read a chapter's saved file directly, to tell apart a chapter whose file is fine from one whose file is missing. `fs.platform` goes into the support report. `backup.list`, `project.read.analytics` and `project.read.snapshots` feed the local history, the writing activity and the cloud comparison. `debug.console` reads the app log, `storage` keeps the check history and `editor.read` lists the open tabs.

Requires Tintero 0.10.13 or later.

## Development

```sh
make test      # the logic, with Node 20 or later
make package   # tests, then plugin.zip with plugin.json, plugin.js, plugin.css and icon.svg
```

The panel's logic (`core` in `plugin.js`) has no access to Tintero, so it is tested in Node. The panel itself only boots inside Tintero.

Languages: English and Spanish. Any other app language falls back to English.
