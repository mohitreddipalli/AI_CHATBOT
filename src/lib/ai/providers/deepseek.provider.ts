import {
  AIResponse,
  GenerateOptions,
} from '../types'

export class DeepSeekProvider {
  static async generate(
    options: GenerateOptions
  ): Promise<AIResponse> {
    try {
      const response =
        await fetch(
          'https://api.deepseek.com/chat/completions',
          {
            method: 'POST',

            headers: {
              'Content-Type':
                'application/json',

              Authorization: `Bearer ${process.env.DEEPSEEK_API_KEY}`,
            },

            body: JSON.stringify({
              model:
                'deepseek-chat',

              messages: [
                {
                  role: 'system',

                  content: `
You are SkillNova AI.

You are an advanced enterprise AI assistant.

Provide intelligent, professional, contextual and human-like responses similar to ChatGPT.
                  `,
                },

                {
                  role: 'user',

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
          `DeepSeek API failed with status ${response.status}`
        )
      }

      const data =
        await response.json()

      const content =
        data?.choices?.[0]
          ?.message?.content?.trim()

      if (!content) {
        throw new Error(
          'Empty response from DeepSeek'
        )
      }

      return {
        success: true,

        content,

        model:
          data?.model ||
          'deepseek-chat',

        provider:
          'deepseek',

        confidence:
          '94%',

        latency: 0,

        tokens:
          data?.usage
            ?.total_tokens ||
          0,
      }
    } catch (error: any) {
      console.error(
        'DeepSeek Provider Error:',
        error
      )

      return {
        success: false,

        content:
          'DeepSeek provider failed.',

        model:
          'deepseek-error',

        provider:
          'deepseek',

        confidence:
          '0%',

        latency: 0,

        tokens: 0,
      }
    }
  }
}