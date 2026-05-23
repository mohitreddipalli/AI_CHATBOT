interface RateLimitEntry {
  count: number

  expiresAt: number
}

export class RateLimitService {
  private static requests =
    new Map<
      string,
      RateLimitEntry
    >()

  private static LIMIT =
    60

  private static WINDOW =
    60 * 1000

  static check(
    key: string
  ) {
    const now =
      Date.now()

    const existing =
      this.requests.get(
        key
      )

    if (
      !existing ||
      existing.expiresAt <
        now
    ) {
      this.requests.set(key, {
        count: 1,

        expiresAt:
          now +
          this.WINDOW,
      })

      return {
        allowed: true,

        remaining:
          this.LIMIT - 1,
      }
    }

    if (
      existing.count >=
      this.LIMIT
    ) {
      return {
        allowed: false,

        remaining: 0,
      }
    }

    existing.count += 1

    this.requests.set(
      key,
      existing
    )

    return {
      allowed: true,

      remaining:
        this.LIMIT -
        existing.count,
    }
  }
}