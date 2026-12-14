# Thymer Emoji Icons

A lightweight [Thymer](https://thymer.com) Global App Plugin that lets you use any native Unicode emoji as an icon for collections, pages, virtual `Nest by Property` folders, and [Dumb Folders](https://github.com/parham-shafti/thymer-dumb-folders) in the sidebar.

![Thymer Emoji Icons demo](Assets/demo.gif)

## Features

- **One gesture for everything:** `Option` (`Alt` on Windows/Linux) + click any item in the sidebar — collection, folder, virtual folder, or page — to open the emoji picker.
- **Full Unicode library (1,923 emojis):** Browse 9 standard categories (`Objects`, `Smileys & Emotion`, `People & Body`, `Animals & Nature`, `Food & Drink`, `Travel & Places`, `Activities`, `Symbols`, `Flags`) or search across all emojis by English name.
- **Paste any system emoji:** Press `Ctrl+Cmd+Space` (macOS) or `Win+.` (Windows) in the search input and hit `Enter` to use any custom emoji or skin-tone variant.
- **Automatic title emoji extraction:** Items whose titles already start with an emoji (e.g. `💵 Finance`, `🇯🇵 Japan`) or numbered project titles (`009 🇪🇸 Learn Spanish`) automatically place that emoji in the icon slot instead of showing a duplicate monochrome icon next to it.
- **Works with Dumb Folders:** Replaces folder header icons cleanly in both the expanded sidebar and the collapsed icon rail / flyouts without fighting `Dumb Folders` DOM updates.
- **Synced across devices:** Icon assignments are stored in the plugin's own configuration (`custom.emojiIcons`) and mirrored to `localStorage` with a revision timestamp.
- **Reversible:** Click **Reset** in the picker (or disable the plugin) to restore Thymer's default Tabler icons.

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

## Usage

- **Set or change an emoji:** Hold `Option` (`Alt`) and click any collection, folder, virtual folder, or page in the sidebar.
- **Search:** Type any English keyword (e.g. `rocket`, `book`, `japan`, `money`) to search across all 1,923 emojis.
- **Reset to default:** Open the picker on an item and click **Reset**.
- **Automatic from title:** Prefix any page or Choice folder with an emoji (e.g. `🚀 Business`) and the plugin will render it directly in the icon slot.

## How it works

Thymer's built-in icon system only accepts Tabler icon class names (`ti-*`). This plugin uses a lightweight `MutationObserver` scoped to `.sidebar` to swap the rendered icon glyph with your chosen emoji and suppress the underlying `::before` Tabler glyph via CSS (`[data-emj-applied]::before { display: none }`). Your underlying Thymer records, titles, and built-in icon properties are never modified.

## License

MIT
