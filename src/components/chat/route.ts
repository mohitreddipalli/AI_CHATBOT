import { NextRequest } from 'next/server'

import { AIRouter } from '@/lib/ai/router'

import { aiLogger } from '@/lib/logger/ai.logger'

interface MemoryMessage {
  role: 'user' | 'assistant'

  content: string
}

const globalForAI =
  globalThis as unknown as {
    skillnovaMemory?: Map<
      string,
      MemoryMessage[]
    >
  }

const conversationMemory =
  globalForAI.skillnovaMemory ??
  new Map<
    string,
    MemoryMessage[]
  >()

if (
  !globalForAI.skillnovaMemory
) {
  globalForAI.skillnovaMemory =
    conversationMemory
}

export async function POST(
  request: NextRequest
) {
  try {
    const body =
      await request.json()

    const query =
      body.query?.trim() || ''

    const sessionId =
      body.sessionId ||
      'default'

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

    const history =
      conversationMemory.get(
        sessionId
      ) || []

    history.push({
      role: 'user',

      content: query,
    })

    const recentHistory =
      history.slice(-12)

    const formattedHistory =
      recentHistory
        .map(
          (message) =>
            `${message.role.toUpperCase()}: ${message.content}`
        )
        .join('\n')

    const prompt = `
You are SkillNova AI.

You are an advanced enterprise-grade AI assistant similar to ChatGPT, Gemini and DeepSeek.

Behavior Rules:
- Be conversational and natural
- Give intelligent contextual answers
- Maintain conversation memory
- Be professional and human-like
- Give concise answers for greetings
- Give detailed answers for complex topics
- Support coding, AI, analytics, reports and productivity
- Format responses clearly in markdown when useful
- Never mention being hardcoded

Conversation History:
${formattedHistory}

Current User Message:
${query}

Assistant:
`

    const encoder =
      new TextEncoder()

    const stream =
      new ReadableStream({
        async start(
          controller
        ) {
          try {
            const startedAt =
              Date.now()

            const response =
              await AIRouter.generate(
                {
                  prompt,
                }
              )

            const finalReply =
              response.content?.trim() ||
              'Unable to generate response.'

            history.push({
              role:
                'assistant',

              content:
                finalReply,
            })

            conversationMemory.set(
              sessionId,
              history.slice(-20)
            )

            const latency =
              Date.now() -
              startedAt

            aiLogger.info({
              type: 'chat',

              provider:
                response.model ||
                'groq',

              sessionId,

              latency,
            })

            const words =
              finalReply.split(
                ' '
              )

            let partial =
              ''

            for (const word of words) {
              partial +=
                word + ' '

              controller.enqueue(
                encoder.encode(
                  `data: ${JSON.stringify(
                    {
                      content:
                        partial,
                    }
                  )}\n\n`
                )
              )

              await new Promise(
                (
                  resolve
                ) =>
                  setTimeout(
                    resolve,
                    18
                  )
              )
            }

            controller.enqueue(
              encoder.encode(
                `data: ${JSON.stringify(
                  {
                    done: true,

                    model:
                      response.model ||
                      'groq',

                    confidence:
                      response.confidence ||
                      '97%',

                    tokens:
                      response.tokens ||
                      0,

                    latency,
                  }
                )}\n\n`
              )
            )

            controller.close()
          } catch (error) {
            console.error(
              error
            )

            controller.enqueue(
              encoder.encode(
                `data: ${JSON.stringify(
                  {
                    done: true,

                    content:
                      'AI response generation failed.',

                    model:
                      'system',

                    confidence:
                      '0%',
                  }
                )}\n\n`
              )
            )

            controller.close()
          }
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
            'no-cache, no-transform',

          'X-Accel-Buffering':
            'no',
        },
      }
    )
  } catch (error) {
    console.error(error)

    return Response.json(
      {
        success: false,

        message:
          'AI generation failed',
      },
      {
        status: 500,
      }
    )
  }
}