import { NextRequest } from 'next/server'

import { AIAnalyticsService } from '@/services/ai-analytics.service'

export async function POST(
  request: NextRequest
) {
  try {
    const body =
      await request.json()

    const analytics =
      await AIAnalyticsService.generateInsights(
        {
          users:
            body.users || 0,

          completedTasks:
            body.completedTasks ||
            0,

          pendingTasks:
            body.pendingTasks ||
            0,

          productivity:
            body.productivity ||
            0,

          activity:
            body.activity || 0,

          submissions:
            body.submissions ||
            0,

          risks:
            body.risks || [],
        }
      )

    return Response.json({
      success: true,

      analytics,
    })
  } catch (error) {
    console.error(error)

    return Response.json(
      {
        success: false,

        message:
          'Analytics generation failed',
      },
      {
        status: 500,
      }
    )
  }
}