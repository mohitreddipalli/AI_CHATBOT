import {
  AIResponse,
  GenerateOptions,
} from '../types'

export class GeminiProvider {
  static async generate(
    options: GenerateOptions
  ): Promise<AIResponse> {
    try {
      const response =
        await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
          {
            method: 'POST',

            headers: {
              'Content-Type':
                'application/json',
            },

            body: JSON.stringify({
              contents: [
                {
                  parts: [
                    {
                      text: `
You are SkillNova AI.

You are an advanced enterprise AI assistant similar to ChatGPT.

Provide intelligent, natural, contextual and professional responses.

User Query:
${options.prompt}
                      `,
                    },
                  ],
                },
              ],

              generationConfig: {
                temperature: 0.7,

                maxOutputTokens: 1400,
              },
            }),
          }
        )

      if (!response.ok) {
        throw new Error(
          `Gemini API failed with status ${response.status}`
        )
      }

      const data =
        await response.json()

      const content =
        data?.candidates?.[0]
          ?.content?.parts?.[0]
          ?.text?.trim()

      if (!content) {
        throw new Error(
          'Empty response from Gemini'
        )
      }

      return {
        success: true,

        content,

        model:
          'gemini-1.5-flash',

        provider:
          'gemini',

        latency: 0,

        confidence:
          '95%',

        tokens: 0,
      }
    } catch (error: any) {
      console.error(
        'Gemini Provider Error:',
        error
      )

      return {
        success: false,

        content:
          'Gemini provider failed.',

        model:
          'gemini-error',

        provider:
          'gemini',

        latency: 0,

        confidence:
          '0%',

        tokens: 0,
      }
    }
  }
}