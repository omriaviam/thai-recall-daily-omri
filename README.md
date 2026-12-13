# Thai Recall

A static, no-account Thai vocabulary trainer with 442 cards: 210 records from all 22 pages of the supplied Thai.pdf, plus 178 additions from lesson-note images and 54 from a vocabulary workbook. English meanings, romanizations and example sentences retain the source wording and tone marks. Thai text is internal only. Distinct examples are retained.

## Run locally

Run `python -m http.server 8000` in this folder, then open http://localhost:8000. Do not open index.html directly: browsers restrict JSON loading from file URLs.

## Publish free on GitHub Pages

1. Create a public GitHub repository named `thai-recall-daily-omri`.
2. Upload index.html, style.css, app.js, data.json, the audio folder, and .nojekyll to its root. Preserve the audio folder structure (GitHub Desktop is convenient for uploading the full folder).
3. In Settings → Pages, select Deploy from a branch, branch main, folder /(root), then Save.
4. Open the HTTPS address shown by GitHub Pages once deployment finishes: https://omriaviam.github.io/thai-recall-daily-omri/ if using that account and repository name.

No build, dependencies, API keys, paid service or registration is required at runtime. Google Fonts is optional; system fonts are the fallback.

## Practice and progress

Tap the English meaning to reveal the pronunciation and example. Listen plays a bundled MP3 generated from the PDF's Thai spelling. Again schedules 10 minutes; A little tricky schedules 1 day; Got it starts at 3 days and doubles successful intervals up to 180 days. Due for review includes unseen words. All words permits unrestricted browsing. Saved words is independent of scheduling. Browsing alone never marks a word learned. Space reveals; arrow keys navigate.

Progress is local to each browser and origin. Export/import transfers it to another device or hosting address. Clearing browser data removes local progress.

## Audio and source fidelity

Audio uses Microsoft Thai neural TTS: Premwadee, with Niwat for w073. MP3 files are bundled so visitors need no installed Thai voice. PDF extraction artifacts involving Thai sara am and line breaks were normalized for synthesis; the original extracted spelling remains in data.json. English and romanized content was not translated or rewritten. The source itself may contain linguistic inconsistencies; fidelity to the supplied document does not constitute a native-speaker accuracy review. The synthesized audio has not been independently certified by a native Thai speaker.

Source PDF is not redistributed. Keep only the application files above in the Pages deployment; preview PNGs and this README are optional.


## 7 November 2026 update
Added 35 new words and phrases from the two supplied lesson-note images (245 cards total). Existing vocabulary was deduplicated by Thai word, including alternate romanizations. New cards retain the supplied romanization; only examples present in the notes are shown. Missing examples are hidden. The unambiguous rao variant is used for We / Us; the ambiguous phuo-gan variant was not synthesized. Thai spellings for new audio were reconstructed from the meanings and romanizations because the images contain no Thai script. The New filter shows this batch. Existing IDs and browser progress keys remain unchanged.

## 23 November 2026 update

Added 60 new vocabulary and phrase cards from three supplied lesson-note images; total 305. Skipped 11 existing entries by Thai identity and meaning despite alternate romanizations: a few days, make a wish, sometimes, yet, finished, tired, sleep, wake up, tourist, cold, and noodles. Purple example sentences accompany their corresponding new word rather than becoming duplicate cards. Standalone phrases in the notes remain phrase cards.

The New filter now shows the 23 November batch. All 245 existing records and IDs are unchanged, and the browser progress key is unchanged. No examples were invented where none were supplied. As with the previous image batch, the Thai spelling for synthesis was reconstructed internally from the provided meanings and romanizations. The visible source romanizations were preserved even where their spelling or tone notation differs from standard Thai pronunciation. New audio uses Premwadee, with Niwat for w265.

Validation: all 60 new MP3 files decoded successfully; actual playback, all new card contents, example visibility, mobile overflow, absence of Thai script in the UI, and persistence of old and new progress passed browser checks. Existing data was compared against the pre-update baseline.

## 27 November 2026 update

Added 16 new words and phrases from the supplied lesson-note image, for 321 cards total. Skipped six existing entries: Still / Yet, Never yet / Have not yet, Teach, Often / Frequently, Difficult / Hard, and More than. The new comparison phrase "Same as / Similar to / Like" has its own Thai expression, distinct from the existing shorter word. The New filter shows this batch.

Source examples accompany Half and Rent. Both supplied examples for Immediately / Go ahead appear together, each paired with its romanization and without audio buttons. Examples attached to skipped vocabulary do not create duplicate cards or replace existing content. All 305 previous records and IDs are unchanged. Thai spellings are internal TTS inputs reconstructed from the supplied meanings and romanizations; the visible text retains the image's wording and tone marks.

## 30 November 2026 update

Added 12 new words and phrases from the supplied lesson-note image (dc4laqsnffjs73bjkgd0.jpg), for 333 cards total. Skipped Woman / Female and Man / Male because they already exist. Ticket and Drive a car include their supplied examples. The standalone phrase You look relaxed is included as a card. The two Exercise / Work out romanizations share one card.

All 321 previous records and IDs are unchanged. The New filter shows this batch. Visible meanings and romanizations retain the source wording and tone marks; Thai spellings are reconstructed internally for native Thai synthesis. No examples were invented.

Audio uses Premwadee, with Niwat for w322 and w331. Validation passed for all 12 audio files, playback, new card contents, mobile overflow, absence of Thai script in the UI, and persistence of old and new progress.

## 2 December 2026 update

Added 17 new words and phrases from dc6km5sqisns738s7acg.jpg, for 350 cards total. Skipped eight existing entries: More than, All day, Teach, Speak, All / Entire / Whole, Feel, Elsewhere, and Other people. Source examples accompany Forget, Better / Better than, and Change. The standalone cycling template and the two standalone sentences are cards; unspecified places remain blank. Examples belonging to skipped words do not create duplicate cards.

All 333 previous records and IDs remain unchanged. The New filter shows this batch. Visible text preserves source meanings and tone marks. Thai spellings are reconstructed internally for native Thai synthesis; no examples or place names were invented.

Audio uses Premwadee, with Niwat for w338, w339, w340, w348, and w350. All 17 MP3 files decoded successfully. Browser checks passed for playback, all new card contents and example visibility, mobile overflow, absence of Thai script in the interface, and persistence of old and new progress.

## 7 December 2026 update

Added 10 new words and standalone phrases from the supplied image; skipped six existing vocabulary entries. Examples accompany Smile, Many things, and End of the year. Examples for existing Mostly and Often do not create duplicate cards. All 350 previous records and IDs remain unchanged. Source romanizations and meanings are preserved; Thai spellings are reconstructed internally for native Thai TTS. The New filter shows this batch.

## 9 December 2026 update

Added 18 words and phrases from dcb8phmbb8gc7382smt0.jpg; skipped seven existing entries: Before, Elsewhere, Better, Use, Same, Difficult, and Again. The supplied sauce sentence accompanies Dipping sauce. Examples attached to skipped vocabulary do not create duplicate cards. Explicit color phrases include the color word; Want / Want to is distinct from the existing ordering word.

All 360 previous records and IDs are unchanged. Visible meanings and romanizations retain the source wording and tone marks. Thai spellings are reconstructed internally for native Thai synthesis; no examples were invented. The New filter shows this batch.

All 18 new audio files use Premwadee. Browser checks passed for decoding all audio files, playback, card and example content, mobile overflow, absence of Thai script in the interface, and persistence of old and new progress.

## 13 December 2026 update

Added 10 cards from the lesson image, including three standalone phrases. The tiger and bear sentence is the example for Tiger. The bus destination stays blank as supplied. Skipped eight existing entries, including the shorter form of Get well soon. All 378 previous records and IDs are unchanged. Thai spellings for audio were reconstructed from the supplied meanings and romanizations.

## 13 December 2026 vocabulary workbook

The workbook contains 128 populated rows, including 16 entries below the main table. Two rows list alternatives and two spellings of the same Thai word for fast share one card. Its 129 distinct terms reuse 75 existing cards and add 54. The original 388 records and their IDs are unchanged. The New filter shows the 54 additions.

The first visit per browser saves the 129 cards, preserving other stars and review history. The same applies to a backup from before the update. Unstarring one of these cards returns it to All words. The choice survives reloads and progress exports. Due reviews remain available regardless of folder.

New cards use English translations and the supplied romanizations and examples where present. The two Hebrew-only entries use phǒm gɔ̂ɔ mʉ̌an-gan (Me too) and chin (Get used to). No examples were added for rows without examples.
