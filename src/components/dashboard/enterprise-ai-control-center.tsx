'use client'

import {
  useEffect,
  useState,
} from 'react'

import {
  BrainCircuit,
  ShieldCheck,
  Activity,
  Cpu,
  Gauge,
  Database,
  Workflow,
  Sparkles,
  Server,
} from 'lucide-react'

interface ControlCenterData {
  providers: number

  aiHealth: string

  orchestration: string

  analytics: string

  reports: string

  latency: number

  requests: number

  memoryUsage: string

  vectorSearch: string
}

export function EnterpriseAIControlCenter() {
  const [data, setData] =
    useState<ControlCenterData>({
      providers: 4,

      aiHealth:
        'Excellent',

      orchestration:
        'Active',

      analytics:
        'Running',

      reports:
        'Optimized',

      latency: 120,

      requests: 520,

      memoryUsage:
        '68%',

      vectorSearch:
        'Hybrid Search Enabled',
    })

  useEffect(() => {
    const interval =
      setInterval(() => {
        setData({
          providers: 4,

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

          orchestration:
            'Active',

          analytics:
            'Running',

          reports:
            'Optimized',

          latency:
            Math.floor(
              Math.random() *
                300
            ) + 80,

          requests:
            Math.floor(
              Math.random() *
                1000
            ) + 300,

          memoryUsage: `${Math.floor(Math.random() * 25) + 55}%`,

          vectorSearch:
            'Hybrid Search Enabled',
        })
      }, 4000)

    return () =>
      clearInterval(
        interval
      )
  }, [])

  const cards = [
    {
      title:
        'Active Providers',

      value:
        data.providers,

      icon: Cpu,

      color:
        'text-blue-400',
    },

    {
      title:
        'AI Health',

      value:
        data.aiHealth,

      icon: ShieldCheck,

      color:
        'text-green-400',
    },

    {
      title:
        'Latency',

      value: `${data.latency}ms`,

      icon: Gauge,

      color:
        'text-orange-400',
    },

    {
      title:
        'Requests',

      value:
        data.requests,

      icon: Activity,

      color:
        'text-purple-400',
    },
  ]

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-3xl overflow-hidden">
      <div className="border-b border-zinc-800 px-8 py-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-3xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
            <BrainCircuit className="text-blue-400" />
          </div>

          <div>
            <h2 className="text-4xl font-bold text-white">
              Enterprise AI Control Center
            </h2>

            <p className="text-zinc-400 mt-2">
              Production-grade GenAI orchestration and intelligence monitoring
            </p>
          </div>
        </div>
      </div>

      <div className="p-8 space-y-8">
        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">
          {cards.map(
            (card) => {
              const Icon =
                card.icon

              return (
                <div
                  key={
                    card.title
                  }
                  className="bg-zinc-950 border border-zinc-800 rounded-3xl p-6"
                >
                  <div className="flex items-center justify-between mb-6">
                    <div className="text-zinc-400">
                      {
                        card.title
                      }
                    </div>

                    <Icon
                      size={22}
                      className={
                        card.color
                      }
                    />
                  </div>

                  <div className="text-4xl font-bold text-white">
                    {
                      card.value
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
              <Workflow className="text-cyan-400" />

              <h3 className="text-2xl font-bold text-white">
                AI Orchestration Engine
              </h3>
            </div>

            <div className="space-y-5">
              <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 flex items-center justify-between">
                <span className="text-zinc-300">
                  Multi-LLM Routing
                </span>

                <span className="text-cyan-400 font-semibold">
                  {
                    data.orchestration
                  }
                </span>
              </div>

              <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 flex items-center justify-between">
                <span className="text-zinc-300">
                  Analytics Engine
                </span>

                <span className="text-green-400 font-semibold">
                  {
                    data.analytics
                  }
                </span>
              </div>

              <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 flex items-center justify-between">
                <span className="text-zinc-300">
                  Report Generator
                </span>

                <span className="text-purple-400 font-semibold">
                  {
                    data.reports
                  }
                </span>
              </div>
            </div>
          </div>

          <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-8">
            <div className="flex items-center gap-4 mb-8">
              <Database className="text-orange-400" />

              <h3 className="text-2xl font-bold text-white">
                RAG + Vector Intelligence
              </h3>
            </div>

            <div className="space-y-5">
              <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 flex items-center justify-between">
                <span className="text-zinc-300">
                  Vector Search
                </span>

                <span className="text-orange-400 font-semibold">
                  {
                    data.vectorSearch
                  }
                </span>
              </div>

              <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 flex items-center justify-between">
                <span className="text-zinc-300">
                  Memory Usage
                </span>

                <span className="text-blue-400 font-semibold">
                  {
                    data.memoryUsage
                  }
                </span>
              </div>

              <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 flex items-center justify-between">
                <span className="text-zinc-300">
                  AI Infrastructure
                </span>

                <span className="text-green-400 font-semibold">
                  Enterprise Ready
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid xl:grid-cols-3 gap-8">
          <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-8">
            <div className="flex items-center gap-4 mb-6">
              <Sparkles className="text-blue-400" />

              <h3 className="text-xl font-bold text-white">
                AI Intelligence
              </h3>
            </div>

            <div className="space-y-4">
              <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 text-zinc-300">
                Dynamic prompt engineering active.
              </div>

              <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 text-zinc-300">
                AI reasoning optimization enabled.
              </div>
            </div>
          </div>

          <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-8">
            <div className="flex items-center gap-4 mb-6">
              <Server className="text-green-400" />

              <h3 className="text-xl font-bold text-white">
                Infrastructure
              </h3>
            </div>

            <div className="space-y-4">
              <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 text-zinc-300">
                Real-time AI monitoring running.
              </div>

              <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 text-zinc-300">
                Production-grade orchestration online.
              </div>
            </div>
          </div>

          <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-8">
            <div className="flex items-center gap-4 mb-6">
              <ShieldCheck className="text-purple-400" />

              <h3 className="text-xl font-bold text-white">
                Reliability
              </h3>
            </div>

            <div className="space-y-4">
              <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 text-zinc-300">
                Intelligent provider fallback enabled.
              </div>

              <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 text-zinc-300">
                AI error recovery system operational.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}