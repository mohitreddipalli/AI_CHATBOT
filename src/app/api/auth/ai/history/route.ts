import { NextRequest } from 'next/server'

interface HistoryMessage {
  role: 'user' | 'assistant'

  message: string

  model?: string

  created_at: string
}

// GLOBAL MEMORY STORE

const globalForHistory =
  globalThis as unknown as {
    skillnovaHistory?: Map<
      string,
      HistoryMessage[]
    >
  }

const historyStore =
  globalForHistory.skillnovaHistory ??
  new Map<
    string,
    HistoryMessage[]
  >()

if (
  !globalForHistory.skillnovaHistory
) {
  globalForHistory.skillnovaHistory =
    historyStore
}

// GET CHAT HISTORY

export async function GET(
  request: NextRequest
) {
  try {
    const sessionId =
      request.nextUrl.searchParams.get(
        'sessionId'
      ) || 'default'

    const messages =
      historyStore.get(
        sessionId
      ) || []

    return Response.json({
      success: true,

      messages,
    })
  } catch (error) {
    console.error(error)

    return Response.json(
      {
        success: false,

        message:
          'Failed to load history',
      },
      {
        status: 500,
      }
    )
  }
}

// SAVE CHAT HISTORY

export async function POST(
  request: NextRequest
) {
  try {
    const body =
      await request.json()

    const sessionId =
      body.sessionId ||
      'default'

    const message =
      body.message

    if (!message) {
      return Response.json(
        {
          success: false,

          message:
            'Message is required',
        },
        {
          status: 400,
        }
      )
    }

    const existing =
      historyStore.get(
        sessionId
      ) || []

    existing.push({
      role:
        message.role,

      message:
        message.message,

      model:
        message.model ||
        'groq',

      created_at:
        new Date().toISOString(),
    })

    // LIMIT HISTORY

    const limitedHistory =
      existing.slice(-50)

    historyStore.set(
      sessionId,
      limitedHistory
    )

    return Response.json({
      success: true,
    })
  } catch (error) {
    console.error(error)

    return Response.json(
      {
        success: false,

        message:
          'Failed to save history',
      },
      {
        status: 500,
      }
    )
  }
}

// CLEAR HISTORY

export async function DELETE(
  request: NextRequest
) {
  try {
    const sessionId =
      request.nextUrl.searchParams.get(
        'sessionId'
      ) || 'default'

    historyStore.delete(
      sessionId
    )

    return Response.json({
      success: true,
    })
  } catch (error) {
    console.error(error)

    return Response.json(
      {
        success: false,

        message:
          'Failed to clear history',
      },
      {
        status: 500,
      }
    )
  }
}