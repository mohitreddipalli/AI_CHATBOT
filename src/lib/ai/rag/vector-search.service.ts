import { createClient } from '@supabase/supabase-js'

import { EmbeddingService } from './embedding.service'

const supabase =
  createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  )

export class VectorSearchService {
  static async search(
    query: string
  ) {
    const embedding =
      await EmbeddingService.embed(
        query
      )

    const { data } =
      await supabase.rpc(
        'match_documents',
        {
          query_embedding:
            embedding,

          match_threshold:
            0.75,

          match_count: 5,
        }
      )

    return data || []
  }
}