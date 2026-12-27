import { describe, expect, it } from 'vitest';
import { type LinkableSummary, linkAnnexTitles } from './annex-links';

const json = (id: string, sourceUrl: string): LinkableSummary => ({
  id,
  sourceUrl,
  content: '',
  metadata: { format: 'json' },
});
const href = (id: string) => `/base/${id}/`;

describe('linkAnnexTitles', () => {
  it('links an article title to its summary and keeps the rest of the entry', () => {
    const entry = '### Title\n**URL**: https://example.com/a\n\nBody\n';
    expect(linkAnnexTitles(entry, [json('007', 'https://example.com/a')], [], href)).toBe(
      '### <a href="/base/007/">Title</a>\n**URL**: https://example.com/a\n\nBody\n'
    );
  });

  it('prefers the source list over the URL stored in a summary', () => {
    const summaries = [json('001', 'https://example.com/a'), json('002', 'https://wrong.example')];
    const sources = [{ id: '002', url: 'https://example.com/a' }];
    expect(linkAnnexTitles('### T\nhttps://example.com/a', summaries, sources, href)).toContain(
      '/base/002/'
    );
  });

  it('reads the URL from the text of legacy markdown summaries', () => {
    const legacy = { id: '003', sourceUrl: 'https://www', content: '# T\n\nhttps://example.com/a\n' };
    expect(linkAnnexTitles('### T\nhttps://www.example.com/a/', [legacy], [], href)).toContain(
      '/base/003/'
    );
  });

  it('leaves headings alone when no summary or several summaries match', () => {
    const summaries = [json('001', 'https://example.com/a'), json('002', 'https://example.com/b')];
    for (const section of [
      '### Theme\n\nIntro\n',
      '### T\nhttps://example.com/unknown\n',
      '### Theme\nhttps://example.com/a\nhttps://example.com/b\n',
    ]) {
      expect(linkAnnexTitles(section, summaries, [], href)).toBe(section);
    }
  });
});
