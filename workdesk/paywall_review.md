# Paywalled-source review (STEP_02 gate)

9 source(s) need a human decision. For each, mark a decision inline: `keep` / `drop` / `full-text` (you supply the article text) / `annotate` (note the paywall for readers).

## A. Paywalled → summarized from a Hacker News thread (NOT the article)
_The summary describes an HN discussion, not the source article. Decide: keep the HN-proxy summary, drop the source, or supply full text to re-summarize._

- (none)

## B. Unfetchable — fail-closed BLOCKED stub / dead link
_No usable content and no proxy. Decide: drop, or supply a corrected URL / full text._

- [x] **035** — https://www.reuters.com/world/china/deepseek-weighs-250-billion-ipo-valuation-filing-by-early-february-people-say-2026-12-10/  → decision: **HN-swap** (summarized news.ycombinator.com/item?id=50836838; stub removed, sources.md repinned to HN URL)
      - HN thread available: item?id=50836838 (483 pts / 454 comments, exact URL).
      - NOTE: same DeepSeek $250B IPO story as **009** (maccus.fr), which is already summarized → topic-duplicate; drop is reasonable.
- [x] **050** — https://www.wsj.com/tech/ai/openai-financials-show-just-how-much-it-has-riding-on-new-model-launches-e6b6ac98  → decision: **HN-swap** (summarized news.ycombinator.com/item?id=50869544; stub removed, sources.md repinned to HN URL)
      - HN thread available: item?id=50869544 (216 pts / 178 comments, exact URL).
- [x] **167** — https://www.nytimes.com/2026/12/07/us/politics/nsa-encryption-ai.html?unlocked_article_code=1.WFE.sg8U.T6zQNXsoLHwJ  → decision: **HN-swap** (summarized news.ycombinator.com/item?id=50812735; stub removed, sources.md repinned to HN URL)
      - HN thread available: item?id=50812735 (58 pts / 81 comments, exact URL). gift unlocked_article_code did NOT unlock in-browser.
      - NOTE: AI-crypto-weakness / NSA-PQC story is also covered by **010** (axios), **031** (applescoop), **060** (claude.com changelog), all already summarized.
- [x] **169** — https://www.reuters.com/world/americans-sour-nvidia-ceo-huang-skeptical-ai-reutersipsos-poll-finds-2026-12-09/  → decision: **HN-swap** (summarized news.ycombinator.com/item?id=50823054; stub removed, sources.md repinned to HN URL)
      - HN thread available: item?id=50823054 (120 pts / 184 comments, exact URL).

## C. Paywalled-domain link — real summary, but the reader link is gated
_Summary content is real (metered first view). Decide: keep as-is, annotate the paywall for readers, or drop. Items marked ⚠ may actually be block-page summaries — verify the body._

- [x] **005** — [uxdesign.cc] https://uxdesign.cc/ive-seen-this-movie-before-what-past-technology-waves-tell-us-about-ai-044d9e1d90e8  → decision: **keep as-is** (summary verified real)
- [x] **026** — [uxdesign.cc] https://uxdesign.cc/every-blocker-is-a-tool-you-havent-built-yet-b29b12b7e5bb  → decision: **keep as-is** (summary verified real)
- [x] **029** — [uxdesign.cc] https://uxdesign.cc/the-human-centered-approach-designers-bring-to-ai-evals-bb92a2244265  → decision: **keep as-is** (summary verified real)
- [x] **150** — [uxdesign.cc] https://uxdesign.cc/temp-love-why-de-slopping-comes-too-late-20179c9fbcdc  → decision: **keep as-is** (summary verified real)
- [x] **171** — [www.nature.com] https://www.nature.com/articles/d41586-026-04017-8  → decision: **keep as-is** (summary verified real)

## Review status
- [x] PAYWALL REVIEW COMPLETE - decisions applied

