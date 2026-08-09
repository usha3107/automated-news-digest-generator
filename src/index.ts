import * as fs from 'fs';
import * as path from 'path';
import { ConfigService } from './ConfigService';
import { fetchNewsForCategory } from './apiClient';
import { deduplicateArticles } from './deduplication';
import { HTMLBuilder } from './HTMLBuilder';
import { Article } from './types';

export async function generateDigest(): Promise<string> {
  console.log('--- Automated News Digest Generator ---');

  const configService = ConfigService.getInstance();
  const categories = configService.getCategories();
  const outputFile = configService.getOutputFile();

  console.log(`[Config] Loaded configuration. Categories: ${categories.join(', ')}`);
  console.log(`[Config] Target Output File: ${outputFile}`);

  const allArticles: Article[] = [];
  for (const category of categories) {
    console.log(`[Fetch] Fetching articles for category: ${category}...`);
    const articles = await fetchNewsForCategory(category);
    allArticles.push(...articles);
  }
  console.log(`[Fetch] Total articles retrieved: ${allArticles.length}`);

  const uniqueArticles = deduplicateArticles(allArticles);
  console.log(`[Deduplication] Articles remaining after deduplication: ${uniqueArticles.length}`);

  const articlesByCategory = new Map<string, Article[]>();
  for (const category of categories) {
    articlesByCategory.set(category.toLowerCase(), []);
  }
  for (const article of uniqueArticles) {
    const catKey = (article.category || '').toLowerCase();
    if (articlesByCategory.has(catKey)) {
      articlesByCategory.get(catKey)!.push(article);
    } else {
      const fallbackCat = categories[0].toLowerCase();
      articlesByCategory.get(fallbackCat)?.push(article);
    }
  }

  console.log('[Builder] Constructing HTML Digest using HTMLBuilder...');
  const builder = new HTMLBuilder();
  builder.addHeader('Automated Daily News Digest');

  for (const category of categories) {
    const catArticles = articlesByCategory.get(category.toLowerCase()) || [];
    builder.addSection(category, catArticles);
  }

  builder.addFooter(`Generated on ${new Date().toUTCString()} | Automated News Digest`);
  const htmlContent = builder.build();

  const absoluteOutputPath = path.isAbsolute(outputFile)
    ? outputFile
    : path.resolve(process.cwd(), outputFile);

  const outputDir = path.dirname(absoluteOutputPath);
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
    console.log(`[File System] Created output directory: ${outputDir}`);
  }

  fs.writeFileSync(absoluteOutputPath, htmlContent, 'utf-8');
  console.log(`[Output] Successfully generated news digest at: ${absoluteOutputPath}`);
  console.log('--- Process Complete ---');

  return htmlContent;
}

if (require.main === module) {
  generateDigest().catch((err) => {
    console.error('Fatal error during news digest generation:', err);
    process.exit(1);
  });
}
