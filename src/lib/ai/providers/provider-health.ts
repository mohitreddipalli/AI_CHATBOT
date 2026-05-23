interface ProviderStats {
  failures: number

  successes: number

  latency: number

  lastFailure?: number
}

class ProviderHealthManager {
  private stats =
    new Map<string, ProviderStats>()

  updateSuccess(
    provider: string,
    latency: number
  ) {
    const current =
      this.stats.get(provider) || {
        failures: 0,
        successes: 0,
        latency: 0,
      }

    current.successes += 1

    current.latency = latency

    this.stats.set(
      provider,
      current
    )
  }

  updateFailure(
    provider: string
  ) {
    const current =
      this.stats.get(provider) || {
        failures: 0,
        successes: 0,
        latency: 0,
      }

    current.failures += 1

    current.lastFailure =
      Date.now()

    this.stats.set(
      provider,
      current
    )
  }

  getHealthScore(
    provider: string
  ) {
    const stat =
      this.stats.get(provider)

    if (!stat) return 100

    const successRate =
      stat.successes /
      Math.max(
        stat.successes +
          stat.failures,
        1
      )

    const latencyPenalty =
      stat.latency / 100

    return (
      successRate * 100 -
      latencyPenalty
    )
  }

  getStats() {
    return Object.fromEntries(
      this.stats
    )
  }
}

export const providerHealth =
  new ProviderHealthManager()