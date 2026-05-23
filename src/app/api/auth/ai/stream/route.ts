import { NextRequest } from 'next/server'

import { AIRouter } from '@/lib/ai/router'

export async function POST(
  request: NextRequest
) {
  try {
    const body =
      await request.json()

    const query =
      body.query

    if (!query) {
      return Response.json(
        {
          success: false,

          message:
            'Query is required',
        },
        {
          status: 400,
        }
      )
    }

    const response =
      await AIRouter.generate({
        prompt: query,
      })

    const encoder =
      new TextEncoder()

    const stream =
      new ReadableStream({
        async start(
          controller
        ) {
          const words =
            response.content.split(
              ' '
            )

          for (const word of words) {
            controller.enqueue(
              encoder.encode(
                `data: ${word} \n\n`
              )
            )

            await new Promise(
              (
                resolve
              ) =>
                setTimeout(
                  resolve,
                  25
                )
            )
          }

          controller.close()
        },
      })

    return new Response(
      stream,
      {
        headers: {
          'Content-Type':
            'text/event-stream',

          Connection:
            'keep-alive',

          'Cache-Control':
            'no-cache',
        },
      }
    )
  } catch (error) {
    console.error(error)

    return Response.json(
      {
        success: false,

        message:
          'Streaming failed',
      },
      {
        status: 500,
      }
    )
  }
}