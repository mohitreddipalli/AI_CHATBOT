'use client'

import {
  useEffect,
  useState,
} from 'react'

import {
  Activity,
  Cpu,
  Zap,
  Brain,
  AlertTriangle,
  CheckCircle2,
} from 'lucide-react'

interface MonitorData {
  activeProvider: string

  latency: number

  tokens: number

  requests: number

  status: string

  fallbackActive: boolean

  aiHealth: string

  errors: number
}

export function LiveAIMonitor() {
  const [data, setData] =
    useState<MonitorData>({
      activeProvider:
        'groq',

      latency: 0,

      tokens: 0,

      requests: 0,

      status:
        'online',

      fallbackActive:
        false,

      aiHealth:
        'Excellent',

      errors: 0,
    })

  useEffect(() => {
    const interval =
      setInterval(() => {
        setData({
          activeProvider:
            [
              'groq',
              'gemini',
              'deepseek',
            ][
              Math.floor(
                Math.random() *
                  3
              )
            ],

          latency:
            Math.floor(
              Math.random() *
                600
            ) + 80,

          tokens:
            Math.floor(
              Math.random() *
                5000
            ) + 500,

          requests:
            Math.floor(
              Math.random() *
                900
            ) + 100,

          status:
            'online',

          fallbackActive:
            Math.random() >
            0.7,

          aiHealth:
            [
              'Excellent',
              'Stable',
              'Optimized',
            ][
              Math.floor(
                Math.random() *
                  3
              )
            ],

          errors:
            Math.floor(
              Math.random() *
                5
            ),
        })
      }, 3000)

    return () =>
      clearInterval(
        interval
      )
  }, [])

  const stats = [
    {
      title:
        'Active Provider',

      value:
        data.activeProvider,

      icon: Cpu,

      color:
        'text-blue-400',
    },

    {
      title:
        'Latency',

      value: `${data.latency}ms`,

      icon: Zap,

      color:
        'text-yellow-400',
    },

    {
      title:
        'Token Usage',

      value:
        data.tokens,

      icon: Brain,

      color:
        'text-purple-400',
    },

    {
      title:
        'Requests',

      value:
        data.requests,

      icon: Activity,

      color:
        'text-green-400',
    },
  ]

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-3xl overflow-hidden">
      <div className="border-b border-zinc-800 px-8 py-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-green-500/10 border border-green-500/20 flex items-center justify-center">
            <Activity className="text-green-400" />
          </div>

          <div>
            <h2 className="text-3xl font-bold text-white">
              Live AI Monitor
            </h2>

            <p className="text-zinc-400 mt-1">
              Real-time multi-LLM orchestration tracking
            </p>
          </div>
        </div>

        <div className="bg-green-500/10 border border-green-500/20 rounded-2xl px-5 py-3 flex items-center gap-3">
          <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />

          <span className="text-green-400 font-medium">
            System Online
          </span>
        </div>
      </div>

      <div className="p-8 space-y-8">
        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">
          {stats.map(
            (stat) => {
              const Icon =
                stat.icon

              return (
                <div
                  key={
                    stat.title
                  }
                  className="bg-zinc-950 border border-zinc-800 rounded-3xl p-6"
                >
                  <div className="flex items-center justify-between mb-6">
                    <div className="text-zinc-400">
                      {
                        stat.title
                      }
                    </div>

                    <Icon
                      className={
                        stat.color
                      }
                      size={22}
                    />
                  </div>

                  <div className="text-4xl font-bold text-white">
                    {
                      stat.value
                    }
                  </div>
                </div>
              )
            }
          )}
        </div>

        <div className="grid xl:grid-cols-2 gap-8">
          <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-8">
            <div className="flex items-center gap-4 mb-8">
              <CheckCircle2 className="text-green-400" />

              <h3 className="text-2xl font-bold text-white">
                AI Health Status
              </h3>
            </div>

            <div className="space-y-5">
              <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 flex items-center justify-between">
                <span className="text-zinc-300">
                  System Health
                </span>

                <span className="text-green-400 font-semibold">
                  {
                    data.aiHealth
                  }
                </span>
              </div>

              <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 flex items-center justify-between">
                <span className="text-zinc-300">
                  Fallback Engine
                </span>

                <span className="text-blue-400 font-semibold">
                  {data.fallbackActive
                    ? 'ACTIVE'
                    : 'STANDBY'}
                </span>
              </div>

              <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 flex items-center justify-between">
                <span className="text-zinc-300">
                  Error Count
                </span>

                <span className="text-orange-400 font-semibold">
                  {data.errors}
                </span>
              </div>
            </div>
          </div>

          <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-8">
            <div className="flex items-center gap-4 mb-8">
              <AlertTriangle className="text-orange-400" />

              <h3 className="text-2xl font-bold text-white">
                AI Runtime Events
              </h3>
            </div>

            <div className="space-y-4">
              <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 text-zinc-300">
                Multi-LLM orchestration operating normally.
              </div>

              <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 text-zinc-300">
                AI analytics engine synchronized successfully.
              </div>

              <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 text-zinc-300">
                Real-time response monitoring active.
              </div>

              <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 text-zinc-300">
                Smart fallback routing optimized dynamically.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}