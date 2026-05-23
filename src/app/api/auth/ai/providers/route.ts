import { NextRequest } from 'next/server'

import { AIRouter } from '@/lib/ai/router'

export async function GET() {
  return Response.json({
    success: true,

    providers:
      AIRouter.getProviderAnalytics(),
  })
}

export async function POST(
  request: NextRequest
) {
  try {
    const body =
      await request.json()

    const provider =
      body.provider

    const action =
      body.action

    if (
      !provider ||
      !action
    ) {
      return Response.json(
        {
          success: false,

          message:
            'Provider and action required',
        },
        {
          status: 400,
        }
      )
    }

    if (
      action ===
      'enable'
    ) {
      AIRouter.enableProvider(
        provider
      )
    }

    if (
      action ===
      'disable'
    ) {
      AIRouter.disableProvider(
        provider
      )
    }

    if (
      action ===
      'reset'
    ) {
      AIRouter.resetProviderMetrics()
    }

    return Response.json({
      success: true,

      providers:
        AIRouter.getProviderAnalytics(),
    })
  } catch (error: any) {
    return Response.json(
      {
        success: false,

        message:
          error?.message ||
          'Provider operation failed',
      },
      {
        status: 500,
      }
    )
  }
}