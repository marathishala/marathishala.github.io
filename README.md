# Marathi Shala Austria games

Copy these files together into the existing GitHub Pages games directory. Keep your existing msalogo-400.jpg beside index.html. The image is intentionally excluded from the archive. Keep the existing aksharmitra/ and aksharnivad/ directories for the two links on the menu. The main and policy pages use the names index.html and privacy.html.

For a local preview, run `python3 -m http.server 8000` from this folder and open <http://localhost:8000/>. Use HTTP or HTTPS for shared profile storage and the certificate logo. Opening files directly may isolate each page's storage or cause a browser to substitute the school name for the logo.

## Shared files

- school.css contains the Google Fonts import, layout, controls, and responsive styles. The word puzzle retains its specialized board styles.
- school.js provides the welcome form, local profiles, and certificate generation. No build step or external PDF service is required.
- The HTML files retain the game rules, questions and embedded sounds.

## Adding another पहिले अक्षर ओळखा set

In index.html, copy the link inside the choices block and edit its path and letter list. The menu automatically accommodates extra groups. The root privacy policy covers games without a separate policy.

## Progress and awards

Names and best scores save automatically when browser storage is available. Select a saved name to load best scores, or select हटवा to remove that profile. Use distinct names for different players. Each play session starts fresh. The old anonymous शब्दबंध score is left untouched and is not assigned to a player.

Use the PDF button after 280 points in रंग or any चौदाखडी game, 320 in अवयव, all three स्वर stages, or each completed शब्दबंध round. Certificates are single-page landscape PDFs with rasterized text for consistent Marathi rendering. A download uses the student's name inside the document only.

## Quick checks after deployment

- Test on a phone with sound enabled. Confirm replay, volume, the four answer buttons, and the alignment of the arrow in अवयव.
- In स्वर, a wrong selection should turn red while the correct choice turns green. A correct selection alone should turn green.
- Save a test name, earn points, switch games and return. Confirm the original best score loads for that name.
- Download a certificate and check the logo, date, game, score and name. Continue play, then delete the test profile.
