interface SearchDocument {
  id: string

  content: string

  score: number

  metadata?: Record<
    string,
    any
  >
}

export class HybridSearchService {
  private static documents: SearchDocument[] =
    [
      {
        id: '1',

        content:
          'SkillNova AI orchestration platform provides enterprise multi-LLM infrastructure.',

        score: 0.94,
      },

      {
        id: '2',

        content:
          'Advanced analytics engine generates enterprise productivity intelligence.',

        score: 0.91,
      },

      {
        id: '3',

        content:
          'RAG semantic search improves contextual AI response quality.',

        score: 0.89,
      },
    ]

  static async search(
    query: string
  ) {
    const keywords =
      query
        .toLowerCase()
        .split(' ')

    const ranked =
      this.documents
        .map((doc) => {
          const relevance =
            keywords.filter(
              (keyword) =>
                doc.content
                  .toLowerCase()
                  .includes(
                    keyword
                  )
            ).length

          return {
            ...doc,

            score:
              doc.score +
              relevance *
                0.05,
          }
        })
        .sort(
          (a, b) =>
            b.score -
            a.score
        )

    return ranked.slice(0, 5)
  }
}