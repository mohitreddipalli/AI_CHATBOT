import OpenAI from 'openai'

const openai = new OpenAI({
  apiKey:
    process.env.OPENAI_API_KEY,
})

export const OpenAIProvider = {
  name: 'openai',

  async generate(
    prompt: string
  ) {
    const completion =
      await openai.chat.completions.create(
        {
          model: 'gpt-4o-mini',

          messages: [
            {
              role: 'user',
              content: prompt,
            },
          ],
        }
      )

    const content =
      completion.choices?.[0]
        ?.message?.content ||
      ''

    return {
      success: true,

      content,

      model: 'gpt-4o-mini',

      provider: 'openai',

      latency: 0,

      confidence: '98%',

      tokens:
        completion.usage
          ?.total_tokens || 0,
    }
  },
}