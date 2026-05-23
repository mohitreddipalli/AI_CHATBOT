interface TelemetryEvent {
  type: string

  provider?: string

  latency?: number

  tokens?: number

  success?: boolean

  timestamp?: string

  sessionId?: string
}

export class TelemetryService {
  private static events: TelemetryEvent[] =
    []

  static track(
    event: TelemetryEvent
  ) {
    this.events.unshift({
      ...event,

      timestamp:
        new Date().toISOString(),
    })

    if (
      this.events.length >
      500
    ) {
      this.events =
        this.events.slice(
          0,
          500
        )
    }
  }

  static getMetrics() {
    const total =
      this.events.length

    const successful =
      this.events.filter(
        (e) =>
          e.success !==
          false
      ).length

    const avgLatency =
      total > 0
        ? Math.floor(
            this.events.reduce(
              (
                acc,
                event
              ) =>
                acc +
                (event.latency ||
                  0),
              0
            ) / total
          )
        : 0

    const totalTokens =
      this.events.reduce(
        (
          acc,
          event
        ) =>
          acc +
          (event.tokens ||
            0),
        0
      )

    return {
      totalRequests:
        total,

      successfulRequests:
        successful,

      failedRequests:
        total -
        successful,

      successRate:
        total > 0
          ? `${Math.floor(
              (successful /
                total) *
                100
            )}%`
          : '0%',

      avgLatency,

      totalTokens,

      providers:
        this.groupProviders(),
    }
  }

  private static groupProviders() {
    const map =
      new Map<
        string,
        number
      >()

    for (const event of this
      .events) {
      const provider =
        event.provider ||
        'unknown'

      map.set(
        provider,
        (map.get(
          provider
        ) || 0) + 1
      )
    }

    return Array.from(
      map.entries()
    ).map(
      ([provider, count]) => ({
        provider,

        count,
      })
    )
  }

  static getEvents() {
    return this.events.slice(
      0,
      100
    )
  }
}