import { createClient } from '@supabase/supabase-js'

const supabase =
  createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  )

export class ConversationMemoryService {
  static async saveMessage(
    sessionId: string,

    role: string,

    content: string
  ) {
    await supabase
      .from(
        'ai_conversations'
      )
      .insert({
        session_id:
          sessionId,

        role,

        content,
      })
  }

  static async getMessages(
    sessionId: string
  ) {
    const { data } =
      await supabase
        .from(
          'ai_conversations'
        )
        .select('*')
        .eq(
          'session_id',
          sessionId
        )
        .order(
          'created_at',
          {
            ascending: true,
          }
        )
        .limit(50)

    return data || []
  }
}