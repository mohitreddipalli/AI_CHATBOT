export interface GenerateOptions {
  prompt: string
}

export interface AIResponse {
  success: boolean

  content: string

  model: string

  provider: string

  confidence: string

  latency: number

  tokens: number
}