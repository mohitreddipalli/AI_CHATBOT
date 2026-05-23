import { HybridSearchService } from './hybrid-search.service'

export class ContextBuilderService {
  static async buildContext(
    query: string
  ) {
    const documents =
      await HybridSearchService.search(
        query
      )

    const context =
      documents
        .map(
          (
            document
          ) =>
            document.content
        )
        .join('\n')

    return `
Relevant Enterprise Context:
${context}

Use the above enterprise intelligence context while generating the response.
`
  }
}