# Blader Humanizer audit — receptionist virtual (2026-12-17)

Skill commit: a32f24407364c74c812b43c15926d638bee1e072
Policy: plain-language-humanizer-2026-12-08
Source reviewed: publishing/humanizer/receptionist-virtual-before.md
Final file: content/blog/receptionist-virtual.md
Passes run: humanize → audit → final_fix

## Tells marked in the pre-edit draft

- Staged openers: "The first plus is time." and "The job has hard parts too." announced a list instead of giving the point. Rewrote them as direct statements: "You skip the drive and can use that time for sleep, kids, or errands." and "Some parts of the job are hard."
- Vague, inflated transitions: "The field has steady need." and "Growth can look many ways." carried no new fact. Replaced them with "The field still needs new workers." and "You can grow in several ways."
- Unclear attribution: "Smith.ai says its staff can grow into skilled support roles. PATLive says staff often move to other teams." did not match the wording on the source pages. Replaced with the checked facts: Smith.ai says agents can grow their career there, and PATLive says people in nearly every department started as virtual receptionists.
- Vague phrasing: "often need a high school diploma" softened the BLS wording, and "paid time off" hid the source detail of two weeks in the first year. Changed to "usually need a high school diploma" and "two weeks of paid time off in the first year."
- Source accuracy repairs during the audit: the S&S Urethane listing states $26 to $45 per hour based on experience, so the table now shows "$26.00 to $45.00/hr based on experience" and the FAQ range reads "$13.00 to $45.00 an hour." Posh lists $19/hr base and $21/hr with perfect attendance, which the table keeps.

## Final fix check

Read the whole article again after the edits. Every heading from the sheet outline stays in order, the job table has four verified listings with pay and sources, the internal link to inbound customer calls stays in the handoff section, and the FAQ answers match the body. Facts, links, dates and numbers were kept. Sentences stay short on purpose for the grade 3 plain-language target.

## Paragraph-length repair after rendered-gate review

The saved article had 20 body paragraphs with 4 to 6 sentences. Each was split at an existing sentence boundary into paragraphs of 2 or 3 sentences. No wording, facts, links, headings, table rows, or FAQ answers changed. The exact normalized text matches the prior saved draft word for word. All body paragraphs now have 2 to 3 sentences, so the owner's `paragraphs_max_three` check can be verified once a build slot is available.

A browser-equivalent `Intl.Segmenter` check then found one remaining dense paragraph. The segmenter treats the abbreviation "U.S." as a sentence break, so the paragraph with the BLS job count plus the 2% outlook sentence counted as four segments. Moved the 2% outlook sentence into the following paragraph without changing any words. All 49 prose paragraphs now segment to at most 3 sentences and none has fewer than 2. Humanizer metrics remain 1150 words, average 9.06 words per sentence, grade 3.36, and 0 sentences over 25 words.
