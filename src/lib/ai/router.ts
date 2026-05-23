import { GroqProvider } from './providers/groq.provider'

import { GeminiProvider } from './providers/gemini.provider'

import { DeepSeekProvider } from './providers/deepseek.provider'

import {
  AIResponse,
  GenerateOptions,
} from './types'

import { TelemetryService } from './observability/telemetry.service'

interface ProviderConfig {
  name: string

  priority: number

  maxLatency: number

  weight: number

  enabled: boolean

  requests: number

  failures: number

  avgLatency: number

  lastUsed: number

  cooldownUntil?: number

  handler: (
    options: GenerateOptions
  ) => Promise<AIResponse>
}

export class AIRouter {
  private static providers: ProviderConfig[] =
    [
      {
        name: 'groq',

        priority: 1,

        maxLatency: 12000,

        weight: 100,

        enabled: true,

        requests: 0,

        failures: 0,

        avgLatency: 0,

        lastUsed: 0,

        handler:
          GroqProvider.generate,
      },

      {
        name: 'gemini',

        priority: 2,

        maxLatency: 15000,

        weight: 95,

        enabled: true,

        requests: 0,

        failures: 0,

        avgLatency: 0,

        lastUsed: 0,

        handler:
          GeminiProvider.generate,
      },

      {
        name: 'deepseek',

        priority: 3,

        maxLatency: 18000,

        weight: 90,

        enabled: true,

        requests: 0,

        failures: 0,

        avgLatency: 0,

        lastUsed: 0,

        handler:
          DeepSeekProvider.generate,
      },
    ]

  private static updateMetrics(
    provider: ProviderConfig,

    latency: number,

    success: boolean
  ) {
    provider.requests += 1

    provider.lastUsed =
      Date.now()

    provider.avgLatency =
      provider.avgLatency ===
      0
        ? latency
        : Math.floor(
            (
              provider.avgLatency *
                0.7 +
              latency * 0.3
            )
          )

    if (!success) {
      provider.failures += 1
    }

    const failureRate =
      provider.requests === 0
        ? 0
        : provider.failures /
          provider.requests

    if (failureRate > 0.45) {
      provider.cooldownUntil =
        Date.now() + 30000
    }
  }

  private static getHealthScore(
    provider: ProviderConfig
  ) {
    const failureRate =
      provider.requests === 0
        ? 0
        : provider.failures /
          provider.requests

    const reliabilityScore =
      Math.max(
        0,
        100 -
          failureRate * 100
      )

    const latencyScore =
      provider.avgLatency ===
      0
        ? 100
        : Math.max(
            10,
            100 -
              provider.avgLatency /
                100
          )

    const recencyBonus =
      Date.now() -
        provider.lastUsed <
      120000
        ? 5
        : 0

    return Math.floor(
      reliabilityScore *
        0.55 +
        latencyScore *
          0.35 +
        provider.weight *
          0.1 +
        recencyBonus
    )
  }

  private static getBestProviders() {
    return this.providers
      .filter(
        (provider) =>
          provider.enabled &&
          (!provider.cooldownUntil ||
            provider.cooldownUntil <
              Date.now())
      )
      .sort((a, b) => {
        const scoreA =
          this.getHealthScore(
            a
          )

        const scoreB =
          this.getHealthScore(
            b
          )

        return (
          scoreB - scoreA
        )
      })
  }

  private static async executeProvider(
    provider: ProviderConfig,

    options: GenerateOptions
  ) {
    const startedAt =
      Date.now()

    const timeoutPromise =
      new Promise<never>(
        (_, reject) => {
          setTimeout(() => {
            reject(
              new Error(
                `${provider.name} timeout`
              )
            )
          }, provider.maxLatency)
        }
      )

    const response =
      await Promise.race([
        provider.handler(
          options
        ),

        timeoutPromise,
      ])

    const latency =
      Date.now() -
      startedAt

    return {
      response,

      latency,
    }
  }

  static async generate(
    options: GenerateOptions
  ): Promise<AIResponse> {
    const providers =
      this.getBestProviders()

    const errors: string[] =
      []

    for (const provider of providers) {
      try {
        const {
          response,

          latency,
        } =
          await this.executeProvider(
            provider,
            options
          )

        const valid =
          response?.success &&
          response?.content

        this.updateMetrics(
          provider,
          latency,
          !!valid
        )

        TelemetryService.track(
          {
            type:
              'provider_execution',

            provider:
              provider.name,

            latency,

            tokens:
              response.tokens ||
              0,

            success:
              !!valid,
          }
        )

        if (valid) {
          return {
            success: true,

            content:
              response.content,

            model:
              response.model,

            provider:
              provider.name,

            confidence:
              response.confidence ||
              '97%',

            latency,

            tokens:
              response.tokens ||
              0,
          }
        }

        errors.push(
          `${provider.name}: invalid response`
        )
      } catch (error: any) {
        const latency =
          Date.now() -
          provider.lastUsed

        this.updateMetrics(
          provider,
          latency,
          false
        )

        TelemetryService.track(
          {
            type:
              'provider_failure',

            provider:
              provider.name,

            latency,

            success: false,
          }
        )

        console.error(
          `${provider.name} failed`,
          error
        )

        errors.push(
          `${provider.name}: ${error.message}`
        )
      }
    }

    TelemetryService.track({
      type:
        'system_failure',

      provider:
        'fallback',

      success: false,
    })

    return {
      success: false,

      content:
        'All AI providers are currently unavailable. Please try again later.',

      model:
        'fallback-error',

      provider:
        'none',

      confidence:
        '0%',

      latency: 0,

      tokens: 0,
    }
  }

  static getProviderAnalytics() {
    return this.providers.map(
      (provider) => {
        const successRate =
          provider.requests ===
          0
            ? 100
            : Math.max(
                0,
                Math.floor(
                  ((provider.requests -
                    provider.failures) /
                    provider.requests) *
                    100
                )
              )

        return {
          name: provider.name,

          enabled:
            provider.enabled,

          requests:
            provider.requests,

          failures:
            provider.failures,

          successRate:
            `${successRate}%`,

          avgLatency:
            `${provider.avgLatency}ms`,

          healthScore:
            this.getHealthScore(
              provider
            ),

          cooldown:
            provider.cooldownUntil &&
            provider.cooldownUntil >
              Date.now(),

          lastUsed:
            provider.lastUsed,
        }
      }
    )
  }

  static enableProvider(
    providerName: string
  ) {
    const provider =
      this.providers.find(
        (p) =>
          p.name ===
          providerName
      )

    if (provider) {
      provider.enabled = true
    }
  }

  static disableProvider(
    providerName: string
  ) {
    const provider =
      this.providers.find(
        (p) =>
          p.name ===
          providerName
      )

    if (provider) {
      provider.enabled = false
    }
  }

  static resetProviderMetrics() {
    this.providers =
      this.providers.map(
        (provider) => ({
          ...provider,

          requests: 0,

          failures: 0,

          avgLatency: 0,

          lastUsed: 0,

          cooldownUntil:
            undefined,
        })
      )
  }
}