# Annex Journal Curation Criteria (v5: Edgy, Insightful & Coverage-Aware)

The Annex Journal is a curated collection for readers seeking unique, non-obvious insights that challenge their thinking. It is the "B-side" of deep cuts, not a repository for leftovers. It also carries the week's strong work in domains the main journal had no theme for — hands-on craft, design, and tooling that would otherwise be lost to the omitted pile.

## Core Principles

1.  **Strict Exclusivity:** The Annex is curated *exclusively* from `omitted_sources.md`. Any article chosen for the main journal is automatically ineligible for the Annex, ensuring zero overlap.
2.  **Thematic Complementarity (not strict independence):** The annex is not a dumping ground for overflow, but it is also not barred from a main theme's subject. An article that *touches* a main theme's subject IS a valid annex candidate when it offers a **distinct treatment** the main theme's articles do not provide — a concrete tool or implementation, a hands-on case study with real data, a history/genealogy, a concept that extends the theme, or a reflective/satirical angle. What stays out is **pure overflow**: the same angle on the same subject, left over only because the main theme was already full.
    - **Example (2026-12-12):** 088 (the "software factory" history) and 071 (the "software studio" concept) were admitted alongside the main software-factory theme because each adds a treatment — a genealogy, a concept-beyond — that the theme's articles lacked.
3.  **Demand for Originality:** Every selected source must provide a unique perspective, novel knowledge, or a fresh point of view. If a reader can find the same idea everywhere else, it doesn't belong here.
4.  **Zero Hype Policy:** We filter aggressively for substance over speculation. Articles must be grounded in practical reality, deep analysis, or credible, evidence-backed arguments. Marketing fluff and hype are explicitly rejected.
5.  **`annex_flag` Is a Positive Annex Signal, Never a Main Veto:** The `annex_flag` (set in the admin UI) records that an editor considers the article a good Annex candidate. It must never be used to exclude, skip, or downrank an article during main-journal selection (STEP_03b / STEP_04): main selection is decided first, on thematic fit and signal purity (see `curation_criteria.md`), exactly as for an unflagged article. An annex-flagged article that earns a main slot goes to the main journal (and is then ineligible for the Annex per Principle 1). An annex-flagged article that is *not* chosen for main is an Annex candidate, evaluated against the Annex criteria above like any other candidate. The flag carries no weight for or against a main slot.

6.  **Rescue Uncovered Domains:** When the week's approved main themes leave an entire strong content domain unrepresented, the annex should surface the best pieces from that domain rather than letting them fall to omitted. A high-signal, high-uniqueness article that the main journal has **no thematic home** for is a *prime* annex candidate — "it didn't fit a main theme" is the reason it would otherwise be lost, not a reason to drop it. Sweep for this gap explicitly during STEP_04/STEP_05 candidate generation: list the domains the approved themes cover, then look at what strong work sits *outside* them.
    - **Example (2026-12-12):** the seven main themes covered no frontend / design / design-system / creative-coding / visual-craft work, so eight such pieces (CSS-migration case study 152, freee design-system skills 064, No Slop UI 048, pixelcore 221, pixel-art guide 034, Slop Sans 030, Qwen-SVG repo 007, Valibot 128) had fallen to omitted; they belong in the annex.

## Content Pillars

1.  **Advanced Tactics & Unconventional Wisdom:**
    - **What it is:** Actionable guides, clever tool configurations, and non-obvious techniques that offer a high-leverage advantage. We skip "Hello World" and focus on the "Aha!" moments for experienced practitioners.
    - **Why it's in the Annex:** It provides the "how" in a way that respects the reader's intelligence, focusing on practical, edgy solutions that aren't part of the mainstream narrative.

2.  **Substantive Critique & Contrarian Views:**
    - **What it is:** Well-reasoned critiques of current trends, contrarian viewpoints that challenge the consensus, and deep dives into the potential second-order effects of new technologies.
    - **Why it's in the Annex:** These are the important, often-unheard arguments that provide a more complete picture of the AI landscape. It's the home for the loyal opposition and the critical friend.

3.  **Niche Explorations & Deep Dives:**
    - **What it is:** In-depth explorations of niche topics, specialized use cases, or forgotten histories that shed new light on the present.
    - **Why it's in the Annex:** To surface valuable knowledge from the long tail, giving readers access to ideas they wouldn't encounter in mainstream sources.

4.  **Craft, Design & Creative Coding:**
    - **What it is:** *Concrete, usable artifacts and first-hand build logs* in frontend/UI, design systems, generative/visual/creative coding, typography, and game/art tooling — a repo, a skill, a font, a library, a release, or a hands-on case study with real numbers. The test is "can a practitioner use or learn from **this specific thing**," not merely "is it about design."
    - **Why it's in the Annex:** This is high-craft, high-uniqueness work the main journal's themes often don't house, and it is exactly the "worth a look" catalog item the annex exists for.
    - **Guards (so this pillar doesn't over-admit):** (i) a domain-*commentary* / opinion essay ("craftsmanship matters in the AI era") is **not** auto-admitted by this pillar — it must still earn its place under Pillar 1/2 (insight/critique); (ii) the **Zero-Hype Policy** still excludes vendor *marketing* launches (model/product announcements such as 164/094/092). In scope (2026-12-12): Crush 040, pixelcore 221, Valibot 128, the Qwen-SVG repo 007, the CSS-migration build log 152, the freee case study 064.

## Note on the AI `annexPotential` score

The `annexPotential` score must be **consulted, but it is not a hard gate in either direction.** In cycle 2026-12-12 the candidate pool ignored it both ways:
- It **dropped** 030 (`annexPotential` 95), 034 (70) and 115 (65) — articles this score flags as *strong* annex candidates — into omitted.
- Most of the other additions scored *low* (8–20; the model rated them main-journal material, `mainJournal` 85–92). Their shared signal was high `uniqueness` (median 5, though five of the 13 scored 4) plus belonging to a domain no main theme covered.

So: (a) always sweep the **high-`annexPotential` tail** of the omitted pool back in; (b) a **low** `annexPotential` does not preclude inclusion when coverage/craft applies (Principles 2, 6, Pillar 4). See `criteria/scoring_framework.md` for the score definitions.

## Note on the 2026-12-12 cohort (the 13 are not one rule)

The 13 articles added that cycle split into two groups, admitted by different principles — do not force them into one:
- **Nine** (007/221/034/030/152/064/048/128/040) are the **coverage-gap craft rescue** above (Principle 6 + Pillar 4): concrete, usable artifacts/build-logs in a domain the themes left uncovered.
- **Four** were admitted under existing principles: 071 and 088 as main-theme **complements** (Principle 2 — a concept-beyond, a history), and 078 and 115 as **reflective/niche** pieces (Pillar 3 / the satirical-framing rule). These are one-offs, not evidence for a broad rule.

---

_Revision history: **v5 (2026-12-28)** — softened strict thematic independence to complementarity (Principle 2), added coverage-gap rescue (Principle 6) and the Craft/Design/Creative-Coding pillar (Pillar 4), and the `annexPotential` caveat, on human feedback from cycle 2026-12-12 (13 articles promoted omitted→annex). Prior: v4 "Edgy & Insightful"._