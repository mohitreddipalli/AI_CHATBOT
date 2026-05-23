'use client'

import {
  useEffect,
  useState,
} from 'react'

import {
  Activity,
  Brain,
  Power,
  RotateCcw,
  Server,
} from 'lucide-react'

interface Provider {
  name: string

  enabled: boolean

  requests: number

  failures: number

  successRate: string

  avgLatency: string

  healthScore: number

  cooldown?: boolean
}

export function ProviderControlCenter() {
  const [providers, setProviders] =
    useState<Provider[]>(
      []
    )

  const [loading, setLoading] =
    useState(false)

  async function loadProviders() {
    const response =
      await fetch(
        '/api/auth/ai/providers'
      )

    const data =
      await response.json()

    setProviders(
      data.providers || []
    )
  }

  async function updateProvider(
    provider: string,

    action:
      | 'enable'
      | 'disable'
      | 'reset'
  ) {
    setLoading(true)

    await fetch(
      '/api/auth/ai/providers',
      {
        method: 'POST',

        headers: {
          'Content-Type':
            'application/json',
        },

        body: JSON.stringify({
          provider,

          action,
        }),
      }
    )

    await loadProviders()

    setLoading(false)
  }

  useEffect(() => {
    loadProviders()

    const interval =
      setInterval(
        loadProviders,
        5000
      )

    return () =>
      clearInterval(
        interval
      )
  }, [])

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-3xl overflow-hidden">
      <div className="border-b border-zinc-800 px-8 py-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-3xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
            <Server className="text-blue-400" />
          </div>

          <div>
            <h2 className="text-4xl font-bold text-white">
              AI Provider Control Center
            </h2>

            <p className="text-zinc-400 mt-2">
              Enterprise orchestration provider management system
            </p>
          </div>
        </div>

        <button
          disabled={loading}
          onClick={() =>
            updateProvider(
              'all',
              'reset'
            )
          }
          className="bg-zinc-800 hover:bg-zinc-700 transition rounded-2xl px-5 py-3 flex items-center gap-3"
        >
          <RotateCcw size={18} />

          Reset Metrics
        </button>
      </div>

      <div className="p-8">
        <div className="grid xl:grid-cols-3 gap-6">
          {providers.map(
            (
              provider,
              index
            ) => (
              <div
                key={index}
                className="bg-zinc-950 border border-zinc-800 rounded-3xl p-6"
              >
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center">
                      <Brain className="text-violet-400" />
                    </div>

                    <div>
                      <div className="text-2xl font-bold text-white capitalize">
                        {
                          provider.name
                        }
                      </div>

                      <div className="text-zinc-500 mt-1">
                        Enterprise AI Provider
                      </div>
                    </div>
                  </div>

                  <div
                    className={`px-4 py-2 rounded-2xl text-sm font-semibold ${
                      provider.enabled
                        ? 'bg-green-500/10 border border-green-500/20 text-green-400'
                        : 'bg-red-500/10 border border-red-500/20 text-red-400'
                    }`}
                  >
                    {provider.enabled
                      ? 'ONLINE'
                      : 'OFFLINE'}
                  </div>
                </div>

                <div className="space-y-5">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-zinc-900 rounded-2xl p-4">
                      <div className="text-zinc-500 text-sm">
                        Requests
                      </div>

                      <div className="text-3xl font-bold mt-2">
                        {
                          provider.requests
                        }
                      </div>
                    </div>

                    <div className="bg-zinc-900 rounded-2xl p-4">
                      <div className="text-zinc-500 text-sm">
                        Success
                      </div>

                      <div className="text-3xl font-bold mt-2 text-green-400">
                        {
                          provider.successRate
                        }
                      </div>
                    </div>
                  </div>

                  <div className="bg-zinc-900 rounded-2xl p-5">
                    <div className="flex items-center justify-between mb-3">
                      <div className="text-zinc-400">
                        Health Score
                      </div>

                      <div className="text-white font-bold">
                        {
                          provider.healthScore
                        }
                      </div>
                    </div>

                    <div className="w-full h-3 rounded-full bg-zinc-800 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-blue-500 via-violet-500 to-cyan-500"
                        style={{
                          width: `${provider.healthScore}%`,
                        }}
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between bg-zinc-900 rounded-2xl p-5">
                    <div className="flex items-center gap-3">
                      <Activity className="text-cyan-400" />

                      <div>
                        <div className="text-zinc-400 text-sm">
                          Average Latency
                        </div>

                        <div className="text-xl font-bold text-white mt-1">
                          {
                            provider.avgLatency
                          }
                        </div>
                      </div>
                    </div>

                    <div className="text-red-400">
                      Failures:{' '}
                      {
                        provider.failures
                      }
                    </div>
                  </div>

                  <button
                    disabled={loading}
                    onClick={() =>
                      updateProvider(
                        provider.name,

                        provider.enabled
                          ? 'disable'
                          : 'enable'
                      )
                    }
                    className={`w-full rounded-2xl py-4 flex items-center justify-center gap-3 transition ${
                      provider.enabled
                        ? 'bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 text-red-400'
                        : 'bg-green-500/10 hover:bg-green-500/20 border border-green-500/20 text-green-400'
                    }`}
                  >
                    <Power size={18} />

                    {provider.enabled
                      ? 'Disable Provider'
                      : 'Enable Provider'}
                  </button>
                </div>
              </div>
            )
          )}
        </div>
      </div>
    </div>
  )
}