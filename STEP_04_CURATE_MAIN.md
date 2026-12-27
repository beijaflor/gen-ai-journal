# Step 4: Curate Main Journal

This step selects the most important and valuable articles for the main journal using a **theme-driven approach** based on the approved editorial plan from STEP_03b.

## Objective

Select **~30–40 articles across 6–9 themes** that fit the approved themes,
providing essential insights, significant developments, and high-value content
for the primary audience. (Observed range; the golden 2026-08-22 cycle ran 40
articles across 9 themes. The older "18–25" target is superseded.)

> Crossing a partition boundary mid-cycle (promote an annex/omitted article to a
> new main theme, or demote a main article to the annex) is **not** ordinary
> curation — follow [STEP_04b_THEME_REVISION.md](STEP_04b_THEME_REVISION.md),
> which re-gates the change and re-asserts the partition invariant.

## Input Files

- **Editorial Plan:** `workdesk/editorial_plan_YYYY_MM_DD.md` (APPROVED from STEP_03b)
- **Source List:** `workdesk/sources.md` (all URLs with checkboxes)
- **Summaries:** `workdesk/unified_summaries.md` (for review)
- **Criteria:** `criteria/curation_criteria.md`

## Curation Process

**IMPORTANT:** This step is now **THEME-DRIVEN**. Follow the approved editorial plan from STEP_03b.

**CRITICAL:** Read entire sources and pick from them and **NEVER** make up false URLs.

### 0. Prepare

- [ ] Read and adopt the editorial persona from `EDITOR_PERSONALITY.md`
  - Adopt the role of a **technical web application engineer** with startup mindset
  - Focus on "why it matters" beyond just "what happened"
  - Apply editorial judgment that is **visionary but grounded**

- [ ] Review approved editorial plan: `workdesk/editorial_plan_YYYY_MM_DD.md`
  - Note identified themes and article mappings
  - Understand the week's narrative arc
  - Review planned article distribution (~30–40 articles across 6–9 themes)

### Optional: Export Admin Flags

If you used the Supabase admin system in STEP_03, export flagged summaries to assist with curation:

```bash
# Export admin-flagged summaries to markdown files
uv run scripts/export_curation_flags.py
```

This creates:
- **`workdesk/curated_annex_journal_sources.md`**: Summaries flagged for annex (with ⭐/👍/👎 markers). Annex-flagged articles remain fully eligible for main themes — select main on merits first; the flag only marks them as annex candidates if they are not chosen for main.
- **`workdesk/omitted_sources.md`**: Summaries flagged for omission

**Note:** These are suggestions based on initial admin review, not final decisions. Apply editorial judgment and curation criteria when making final selections.

See [SUPABASE_WORKFLOW_INTEGRATION.md](SUPABASE_WORKFLOW_INTEGRATION.md) for details.

---

### 1. Theme-Based Article Selection

**For each theme in the editorial plan:**

- [ ] Review articles mapped to this theme in the editorial plan
- [ ] Verify each article meets main journal criteria:
  - **Thematic Fit:** Does it align with this specific theme?
  - **Signal Strength:** Is it a primary source or deep analysis?
  - **Uniqueness:** Does it provide unique insights not found elsewhere?
  - **Technical Depth:** Does it discuss trade-offs and architectural perspectives?
  - **Lasting Value:** Will it remain relevant beyond this week?

- [ ] Select final articles for this theme (may differ from plan based on deeper review)
- [ ] Document any deviations from editorial plan with rationale

### 2. Finalize Article Selection

- [ ] Verify total selection: ~30–40 articles across 6–9 themes
- [ ] Ensure thematic coherence across all selected articles
- [ ] Check for unintentional duplicates or redundancy within and across themes
- [ ] Confirm each theme has adequate coverage (typically 3-5 articles per theme)
  - **Exception:** A theme MAY contain just 1 article if that article is truly exceptional — see Section 4 below.

### 3. Avoid Common Pitfalls

Do NOT include:

- Surface-level tutorials or "getting started" guides
- Pure marketing content or hype pieces
- Duplicate coverage of the same topic
- Personal diary-style blog posts without broader insights
- Articles that don't fit the approved themes (save for annex consideration)

### 4. Single-Article Theme Exception

Themes typically contain 3-5 articles, but **a theme MAY contain just 1 article** when all of the following criteria are met:

1. **Exceptional depth or importance**: The article is a primary, definitive source — e.g., a landmark research paper, a comprehensive long-form analysis, or an announcement with no peer coverage of comparable quality.
2. **No dilution from weaker articles**: Candidate supporting articles for this theme are genuinely weaker and would dilute the narrative. Do NOT pad a single-article theme to meet a count target.
3. **Thematically distinct**: The article cannot be naturally absorbed as a supporting piece into another theme. A standalone theme is only justified when its angle is distinct enough to stand alone.
4. **Documented justification**: Note WHY this is a single-article theme in the editorial plan or as a curation deviation note.

**Assembly note (STEP_08):** Use the editor's voice more heavily to provide surrounding analysis and context that multiple articles would normally provide. The article is evidence; the editor voice is the structure.

**This is NOT the default.** Use sparingly — 0-1 instances per journal at most.

## Output Files

Create or update:

- [ ] `workdesk/curated_journal_sources.md` (theme-organized format)

**NEW FORMAT:** Organize by themes from the editorial plan:

```markdown
# Curated Main Journal Sources - YYYY-MM-DD

## Theme 1: [Japanese Theme Title from Editorial Plan]

- [ ] 007. https://example.com/article-1
- [ ] 012. https://example.com/article-2
- [ ] 023. https://example.com/article-3

## Theme 2: [Japanese Theme Title from Editorial Plan]

- [ ] 001. https://example.com/article-4
- [ ] 015. https://example.com/article-5

## Theme 3: [Japanese Theme Title from Editorial Plan]

- [ ] 003. https://example.com/article-6
- [ ] 009. https://example.com/article-7
- [ ] 018. https://example.com/article-8
- [ ] 025. https://example.com/article-9

[Continue for all themes...]
```

**Benefits:**
- Clear thematic organization for STEP_06 and STEP_08
- Easy to verify theme coverage
- Preserves article IDs for tracking
- Human-readable structure
- Directly maps to approved editorial plan

### 4. Flag Annex Candidates from Excluded Articles

While reviewing and excluding articles from the main journal, also flag articles that are **annex-worthy** despite being excluded. These are articles that:

- Have an **extremely different point of view** from the main themes — too divergent to fit, but valuable as a contrarian or niche perspective
- Are **too odd or unconventional** for the main journal's tone, but offer genuine insight
- Cover a **completely different topic** from any main theme — not overflow from existing themes
- Belong to a **strong content domain that no approved main theme covers** — e.g. a week whose themes are all backend/safety/infra leaves frontend/design/creative-coding work with no home. These high-signal, high-uniqueness pieces are *prime* annex candidates, not omit fodder (see `criteria/annex_curation_criteria.md` Principle 6). **Do a deliberate sweep:** list the domains the approved themes cover, then flag the best work sitting outside them.
- **Complement** a main theme with a distinct treatment it lacks — a concrete tool/implementation, a hands-on case study with real data, a history/genealogy, a concept that extends the theme, or a reflective/satirical angle. (This includes substantive OSS tool/skill/library releases; it does *not* include vendor marketing launches.)

**Important:** Do **not** flag *pure overflow* — the same angle on the same subject as a main theme, left over only because the theme was full (that should be in main or excluded). But an article that merely *touches* a main theme's subject is still annex-worthy when it adds a treatment the theme lacks (Principle 2, Thematic Complementarity). The line to hold is overflow-vs-complement, not topic-overlap-vs-independence.

Create `workdesk/curated_annex_journal_sources.md` with flagged candidates:

```markdown
# Curated Annex Journal Sources - YYYY-MM-DD

## Curation Status
- [ ] AI candidate pool generated
- [ ] Human review completed
- [ ] APPROVED - Ready for STEP_06

---

- [ ] 050. https://...
  <!-- Why this is annex-worthy despite being excluded from main -->
```

### 5. Generate Non-Main Sources List

After main journal curation is complete, generate the list of remaining sources:

```bash
uv run scripts/list_urls.py workdesk/curated_journal_sources.md | uv run scripts/remove_urls.py workdesk/sources.md workdesk/non_main_sources.md
```

This command:
1. Extracts URLs from the curated main journal sources
2. Removes those URLs from the complete source list
3. Creates `workdesk/non_main_sources.md` with remaining URLs (reference only — annex candidates are already flagged in step 4)

## Verification

- [ ] Confirm ~30–40 articles selected across 6–9 themes
- [ ] All articles align with approved themes from STEP_03b
- [ ] Theme organization in curated_journal_sources.md matches editorial plan
- [ ] No duplicate topics within same theme or across themes
- [ ] Each theme has adequate coverage (typically 3-5 articles; single-article themes require documented justification — see Section 4 above)
- [ ] Annex candidates flagged in `workdesk/curated_annex_journal_sources.md`
- [ ] Flagged annex candidates are thematically independent from main themes
- [ ] Verify `workdesk/non_main_sources.md` contains remaining sources
- [ ] Document any deviations from editorial plan (see below)

## Deviations from Editorial Plan

If actual curation differs from STEP_03b plan, document here or in editorial plan file:

**Articles added that weren't planned:**
- [Article ID and URL] - Rationale: [Why this article was added despite not being in the plan]

**Articles removed that were planned:**
- [Article ID and URL] - Rationale: [Why this planned article was not selected]

**Theme adjustments:**
- [Describe any theme reorganization or title changes]

These notes will help refine the planning process in future weeks and maintain transparency in editorial decisions.

## Next Step

[STEP_05_CURATE_ANNEX.md](STEP_05_CURATE_ANNEX.md) - Review non-main sources for annex journal
