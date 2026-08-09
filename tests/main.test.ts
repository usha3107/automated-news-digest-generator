import * as fs from 'fs';
import * as path from 'path';
import { generateDigest } from '../src/index';
import { fetchNewsForCategory } from '../src/apiClient';
import { ConfigService } from '../src/ConfigService';

jest.mock('../src/apiClient');

const mockFetchNewsForCategory = fetchNewsForCategory as jest.MockedFunction<typeof fetchNewsForCategory>;

describe('Main Application Flow (With API Client Mocking)', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    ConfigService.resetInstance();

    mockFetchNewsForCategory.mockImplementation(async (category: string) => {
      return [
        {
          title: `Mocked Headline for ${category}`,
          url: `https://mock.news/${category.toLowerCase()}/article-1`,
          source: 'Mock News Network',
          category: category.toLowerCase()
        },
        {
          title: `Duplicate Headline for ${category}`,
          url: `http://www.mock.news/${category.toLowerCase()}/article-1/`,
          source: 'Mock News Network',
          category: category.toLowerCase()
        }
      ];
    });
  });

  test('generateDigest should fetch mocked data, deduplicate, and output valid HTML file', async () => {
    const htmlOutput = await generateDigest();

    expect(mockFetchNewsForCategory).toHaveBeenCalledTimes(5);
    expect(htmlOutput).toContain('<h1>Automated Daily News Digest</h1>');

    const categories = ConfigService.getInstance().getCategories();
    expect(categories.length).toBe(5);

    for (const cat of categories) {
      const h2Regex = new RegExp(`<h2>\\s*${cat}\\s*</h2>`, 'i');
      expect(htmlOutput).toMatch(h2Regex);
    }

    const outputFile = ConfigService.getInstance().getOutputFile();
    const absolutePath = path.resolve(process.cwd(), outputFile);
    expect(fs.existsSync(absolutePath)).toBe(true);

    const fileContent = fs.readFileSync(absolutePath, 'utf-8');
    expect(fileContent).toBe(htmlOutput);
  });
});
