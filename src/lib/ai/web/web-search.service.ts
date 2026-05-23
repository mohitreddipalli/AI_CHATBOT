interface SearchResult {
  title: string

  snippet: string

  url: string
}

export class WebSearchService {
  static async search(
    query: string
  ): Promise<SearchResult[]> {
    try {
      const response =
        await fetch(
          `https://serpapi.com/search.json?q=${encodeURIComponent(
            query
          )}&api_key=${process.env.SERP_API_KEY}`
        )

      const data =
        await response.json()

      const results =
        data?.organic_results || []

      return results
        .slice(0, 5)
        .map((item: any) => ({
          title:
            item.title,

          snippet:
            item.snippet,

          url:
            item.link,
        }))
    } catch (error) {
      console.error(
        'Web Search Error',
        error
      )

      return []
    }
  }
}