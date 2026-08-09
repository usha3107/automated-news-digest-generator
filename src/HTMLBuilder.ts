import { Article } from './types';

export class HTMLBuilder {
  private parts: string[] = [];
  private headerAdded = false;
  private footerAdded = false;

  constructor() {
    this.parts.push('<!DOCTYPE html>');
    this.parts.push('<html lang="en">');
    this.parts.push('<head>');
    this.parts.push('  <meta charset="UTF-8">');
    this.parts.push('  <meta name="viewport" content="width=device-width, initial-scale=1.0">');
    this.parts.push('  <title>Daily News Digest</title>');
    this.parts.push('  <style>');
    this.parts.push('    body { font-family: Arial, sans-serif; line-height: 1.6; margin: 20px; background-color: #f4f4f9; color: #333; }');
    this.parts.push('    h1 { color: #1a2a3a; text-align: center; border-bottom: 2px solid #0056b3; padding-bottom: 10px; }');
    this.parts.push('    h2 { color: #0056b3; text-transform: capitalize; margin-top: 30px; border-bottom: 1px solid #ccc; padding-bottom: 5px; }');
    this.parts.push('    ul { list-style-type: square; padding-left: 20px; }');
    this.parts.push('    li { margin-bottom: 10px; }');
    this.parts.push('    a { color: #0056b3; text-decoration: none; font-weight: bold; }');
    this.parts.push('    a:hover { text-decoration: underline; }');
    this.parts.push('    .source { font-size: 0.9em; color: #666; font-style: italic; }');
    this.parts.push('    footer { margin-top: 40px; text-align: center; font-size: 0.8em; color: #777; border-top: 1px solid #ddd; padding-top: 10px; }');
    this.parts.push('  </style>');
    this.parts.push('</head>');
    this.parts.push('<body>');
  }

  public addHeader(title: string): this {
    if (!this.headerAdded) {
      this.parts.push(`  <h1>${title}</h1>`);
      this.headerAdded = true;
    }
    return this;
  }

  public addSection(category: string, articles: Article[]): this {
    const categoryTitle = category.charAt(0).toUpperCase() + category.slice(1);
    this.parts.push(`  <section class="category-section">`);
    this.parts.push(`    <h2>${categoryTitle}</h2>`);
    this.parts.push(`    <ul>`);
    
    if (articles.length === 0) {
      this.parts.push(`      <li><span>No articles available for this category.</span></li>`);
    } else {
      for (const article of articles) {
        const sourceSpan = article.source ? ` <span class="source">(${article.source})</span>` : '';
        this.parts.push(`      <li><a href="${article.url}">${article.title}</a>${sourceSpan}</li>`);
      }
    }
    
    this.parts.push(`    </ul>`);
    this.parts.push(`  </section>`);
    return this;
  }

  public addArticleSection(category: string, articles: Article[]): this {
    return this.addSection(category, articles);
  }

  public addFooter(footerText?: string): this {
    if (!this.footerAdded) {
      const text = footerText || `Generated on ${new Date().toLocaleDateString()}`;
      this.parts.push(`  <footer>${text}</footer>`);
      this.footerAdded = true;
    }
    return this;
  }

  public build(): string {
    const content = [...this.parts];
    content.push('</body>');
    content.push('</html>');
    return content.join('\n');
  }
}
