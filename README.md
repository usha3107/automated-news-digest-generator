# Automated News Digest Generator

An automated Node.js command-line application built with TypeScript that fetches top news headlines across 5 distinct categories, deduplicates articles using URL normalization, and constructs a clean daily digest HTML document using classic software design patterns (**Singleton** and **Builder**).

---

## Setup

1. Ensure you have **Node.js** (v16 or higher) installed on your system.
2. Install the project dependencies by running:

```bash
npm install
```

---

## Configuration

1. Copy the template configuration file `config.json.example` to create `config.json` in the root directory:

```bash
cp config.json.example config.json
```

2. Open `config.json` and configure your API key, target news categories, and output destination:

```json
{
  "apiKey": "YOUR_API_KEY_HERE",
  "categories": [
    "technology",
    "business",
    "science",
    "health",
    "sports"
  ],
  "outputFile": "output/digest.html"
}
```

*Note:* You can obtain a free API key from news providers like [GNews](https://gnews.io) or [NewsAPI](https://newsapi.org). If a placeholder key is used, the generator will gracefully fall back to sample articles so you can run the app immediately.

---

## Running the Application

To execute the news digest generation process, run:

```bash
npm start
```

Upon execution, the application will:
1. Load configuration settings via the `ConfigService` Singleton.
2. Fetch news articles for each specified category.
3. Deduplicate duplicate articles across categories using URL normalization.
4. Construct the HTML output via `HTMLBuilder`.
5. Write the generated digest file to `output/digest.html`.

---

## Running Tests

To run the unit test suite (including Singleton, Builder, Deduplication, and API mocking tests), run:

```bash
npm test
```

All external API calls are mocked using Jest mocks (`jest.mock`), ensuring tests run fast, reliably, and offline without making real network requests.
