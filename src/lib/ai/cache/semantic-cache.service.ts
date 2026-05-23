interface CacheEntry {
  query: string

  response: string

  embedding: number[]

  createdAt: number

  hits: number
}

export class SemanticCacheService {
  private static cache =
    new Map<
      string,
      CacheEntry
    >()

  private static ttl =
    1000 *
    60 *
    60

  static async get(
    query: string
  ) {
    const normalized =
      query
        .toLowerCase()
        .trim()

    const item =
      this.cache.get(
        normalized
      )

    if (!item) {
      return null
    }

    const expired =
      Date.now() -
        item.createdAt >
      this.ttl

    if (expired) {
      this.cache.delete(
        normalized
      )

      return null
    }

    item.hits += 1

    return item.response
  }

  static async set(
    query: string,

    response: string
  ) {
    const normalized =
      query
        .toLowerCase()
        .trim()

    this.cache.set(
      normalized,
      {
        query:
          normalized,

        response,

        embedding: [],

        createdAt:
          Date.now(),

        hits: 0,
      }
    )
  }

  static stats() {
    return {
      size:
        this.cache.size,

      entries:
        Array.from(
          this.cache.values()
        ).map((item) => ({
          query:
            item.query,

          hits:
            item.hits,
        })),
    }
  }

  static clear() {
    this.cache.clear()
  }
}