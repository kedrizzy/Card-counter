# FisKot Live v6.0 — Teach Mode

For practice or games with agreed assistance. A standard 52-card deck, with on-device recognition and no API key. This is adaptive template matching, not a retrained neural network.

## Update GitHub Pages
Extract the ZIP, upload every file to the root of your existing Card-counter repository, and commit. Keep the existing Pages settings. Open the HTTPS website and refresh until the header says v6.0. If necessary, close and reopen the tab. No new repository is needed.

## Teach your deck
1. Start live camera or import a clear photo. Keep automatic adding off during calibration.
2. Tap Teach a card (works even for missed detections), or Teach beside a wrong candidate. This freezes a frame. Tap Zoom on a corner and then the printed corner if the symbols are small.
3. Drag a tight rectangle around the rank (both digits for 10). Then drag a rectangle around the small suit directly below it. Include only the intended symbol and a small amount of white paper. Use upright, well-lit cards for best results.
4. Select the real rank and suit. Optionally check Also add the correct card to the current counter. Save example. Repeat for more cards; use Full image to return to the unzoomed frame. Close & resume to rescan.
5. A star on a candidate indicates a close match to at least one learned glyph. Teach several clear examples of each distinct rank and suit, including red and black ranks and different lighting. Corrections are reused across cards sharing a rank or suit.
6. Use Reject only for a false detection such as a center pip or background. It stores the detected pair as a negative example. A visually similar genuine corner could also be suppressed, so avoid rejecting true cards. Teach a correct example or clear learning if needed.
7. If an incorrect card was already counted, correct it separately in the round counter. Training never silently deletes or relabels existing counts.

Learning is stored separately from round state in browser local storage, up to the newest 250 examples/rejections. New round does not delete training. Use Export learning for a JSON backup; Import merges valid samples. Clearing browser data or switching browsers can remove or hide local training. Clear learning resets samples but not the round. If storage is unavailable, export before closing the app. No photo files are stored in the learning database, only normalized glyph patterns and labels.

## Camera & accuracy
Open the published HTTPS URL, not the GitHub source preview or local downloaded file. Allow camera access; if the stream stalls try Fix preview, restart, or Safari. The camera stops on backgrounding. Photo recognition is manual-confirmation only. Continuous auto-add is off by default and requires four strong consecutive matches when enabled. Training improves classification of detected shapes, but cannot guarantee that a card corner is located or visible; missed corners may still require manual entry. Use a plain dark background and separated cards. This build has not been tested on physical iPhone hardware.

## Files
index.html, app.js, vision.js, scanner-worker.js, manifest.webmanifest, icon.svg, .nojekyll and this README. JavaScript syntax and synthetic-photo teaching, learned match, rejection, round reset and backup flows were checked in desktop Chromium with simulated browser storage; live iPhone camera and real-device storage have not been verified.
