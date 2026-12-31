# टकटक टंकलेखन · Marathi Typing Game

Design by <a href="https://sagark4.github.io/">Sagar Kale</a>  
Keyboard layout design by Sagar Kale  
Implementation by ChatGPT 6.3 Astra  
© Marathi Shala Austria

## Getting started

1. Extract the entire ZIP into a permanent folder. Open **index.html** in desktop Firefox, Chrome or Chromium. Keep the folders together. There is no build step or installation.
2. Enter a name or select a saved player. For a Marathi name choose the Marathi keyboard and try `saagara` for सागर. Use an English keyboard layout. Both physical and on-screen input work.
3. Start the guided journey or choose Free practice. The Guide page has the complete interactive keyboard chart and rules in English, German and Marathi.
4. Choose Certificate in a player profile at any time. In the print dialog choose Save as PDF, A4 landscape, 100% scale and no browser headers or footers. If your print preview uses different printer margins, choose Fit. The certificate summarizes finished rounds. Printing during play pauses the current round.

Google Fonts provides Noto Sans Devanagari when online. For offline use install a Devanagari-capable font on the computer. Sound effects are synthesized locally. The game has no speech prompts, analytics or account service.

## Saving

One browser profile on one computer can hold multiple players. Use separate names. Use one game tab at a time to avoid overwriting newer saves. The game remembers one unfinished round per player, including the text, cursor, timing, mistakes and hints. Finished rounds keep scores and statistics. The notebook text itself is discarded on completion, so copy it first. Settings are shared on this browser.

Use **Download progress** on the journey or progress page to save a single player's JSON. Keep this file private. Use **Load progress** on the welcome screen to restore it. Matching names require confirmation before replacement. Back up before changing file locations, clearing browser data or switching browsers. File-based storage behavior depends on your browser settings. Private windows may discard saves. A storage warning means you should export before closing the game.

## Editing the content

Edit UTF-8 files in a plain text editor. These files are local JavaScript data loaded with script tags so a server is unnecessary. Keep the quotation marks, commas and separators in place. Reload the page after editing. Only install trusted code. Use your own writing and recordings.

| File | How to edit |
| --- | --- |
| content/words.js | Nine strings, one per stage. Separate words with spaces. Keep at least 35 words in each. The first 35 are taught in rounds of 5, 6, 7, 8 and 9 words. Free practice uses the whole list. |
| content/sentences.js | Three blocks in ascending difficulty. Put one sentence on each line. |
| content/poems.js | Three blocks. Each row has a title, a vertical bar and verse. Separate verse lines with a slash. |
| content/passages.js | Each row has an ID, title and text separated by vertical bars. Use unique lowercase IDs with letters, digits or hyphens. |
| content/coach.js | Edit the short messages for perfect, good and developing accuracy. |
| engine.js | Shared code chart, spelling and reverse conversion for game, guide and name entry. |

The reading bands consider length, vocabulary, markings and clusters together. They are separate from the nine word stages. Use custom practice for small texts. The guide lists supported signs. Use Marathi digits, plain spaces and normal line breaks. No English words in exercises.

## Recordings and hosting

For example, put your own recording of **विहीर** in **../audio/TakTak/well.mp3**. The first field of each passage row determines its filename. Only a completed passage attempts to load its recording. The native player appears after valid metadata loads. A missing file is silently skipped in the game and can cause a normal missing-resource entry in developer tools. No audio files are supplied.

For web hosting, publish the folder contents together on a static host such as GitHub Pages. Keep filenames and capitalization unchanged. Review ../privacy.html for your deployment. Hosting and local-file saves are separate. Transfer profiles using JSON.

## Optional developer checks

Run these commands from this folder. End users do not need any developer tools.

- With Node.js 20 or newer, run `node tests/check.js` to validate the repertoire, examples and every exercise.
- For browser tests install Python Playwright, its Firefox and Chromium browsers, and FFmpeg. Run `python tests/browser.py` and `python tests/journey.py` with a writable working directory. CHROME optionally selects a Chromium executable. ENGINES accepts a space-separated browser list. The tests use isolated profiles. The first writes screenshots and a Chromium PDF. The second uses a temporary copy and generates a brief test tone there.
