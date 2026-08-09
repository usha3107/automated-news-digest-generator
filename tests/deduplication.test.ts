import { deduplicateArticles, normalizeUrl } from '../src/deduplication';
import { Article } from '../src/types';

describe('Article Deduplication Logic', () => {
  test('normalizeUrl should canonicalize URLs correctly', () => {
    expect(normalizeUrl('HTTP://WWW.EXAMPLE.COM/article/1/')).toBe('example.com/article/1');
    expect(normalizeUrl('https://example.com/article/1')).toBe('example.com/article/1');
    expect(normalizeUrl('http://a.com')).toBe('a.com');
    expect(normalizeUrl('https://www.a.com/')).toBe('a.com');
  });

  test('deduplicateArticles should remove articles with duplicate normalized URLs', () => {
    const sampleArticles: Article[] = [
      {
        title: 'Article 1 - Version A',
        url: 'http://a.com',
        source: 'Source A'
      },
      {
        title: 'Article 1 - Version B (Duplicate)',
        url: 'https://www.a.com/',
        source: 'Source B'
      },
      {
        title: 'Article 2 - Unique',
        url: 'https://example.com/article/2',
        source: 'Source C'
      },
      {
        title: 'Article 2 - Duplicate with trailing slash',
        url: 'http://www.example.com/article/2/',
        source: 'Source D'
      }
    ];

    const result = deduplicateArticles(sampleArticles);

    expect(result.length).toBe(2);
    expect(result[0].title).toBe('Article 1 - Version A');
    expect(result[1].title).toBe('Article 2 - Unique');
  });
});
