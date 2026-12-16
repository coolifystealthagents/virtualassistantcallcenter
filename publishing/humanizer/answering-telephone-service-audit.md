# Blader Humanizer audit — answering telephone service (2026-12-16)

Skill commit: a32f24407364c74c812b43c15926d638bee1e072
Policy: plain-language-humanizer-2026-12-08
Source reviewed: publishing/humanizer/answering-telephone-service-before.md
Final file: content/blog/answering-telephone-service.md
Passes run: humanize → audit → final_fix

## Tells marked in the pre-edit draft

- Staged list-like openers in the benefits section: "Time is the next gain.", "Cover is a third gain.", and "A steady first impression is the last perk." made each paragraph sound like a numbered pitch instead of plain talk.
- Fuzzy or informal wording: "taking pay" did not name payments clearly, "ask a lead for help" could be mistaken for a sales lead, "how news reaches the agents" was vague, and "Hear a test call" was awkward.
- A short filler sentence, "That steady care builds trust over time.", repeated the opener instead of moving the point forward.
- Absolute wording in the FAQ answer, "Your calls forward to the service.", skipped the fact that call forwarding is a setup option.
- The FAQ heading used title case ("Frequently Asked Questions"), which did not match the site's FAQ renderer.

## Humanize pass

Rewrote the marked passages in place with simple, direct verbs: "The service also gives you time back.", "It also adds cover.", "You also get a steady first impression.", "That care builds trust over time.", "taking payments", "a team lead", "updates reach the agents", "Your calls can forward to the service.", and "Listen to a test call". Kept the same section order, all headings, frontmatter, link targets, FAQ questions, and both Smith.ai reference links.

## Audit pass

Read the complete article from frontmatter through the References list. Checked every paragraph for the sheet's 2–3 short sentence rule, reviewed each heading and FAQ answer against the brief outline, and confirmed the internal after-hours answering link, FAQ asset, exact slug, title, description, and publication date. Confirmed there are no invented statistics, quotes, personal stories, or em dashes. Checked the factual definition claim against the cited Smith.ai pages.

## Final fix pass

Made two edits after the audit: changed the FAQ heading to `## Frequently asked questions` so the site's FAQ block and FAQPage schema detect it, and tightened the FAQ definition sentence to match the cited Smith.ai source: "defines an answering service as an off-site service hired to answer calls for a business." No facts, links, section order, or frontmatter fields were changed.

## Post-build owner-audit heading fix

Changed the FAQ heading from "Can an answering service book appointments?" to "Can an answering service schedule appointments?" after the exact-commit rendered owner audit matched the generated ToC anchor (`a[href*="book"]`) as a non-button CTA and scrolled the sidebar to it instead of the sidebar CTA. The answer already used booking language, facts and links are unchanged, and the final hash and reviewed section label were updated to match the edited file.

## Final plain-language measurements

- Words: 1,179
- Sentences: 118
- Average sentence length: 9.99 words
- Estimated Flesch-Kincaid grade: 3.28
- Sentences over 25 words: 0
- Paragraphs: 2–3 sentences each
- Plain-language review: passed on full read
- Facts preserved: yes
