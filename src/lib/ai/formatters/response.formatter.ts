interface SuccessResponse {
  type?: string

  generatedAt?: string

  summary?: string

  insights?: string[]

  recommendations?: string[]

  confidence?: string

  riskLevel?: string

  metadata?: {
    provider?: string

    latency?: number

    tokens?: number

    source?: string
  }

  report?: {
    overview?: string

    keyInsights?: string[]

    weakAreas?: string[]

    recommendations?: string[]

    productivityScore?: number

    riskLevel?: string
  }

  [key: string]: any
}

export class AIResponseFormatter {
  static success(
    data: SuccessResponse
  ) {
    return {
      success: true,

      type:
        data.type ||
        'response',

      generatedAt:
        data.generatedAt ||
        new Date().toISOString(),

      summary:
        data.summary || '',

      insights:
        data.insights || [],

      recommendations:
        data.recommendations ||
        [],

      confidence:
        data.confidence ||
        '95%',

      riskLevel:
        data.riskLevel ||
        'low',

      metadata:
        data.metadata || {},

      report:
        data.report || null,

      ...Object.fromEntries(
        Object.entries(data).filter(
          ([key]) =>
            ![
              'type',
              'generatedAt',
              'summary',
              'insights',
              'recommendations',
              'confidence',
              'riskLevel',
              'metadata',
              'report',
            ].includes(key)
        )
      ),
    }
  }

  static error(message: string) {
    return {
      success: false,

      message,

      generatedAt:
        new Date().toISOString(),
    }
  }
}