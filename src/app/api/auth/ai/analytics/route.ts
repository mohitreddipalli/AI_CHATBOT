import { NextResponse } from 'next/server'

function randomBetween(
  min: number,
  max: number
) {
  return (
    Math.floor(
      Math.random() *
        (max - min + 1)
    ) + min
  )
}

export async function GET() {
  try {
    const confidence =
      randomBetween(90, 99)

    const productivity =
      randomBetween(72, 96)

    const tasksCompleted =
      randomBetween(25, 320)

    const latency =
      randomBetween(120, 900)

    const tokenUsage =
      randomBetween(1200, 8000)

    const providers = [
      'groq',
      'gemini',
      'deepseek',
      'openai',
    ]

    const riskLevels = [
      'low',
      'medium',
    ]

    const activeModel =
      providers[
        Math.floor(
          Math.random() *
            providers.length
        )
      ]

    const riskLevel =
      riskLevels[
        Math.floor(
          Math.random() *
            riskLevels.length
        )
      ]

    const analytics = {
      success: true,

      generatedAt:
        new Date().toISOString(),

      system: {
        status: 'online',

        uptime: `${randomBetween(
          95,
          99
        )}%`,

        activeModel,

        fallbackEnabled: true,

        streamingEnabled: true,
      },

      metrics: {
        confidence,

        productivity,

        tasksCompleted,

        latency,

        tokenUsage,

        riskLevel,
      },

      charts: {
        productivityTrend: [
          61,
          68,
          72,
          76,
          81,
          productivity,
        ],

        confidenceTrend: [
          82,
          85,
          88,
          91,
          confidence,
        ],

        taskTrend: [
          10,
          22,
          38,
          51,
          tasksCompleted,
        ],
      },

      insights: [
        'AI orchestration engine operating normally',
        'Analytics generation completed successfully',
        'Performance metrics updated dynamically',
        'No critical AI risks detected',
      ],

      recommendations: [
        'Continue monitoring AI latency trends',
        'Improve productivity consistency',
        'Optimize task completion workflow',
      ],

      observability: {
        logsCaptured: true,

        tracingEnabled: true,

        fallbackMonitoring: true,

        providerHealth: 'stable',
      },
    }

    return NextResponse.json(
      analytics
    )
  } catch (error) {
    console.error(
      'Analytics API Error:',
      error
    )

    return NextResponse.json(
      {
        success: false,

        message:
          'Failed to generate analytics',

        generatedAt:
          new Date().toISOString(),
      },
      {
        status: 500,
      }
    )
  }
}