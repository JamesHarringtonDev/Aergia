# Aergia - Roadmap & Planned Features

## Completed
- Right-click context menu to fill input with placeholder text
- Cmd+Click / Ctrl+Click to fill input directly
- Icons at all standard Chrome sizes
- Build script (`npm run build`) to zip the extension
- Dev script (`npm run dev`) to launch Chrome with the extension loaded

## Planned

### Popup UI
Add a toolbar popup (`popup.html` + `popup.js`) to surface settings and controls to the user.

### Per-site Custom Fill Values
Allow users to define custom fill values for specific input fields or domains, overriding the placeholder text. Store these in `chrome.storage.sync` so they persist across devices.

### Per-site Enable/Disable Toggle
Let users disable the extension on specific domains. Useful for sites where the Cmd+Click behaviour conflicts with existing page functionality.
