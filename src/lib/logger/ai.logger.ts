type LogLevel =
  | 'info'
  | 'warn'
  | 'error'
  | 'debug'

interface LogPayload {
  type?: string

  provider?: string

  sessionId?: string

  userId?: string

  message?: string

  error?: unknown

  metadata?: Record<
    string,
    unknown
  >

  [key: string]: unknown
}

class AILogger {
  private formatLog(
    level: LogLevel,
    payload: LogPayload
  ) {
    return {
      level,

      timestamp:
        new Date().toISOString(),

      ...payload,
    }
  }

  info(payload: LogPayload) {
    console.log(
      '[AI-INFO]',
      JSON.stringify(
        this.formatLog(
          'info',
          payload
        ),
        null,
        2
      )
    )
  }

  warn(payload: LogPayload) {
    console.warn(
      '[AI-WARN]',
      JSON.stringify(
        this.formatLog(
          'warn',
          payload
        ),
        null,
        2
      )
    )
  }

  error(payload: LogPayload) {
    console.error(
      '[AI-ERROR]',
      JSON.stringify(
        this.formatLog(
          'error',
          payload
        ),
        null,
        2
      )
    )
  }

  debug(payload: LogPayload) {
    if (
      process.env.NODE_ENV ===
      'development'
    ) {
      console.log(
        '[AI-DEBUG]',
        JSON.stringify(
          this.formatLog(
            'debug',
            payload
          ),
          null,
          2
        )
      )
    }
  }
}

export const aiLogger =
  new AILogger()