export type AIModel =
  | 'groq'
  | 'openai'
  | 'gemini'

export type AIRequest = {
  prompt: string
  context?: string
  model?: AIModel
}

export type AIResponse = {
  success: boolean
  model: AIModel
  content: string
  latency: number
  tokens?: number
}