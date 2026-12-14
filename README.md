# Thymer Emoji Icons

A lightweight [Thymer](https://thymer.com) Global App Plugin that lets you use any native Unicode emoji as an icon for collections, pages, virtual `Nest by Property` folders, and [Dumb Folders](https://github.com/parham-shafti/thymer-dumb-folders) in the sidebar.

![Thymer Emoji Icons demo](Assets/demo.gif)

## Usage

- **Set or change an icon:** Hold `Option` (`Alt` on Windows/Linux) and click any collection, folder, virtual folder, or page in the sidebar to open the emoji picker.
- **Find or paste any emoji:** Browse 9 categories, type an English keyword (e.g. `rocket`, `book`, `japan`, `money`) to search all 1,923 emojis, or paste any system emoji (`Ctrl+Cmd+Space` on macOS / `Win+.` on Windows) and press `Enter`.
- **Reset to default:** Open the picker on an item and click **Reset** to restore Thymer's default icon.
- **Automatic from title:** Start any page or Choice folder title with an emoji (e.g. `🚀 Business`, `🇯🇵 Japan`) or a numbered prefix (`009 🇪🇸 Learn Spanish`) and it will automatically appear in the icon slot.

## Installation

### Install from URL (Recommended)

1. In Thymer, open **Settings → Plugins** (or run **Plugins** from the Command Palette `Cmd+P` / `Ctrl+P`).
2. Click **Add plugin → Install from URL**.
3. Paste the repository URL:
   ```text
   https://github.com/rgurov/thymer-emoji-icons
   ```
4. Click **Load Plugin**, review the details, and confirm installation (**Install**, or **Open Draft → Preview → Save**).

To receive future releases, open **Plugins → Check for updates**. Your saved emoji assignments are preserved across updates.

### Manual installation

1. Open **Plugins → Add plugin → Create a plugin** under **Global Plugins**.
2. Paste [`plugin.js`](plugin.js) into **Custom Code** and [`plugin.json`](plugin.json) into **Configuration**.
3. Click **Preview → Save** and reload the workspace (`Cmd+R` / `Ctrl+R`).

> **Note:** Do not leave Hot Reload enabled for daily use — it is a development feature and can prevent plugin configuration changes from persisting cleanly.

## Features

- **One gesture for everything:** `Option` / `Alt` + click works on collections, pages, virtual `Nest by Property` folders, and [Dumb Folders](https://github.com/parham-shafti/thymer-dumb-folders).
- **Full Unicode library (1,923 emojis):** 9 standard categories (`Objects`, `Smileys & Emotion`, `People & Body`, `Animals & Nature`, `Food & Drink`, `Travel & Places`, `Activities`, `Symbols`, `Flags`) with instant English keyword search.
- **Works with Dumb Folders:** Replaces folder header icons cleanly in both the expanded sidebar and the collapsed icon rail / flyouts without fighting `Dumb Folders` DOM updates.
- **Synced across devices:** Icon assignments are stored in the plugin's own configuration (`custom.emojiIcons`) and mirrored to `localStorage` with a revision timestamp.
- **Non-destructive:** Your underlying Thymer records, titles, and built-in icon properties are never modified — disabling the plugin restores default icons immediately.

## How it works

Thymer's built-in icon system only accepts Tabler icon class names (`ti-*`). This plugin uses a lightweight `MutationObserver` scoped to `.sidebar` to swap the rendered icon glyph with your chosen emoji and suppress the underlying `::before` Tabler glyph via CSS (`[data-emj-applied]::before { display: none }`).

## License

MIT
