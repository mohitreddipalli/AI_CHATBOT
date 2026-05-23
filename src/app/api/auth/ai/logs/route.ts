import { NextResponse } from 'next/server'

import { AIRouter } from '@/lib/ai/router'

const globalForLogs =
  globalThis as unknown as {
    skillnovaLogs?: any[]
  }

const logs =
  globalForLogs.skillnovaLogs ||
  []

if (
  !globalForLogs.skillnovaLogs
) {
  globalForLogs.skillnovaLogs =
    logs
}

export async function GET() {
  try {
    const providerAnalytics =
      AIRouter.getProviderAnalytics()

    const totalRequests =
      providerAnalytics.reduce(
        (
          acc,
          provider
        ) =>
          acc +
          provider.requests,
        0
      )

    const totalFailures =
      providerAnalytics.reduce(
        (
          acc,
          provider
        ) =>
          acc +
          provider.failures,
        0
      )

    const avgLatency =
      providerAnalytics.reduce(
        (
          acc,
          provider
        ) =>
          acc +
          parseInt(
            provider.avgLatency
          ),
        0
      ) /
      Math.max(
        1,
        providerAnalytics.length
      )

    return NextResponse.json({
      success: true,

      system: {
        totalRequests,

        totalFailures,

        successRate: `${Math.max(
          0,
          Math.floor(
            ((totalRequests -
              totalFailures) /
              Math.max(
                1,
                totalRequests
              )) *
              100
          )
        )}%`,

        averageLatency: `${Math.floor(
          avgLatency
        )}ms`,

        activeProviders:
          providerAnalytics.filter(
            (
              provider
            ) =>
              provider.enabled
          ).length,
      },

      providers:
        providerAnalytics,

      logs: logs.slice(-50),
    })
  } catch (error) {
    console.error(error)

    return NextResponse.json(
      {
        success: false,

        message:
          'Failed to load AI logs',
      },
      {
        status: 500,
      }
    )
  }
}