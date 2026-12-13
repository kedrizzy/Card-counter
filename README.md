# FisKot Live v5.0 — Corner recognition

For practice or games where everyone agrees to assistance. One standard deck. Computer vision is experimental, not a trained AI model. All image processing is on-device.

## GitHub Pages
1. Extract the ZIP. Upload every file (not the ZIP or enclosing folder) to the repository root, replacing old index.html. Commit changes.
2. Repository Settings > Pages > Build and deployment > Deploy from a branch > main > /(root) > Save.
3. Open the published HTTPS URL shown in Pages in Edge or Safari (not the repository file preview). Refresh the page. Header should show v5.0.
4. Tap Start live camera, allow permission. Use My hand, then Played cards. Select Upright (fast) for flat cards, Fan / tilted for fanned cards, or All angles for rotated cards. Hold steady. Tap a candidate to correct/confirm, or use manual grid.
5. If camera fails, check iPhone Settings > Apps > Edge (or Safari) camera access, and site permissions when available. Tap Fix preview or restart. Try Safari. The photo/import modes do not require a live stream. Diagnostics are under the camera panel. Send the copied diagnostics if problems persist.

Photo recognition requires tapping candidates. Auto-add only applies to live detection after 4 successive strong matches with sufficient classification margin; off by default. Manual changes lock a card until Unlock corrections. Reset at the start of each new deal. Camera stops when app is backgrounded. No service worker is installed, to avoid stale app cache; initial page load requires network access. Camera requires a secure origin.

## Files
- index.html: UI
- app.js: camera, counter, photo and state management
- vision.js: pattern recognition engine
- scanner-worker.js: background processing
- manifest.webmanifest, icon.svg: installation metadata

No server or API key is needed. Recognition remains sensitive to lighting, deck design, rotation and overlap. Not validated on physical iPhone hardware. Use a dark plain background and keep all corner indices visible.

## v5 recognition changes
Rejects candidates without a nearby contrasting left card edge and light card face. Designed to avoid central pips and background textures. This conservative approach may miss heavily overlapping cards or light backgrounds. Use a dark plain surface; scan separated cards or small groups. Auto-add off by default. Reset any incorrect counts from v4.
