import axios from 'axios';
import { Article } from './types';
import { ConfigService } from './ConfigService';

const fallbackArticles: Record<string, Article[]> = {
  technology: [
    {
      title: 'Breakthroughs in Quantum Computing Architecture Announced',
      url: 'https://example.com/tech/quantum-breakthrough',
      source: 'Tech Daily',
      category: 'technology'
    },
    {
      title: 'AI Revolutionizing Modern Software Development Workflows',
      url: 'https://example.com/tech/ai-software-dev',
      source: 'Cyber Wire',
      category: 'technology'
    }
  ],
  business: [
    {
      title: 'Global Markets Rally Following Central Bank Rate Decision',
      url: 'https://example.com/business/market-rally',
      source: 'Financial Times',
      category: 'business'
    },
    {
      title: 'Tech Startups See Resurgence in Venture Funding',
      url: 'https://example.com/business/startup-funding',
      source: 'Wall Street Post',
      category: 'business'
    }
  ],
  science: [
    {
      title: 'James Webb Telescope Discovers New Exoplanet Atmosphere',
      url: 'https://example.com/science/exoplanet-discovery',
      source: 'Science Journal',
      category: 'science'
    },
    {
      title: 'Researchers Develop Highly Efficient Solar Cell Material',
      url: 'https://example.com/science/solar-cell-breakthrough',
      source: 'Nature Digest',
      category: 'science'
    }
  ],
  health: [
    {
      title: 'New Clinical Trial Shows Promising Results for Alzheimer Treatment',
      url: 'https://example.com/health/alzheimers-treatment',
      source: 'Health Line',
      category: 'health'
    },
    {
      title: 'Study Highlights the Impact of Sleep on Long-Term Cognitive Health',
      url: 'https://example.com/health/sleep-study',
      source: 'Medical News',
      category: 'health'
    }
  ],
  sports: [
    {
      title: 'Underdog Team Secures Historic Championship Victory',
      url: 'https://example.com/sports/championship-victory',
      source: 'Sports Network',
      category: 'sports'
    },
    {
      title: 'Global Athletic Games Set Record for Audience Viewing',
      url: 'https://example.com/sports/athletic-games-record',
      source: 'World Sports',
      category: 'sports'
    }
  ]
};

export async function fetchNewsForCategory(category: string, apiKeyOverride?: string): Promise<Article[]> {
  const config = ConfigService.getInstance();
  const apiKey = apiKeyOverride || config.getApiKey();

  if (!apiKey || apiKey === 'YOUR_API_KEY_HERE' || apiKey.includes('YOUR_API_KEY')) {
    return fallbackArticles[category.toLowerCase()] || [
      {
        title: `Latest Update in ${category}`,
        url: `https://example.com/news/${category.toLowerCase()}-1`,
        source: 'News Digest Network',
        category: category.toLowerCase()
      }
    ];
  }

  try {
    const response = await axios.get(`https://gnews.io/api/v4/top-headlines`, {
      params: {
        topic: category.toLowerCase(),
        token: apiKey,
        lang: 'en',
        max: 10
      },
      timeout: 5000
    });

    if (response.data && Array.isArray(response.data.articles)) {
      return response.data.articles.map((item: any) => ({
        title: item.title || 'Untitled Article',
        url: item.url || 'https://example.com',
        source: item.source?.name || 'External API',
        category: category.toLowerCase()
      }));
    }
  } catch (error) {
    console.warn(`[API Warning] Request failed for category '${category}'. Using fallback data.`);
  }

  return fallbackArticles[category.toLowerCase()] || [
    {
      title: `Latest Update in ${category}`,
      url: `https://example.com/news/${category.toLowerCase()}-1`,
      source: 'News Digest Network',
      category: category.toLowerCase()
    }
  ];
}
