import { HTMLBuilder } from '../src/HTMLBuilder';
import { Article } from '../src/types';

describe('HTMLBuilder (Builder Pattern)', () => {
  test('should incrementally build an HTML document with header and sections', () => {
    const sampleArticles: Article[] = [
      {
        title: 'Tech News Item 1',
        url: 'https://example.com/tech1',
        source: 'TechSource',
        category: 'technology'
      }
    ];

    const builder = new HTMLBuilder();
    builder.addHeader('Test News Digest');
    builder.addSection('Technology', sampleArticles);
    builder.addFooter('Footer Info');

    const htmlOutput = builder.build();

    expect(htmlOutput).toContain('<h1>Test News Digest</h1>');
    expect(htmlOutput).toContain('<h2>Technology</h2>');
    expect(htmlOutput).toContain('<ul>');
    expect(htmlOutput).toContain('<li>');
    expect(htmlOutput).toContain('<a href="https://example.com/tech1">Tech News Item 1</a>');
    expect(htmlOutput).toContain('<footer>Footer Info</footer>');
  });

  test('should support method chaining for builder construction', () => {
    const articles: Article[] = [
      {
        title: 'Business News',
        url: 'https://example.com/biz',
        source: 'BizSource'
      }
    ];

    const htmlOutput = new HTMLBuilder()
      .addHeader('Chained Digest')
      .addSection('Business', articles)
      .addFooter()
      .build();

    expect(htmlOutput).toContain('<h1>Chained Digest</h1>');
    expect(htmlOutput).toContain('<h2>Business</h2>');
    expect(htmlOutput).toContain('<a href="https://example.com/biz">Business News</a>');
  });
});
