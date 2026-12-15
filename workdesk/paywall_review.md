# Paywalled-source review (STEP_02 gate)

3 source(s) listed, all decided: **029** → keep (batch 1), **085** → keep (batch 2), **186** → keep (batch 3). For each, mark a decision inline: `keep` / `drop` / `full-text` (you supply the article text) / `annotate` (note the paywall for readers).

## A. Paywalled → summarized from a Hacker News thread (NOT the article)
_The summary describes an HN discussion, not the source article. Decide: keep the HN-proxy summary, drop the source, or supply full text to re-summarize._

- (none)

## B. Unfetchable — fail-closed BLOCKED stub / dead link
_No usable content and no proxy. Decide: drop, or supply a corrected URL / full text._

- (none)

## C. Paywalled-domain link — real summary, but the reader link is gated
_Summary content is real (metered first view). Decide: keep as-is, annotate the paywall for readers, or drop. Items marked ⚠ may actually be block-page summaries — verify the body._

- [x] **029** — [www.nature.com] https://www.nature.com/articles/d41586-026-03875-6  → decision: keep
- [x] **085** — [uxdesign.cc] https://uxdesign.cc/do-ai-models-design-apps-that-look-native-321a88574a6a  → decision: keep  (body SOURCE-VERIFIED via Playwright: full 14.8k-char article "Do AI models design native apps? 483 screens, measured" by Mathieu Poli; 483 screens / Material 3·2021 / iOS 26 floating tab bar all confirmed, no paywall wall hit in-browser — but uxdesign.cc is Medium-metered, so a repeat reader clicking through may be gated)
- [x] **186** — [www.newscientist.com] https://www.newscientist.com/article/2602472-openai-solved-a-huge-problem-in-computer-science-and-didnt-even-notice/  → decision: keep  (batch 3; NewScientist is metered. Summary SOURCE-VERIFIED via Playwright against the accessible lede — byline Matthew Sparkes, "Or Zamir / Tel Aviv University", and the "robot answering well-posed questions, not a scientist" framing all confirmed; the summary stays within the free lede and asserts no paywalled-only specifics. But a reader clicking through will likely hit the meter.)

