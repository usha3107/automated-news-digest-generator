import { Article } from './types';

export function normalizeUrl(url: string): string {
  if (!url) return '';
  let normalized = url.trim().toLowerCase();
  normalized = normalized.replace(/^https?:\/\//, '');
  normalized = normalized.replace(/^www\./, '');
  while (normalized.endsWith('/')) {
    normalized = normalized.slice(0, -1);
  }
  return normalized;
}

export function deduplicateArticles(articles: Article[]): Article[] {
  const seenUrls = new Set<string>();
  const uniqueArticles: Article[] = [];

  for (const article of articles) {
    const normalized = normalizeUrl(article.url);
    if (!seenUrls.has(normalized)) {
      seenUrls.add(normalized);
      uniqueArticles.push(article);
    }
  }

  return uniqueArticles;
}
