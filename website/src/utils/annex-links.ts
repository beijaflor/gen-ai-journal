/** The parts of a summary needed to match it to an annex entry. */
export interface LinkableSummary {
  id: string;
  sourceUrl: string;
  content: string;
  metadata?: { format: 'json' | 'markdown' };
}

/** An entry of the journal's source list. */
export interface SourceReference {
  id: string;
  url: string;
}

const URL_PATTERN = /https?:\/\/[^\s<>"'\])*]+(?:\([^\s<>"'\])*]*\)[^\s<>"'\])*]*)*/g;

function extractUrls(text: string): string[] {
  return text.match(URL_PATTERN) ?? [];
}

/** Ignores differences that do not change which article a URL refers to. */
function urlKey(url: string): string {
  return url
    .replace(/#.*$/, '')
    .replace(/^https?:\/\/(www\.)?/i, '')
    .replace(/\/+(?=\?|$)/, '')
    .toLowerCase();
}

function buildSummaryIndex(
  summaries: LinkableSummary[],
  sources: SourceReference[]
): Map<string, string> {
  const index = new Map<string, string>();
  const add = (url: string | undefined, id: string) => {
    if (url && !index.has(urlKey(url))) index.set(urlKey(url), id);
  };

  // The source list is authoritative, so it is indexed first.
  const summaryIds = new Set(summaries.map((summary) => summary.id));
  for (const { id, url } of sources) {
    if (summaryIds.has(id)) add(url, id);
  }
  for (const summary of summaries) {
    // Legacy markdown summaries only have a sourceUrl guessed from the filename,
    // so use the first URL written in the summary itself.
    add(
      summary.metadata?.format === 'json' ? summary.sourceUrl : extractUrls(summary.content)[0],
      summary.id
    );
  }
  return index;
}

/**
 * Links each annex article title to its summary detail page.
 *
 * An article title is a heading whose own section (up to the next heading) cites
 * exactly one summarized source. Other headings (themes, sections citing several
 * articles, articles without a summary) are left unchanged.
 */
export function linkAnnexTitles(
  markdown: string,
  summaries: LinkableSummary[],
  sources: SourceReference[],
  summaryHref: (id: string) => string
): string {
  const index = buildSummaryIndex(summaries, sources);

  return markdown
    .split(/^(?=#{1,6} )/m)
    .map((section) => {
      const heading = section.match(/^(#{2,6}) (.+)/);
      if (!heading || heading[2].includes('](')) return section;

      const ids = new Set<string>();
      for (const url of extractUrls(section)) {
        const id = index.get(urlKey(url));
        if (id) ids.add(id);
      }
      if (ids.size !== 1) return section;

      const [id] = ids;
      const linked = `${heading[1]} <a href="${summaryHref(id)}">${heading[2]}</a>`;
      return linked + section.slice(heading[0].length);
    })
    .join('');
}
