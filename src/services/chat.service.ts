import { supabase } from '@/lib/supabase/client'

export class ChatService {
  static async saveMessage(data: {
    user_id?: string

    role: string

    message: string

    model?: string
  }) {
    return await supabase
      .from('chats')
      .insert([
        {
          user_id:
            data.user_id ||
            'anonymous',

          role: data.role,

          message:
            data.message,

          model:
            data.model ||
            'groq',
        },
      ])
  }

  static async getMessages() {
    const { data } =
      await supabase
        .from('chats')
        .select('*')
        .order(
          'created_at',
          {
            ascending: true,
          }
        )

    return data || []
  }
}