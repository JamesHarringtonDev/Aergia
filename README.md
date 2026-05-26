# Aergia

A Chromium browser extension that lets you instantly fill input fields with their placeholder text — no more typing dummy data by hand.

---

## What it does

When testing or exploring web forms, input fields often have placeholder text describing what goes in them. Aergia gives you three ways to fill any input with that placeholder text in one action:

| Trigger | How |
|---|---|
| **Right-click menu** | Right-click any input → "Fill with placeholder text" |
| **Cmd+Click / Ctrl+Click** | Hold Cmd (Mac) or Ctrl (Windows/Linux) and click an input |

Works on standard `<input>` fields, `<textarea>`, and `contenteditable` elements. Also plays nicely with React, Vue, and Angular apps by using the native value setter and dispatching `input`/`change` events.

---

## Project structure

```
Aergia/
├── manifest.json      # Extension config (Manifest V3)
├── background.js      # Service worker — registers context menu & keyboard shortcut
├── content.js         # Injected into pages — handles click detection & fills inputs
├── icons/             # Extension icons at 16, 32, 48, and 128px
└── dist/              # Build output (gitignored)
```

---

## How it's built

- **Manifest V3** — the current standard for Chrome extensions
- **Background service worker** (`background.js`) — handles the context menu registration and listens for the keyboard shortcut command, then messages the content script to act
- **Content script** (`content.js`) — injected into every page, tracks right-clicked inputs, listens for Cmd/Ctrl+Click, and does the actual fill
- **No dependencies** — pure vanilla JS, nothing to install or bundle

---

## Getting started

### Load for development

```bash
npm run dev
```

Launches Chrome with the extension loaded from the project folder. After any code change, go to `chrome://extensions` and hit the refresh button on Aergia.

### Build for distribution

```bash
npm run build
```

Produces `dist/aergia.zip` ready to upload to the Chrome Web Store or share manually.

### Install permanently in Firefox Developer Edition

Firefox requires extensions to be signed unless you're using Firefox Developer Edition with signature checking disabled.

1. Download [Firefox Developer Edition](https://www.mozilla.org/firefox/developer/)
2. Open `about:config`, search for `xpinstall.signatures.required` and set it to `false`
3. Run the build:
   ```bash
   npm run dev:firefox
   ```
4. Open `about:addons` → click the gear icon → "Install Add-on From File"
5. Select the `.xpi` from `dist/firefox/web-ext-artifacts/`

The extension will now persist across Firefox restarts.

---

## What's coming next

- **Popup UI** — a toolbar popup to surface settings and controls
- **Per-site custom fill values** — override placeholder text with your own values per domain, synced across devices via `chrome.storage.sync`
- **Per-site enable/disable toggle** — turn Aergia off on specific domains where the Cmd+Click behaviour might conflict with the page
