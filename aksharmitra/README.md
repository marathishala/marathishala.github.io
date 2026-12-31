# अक्षरमित्र · Marathi tracing v15

Extract the ZIP and open index.html in a modern browser, or upload the extracted files together to your static site. No build step or server-side code is needed. Use the same browser and site origin as v8 to keep existing profiles. Local file URLs can have separate storage for each path.

## Practice

Each form plays automatically at 3×. Use **क्रम पाहा** beside Undo to replay at 1× by default. The slider changes manual playback from 0.5× to 3×, even during replay. The writing pad unlocks after playback. Match the numbered picture and follow the orange start dot and arrow on the writing pad. Touch the dot for a single-point mark. Write vowel signs before drawing the headline from left to right. For ि draw the vertical before the curve. For ी draw the curve before the vertical. Where Noto has a gap, the headline is split into two movements.

The timer starts on first contact. The 3-point bonus is full through 1 second per expected stroke, then drops to zero at 4 seconds per expected stroke. For क (4 strokes) the bonus falls between 4 and 16 seconds. For कौ (7 strokes) it falls between 7 and 28 seconds. Extra pen lifts do not extend the allowance. Only pen-down time counts. Reading the guide between strokes costs no time. **मागे** undoes a stroke and **पुसा** resets the attempt. **पुढील रूप** or Enter records the current drawing, including a zero. A blank pad skips without saving. A zero does not complete the form.

Manual consonant selection starts all 14 forms. Automatic practice covers 519 forms in order until each has earned points. Review then ranks forms by average, lowest first, once per round. Each child's attempts, total, average, best and latest score are stored per form. Existing scores stay in localStorage. Each new nonblank submission, including a zero, saves a separate drawing in IndexedDB. The certificate groups drawings by form in submission order. The certificate excludes zero scores from counts, averages and samples. It combines positive attempts, average and star counts with all, the last three or the latest available drawing per form. The selected view also prints. Scores from before drawing storage and older blank skips have no drawings. Pre-v15 scores still count toward averages but carry no star rating. Clearing site data can remove both stores.

## Guide and scoring

The five reference pages cover consonants and two conjuncts. The numbered movements follow those examples as closely as Noto allows. The book and Noto use different shapes for some loops, joins and open curves. Vowels and signs are inferred teaching sequences. These are editable in paths.js. The Noto Sans Devanagari Regular outlines in outlines.js were shaped with HarfBuzz at 1,000 units per em. Both canvases use these same local outlines, independent of the interface font. The interface loads Noto Sans Devanagari from the Google Fonts CDN. If unavailable, it uses system fonts. No font files are bundled. See LICENSE-Noto.txt.

For the technique star, the recognizer samples strokes by distance. It checks sequence, direction, required marks and headline, with tolerance for small gaps and lifts. It requires at least 60% of the guide to be covered and at least 58% of the ink to lie within 40 canvas units of the guide. Individual strokes have additional minimums. Start the strokes in order and follow the arrows. The recognizer looks for a moving start (roughly 22% of a stroke), so you can return to finish a previous stroke. Each stroke must be at least 60% covered before starting the left-to-right headline. Small touch-ups can follow it. Excess ink reduces the score. This is a geometric heuristic and can misjudge real handwriting, especially at crossing points.

Each nonblank attempt can earn 5 points for accuracy and 3 for speed, independently. The star adds 2 for meeting the technique checks. Blank attempts earn zero. Any positive score completes the form. Orange feedback after a pen lift explains clear order or direction errors. Both Next buttons save the same result. Edit the commented TRACING settings at the top of score.js and reload. For a gentler grade, increase distanceScale from 105. This does not change the recognition thresholds.

## Verification

Run `node verify.cjs` with Node.js 20 or newer. No packages are needed. It checks 519 forms with synthetic traces and timer checks at the default settings. The tests do not simulate real children's handwriting, physical tablet sensors or browser layout.

## लिखाणाचा सराव · Freehand writing

Edit **aksharmitra/homework.js** in UTF-8. Add an entry inside the array for each exercise, for example

```js
{ label: 'Homework 21 Jan', text: 'मला मराठी आवडते. मी रोज लिहितो.' },
```

Use a unique label, keep the trailing comma and use `\n` for a new paragraph. Publish the file and reload the page. These texts are public. Keep personal details out of them. Existing drafts retain their original text.

Select or enter a name to resume saved work. Each exercise saves locally after strokes and sentence changes. Use the same browser and site. Download the PDF before clearing site data. A green check marks a line with ink. The teacher reviews handwriting against the model, with no automatic accuracy grade.
