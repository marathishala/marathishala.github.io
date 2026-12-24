# अक्षरमित्र · Marathi tracing v10

Extract the ZIP and open index.html in a modern browser, or upload the extracted files together to your static site. No build step or server-side code is needed. Use the same browser and site origin as v8 to keep existing profiles. Local file URLs can have separate storage for each path.

## Practice

Choose a child, then tap **क्रम पाहा** to watch the strokes. Match the numbered picture and follow the orange start dot and arrow on the writing pad. Touch the dot for a single-point mark. Write vowel signs before drawing the headline from left to right. Where Noto has a gap, the headline is split into two movements.

The timer starts on first contact. The time bonus falls linearly from 3 to 0 over 90 seconds. It pauses on a successful pen lift and resumes for further corrections. **मागे** undoes a stroke and **पुसा** resets the attempt. **पुढील रूप** or Enter records the current result, including zero. A zero does not complete the form.

Manual consonant selection starts all 14 forms. Automatic practice covers 519 forms in order until each has earned points. Review then ranks forms by average, lowest first, once per round. Each child's attempts, total, average, best and latest score are stored per form. No handwriting samples are saved. Prior scores keep their original values even though scoring changed in v9.

## Guide and scoring

The five reference pages cover consonants and two conjuncts. The numbered movements follow those examples as closely as Noto allows. The book and Noto use different shapes for some loops, joins and open curves. Vowels and signs are inferred teaching sequences. These are editable in paths.js. The Noto Sans Devanagari Regular outlines in outlines.js were shaped with HarfBuzz at 1,000 units per em. Both canvases use these same local outlines, independent of the interface font. The interface loads Noto Sans Devanagari from the Google Fonts CDN. If unavailable, it uses system fonts. No font files are bundled. See LICENSE-Noto.txt.

The recognizer samples strokes by distance. It checks sequence, direction, required marks and headline, with tolerance for small gaps and lifts. It requires at least 76% of the guide to be covered and at least 72% of the ink to lie near the guide. Individual strokes have additional minimums. Excess ink reduces the score. This is a geometric heuristic and can misjudge real handwriting, especially at crossing points.

After the pass checks, up to 7 points reflect the distance from the guide to the ink and back, plus coverage. See score.js for the thresholds and formula. For a gentler grade, increase the two 105 denominators together. This does not change the recognition thresholds.

## Verification

Run `node verify.cjs` with Node.js 20 or newer. No packages are needed. It checks 519 forms across 14,130 synthetic cases. The tests do not simulate real children's handwriting, physical tablet sensors or browser layout.

## लिखाणाचा सराव · Freehand writing

Edit **aksharmitra/homework.js** in UTF-8. Add an entry inside the array for each exercise, for example

```js
{ label: 'Homework 21 Jan', text: 'मला मराठी आवडते. मी रोज लिहितो.' },
```

Use a unique label, keep the trailing comma and use `\n` for a new paragraph. Publish the file and reload the page. These texts are public. Keep personal details out of them. Existing drafts retain their original text.

Select or enter a name to resume saved work. Each exercise saves locally after strokes and sentence changes. Use the same browser and site. Download the PDF before clearing site data. A green check marks a line with ink. The teacher reviews handwriting against the model, with no automatic accuracy grade.
