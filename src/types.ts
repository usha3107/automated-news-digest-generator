export interface Article {
  title: string;
  url: string;
  source: string;
  category?: string;
}

export interface AppConfig {
  apiKey: string;
  categories: string[];
  outputFile: string;
}
