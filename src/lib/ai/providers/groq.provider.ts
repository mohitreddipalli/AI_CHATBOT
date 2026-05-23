import {
  AIResponse,
  GenerateOptions,
} from '../types'

export class GroqProvider {
  static async generate(
    options: GenerateOptions
  ): Promise<AIResponse> {
    try {
      const response =
        await fetch(
          'https://api.groq.com/openai/v1/chat/completions',
          {
            method: 'POST',

            headers: {
              'Content-Type':
                'application/json',

              Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
            },

            body: JSON.stringify({
              model:
                'llama-3.3-70b-versatile',

              messages: [
                {
                  role:
                    'system',

                  content: `
You are SkillNova AI.

You are a highly intelligent enterprise AI assistant similar to ChatGPT.

You provide:
- natural human-like responses
- deep reasoning
- conversational replies
- contextual understanding
- accurate structured responses
- concise answers for simple queries
- detailed answers for complex queries

Never return empty responses.
                  `,
                },

                {
                  role:
                    'user',

                  content:
                    options.prompt,
                },
              ],

              temperature: 0.7,

              max_tokens: 1400,
            }),
          }
        )

      if (!response.ok) {
        throw new Error(
          `Groq API failed: ${response.status}`
        )
      }

      const data =
        await response.json()

      const content =
        data?.choices?.[0]
          ?.message?.content
          ?.trim()

      if (!content) {
        throw new Error(
          'Empty AI response'
        )
      }

      return {
        success: true,

        content,

        model:
          data?.model ||
          'llama-3.3-70b-versatile',

        provider: 'groq',

        confidence:
          '97%',

        latency: 0,

        tokens:
          data?.usage
            ?.total_tokens ||
          0,
      }
    } catch (error: any) {
      console.error(
        'Groq Provider Error:',
        error
      )

      return {
        success: false,

        content: '',

        model:
          'groq-error',

        provider: 'groq',

        confidence:
          '0%',

        latency: 0,

        tokens: 0,
      }
    }
  }
}