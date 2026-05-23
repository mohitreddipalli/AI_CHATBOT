export interface GenerateOptions {
  prompt: string

  stream?: boolean

  mode?:
    | 'chat'
    | 'analytics'
    | 'report'

  temperature?: number

  maxTokens?: number

  context?: string

  metadata?: Record<
    string,
    any
  >
}

export interface AIResponse {
  success: boolean

  content: string

  model: string

  provider: string

  confidence: string

  latency: number

  tokens: number

  streamed?: boolean

  analytics?: {
    score?: number

    trends?: string[]

    risks?: string[]

    recommendations?: string[]
  }

  report?: {
    title?: string

    summary?: string

    sections?: {
      title: string

      content: string
    }[]
  }
}

export interface ProviderMetrics {
  provider: string

  latency: number

  successRate: number

  failures: number

  totalRequests: number

  averageTokens: number

  lastUsed: number
}

export interface StreamingChunk {
  content: string

  done: boolean
}