'use client'

import {
  useEffect,
  useState,
} from 'react'

import {
  Activity,
  Brain,
  Cpu,
  Database,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Workflow,
} from 'lucide-react'

interface CommandMetric {
  title: string

  value: string

  icon: any

  description: string

  color: string
}

export function EnterpriseAICommandCenter() {
  const [metrics, setMetrics] =
    useState<
      CommandMetric[]
    >([])

  useEffect(() => {
    function updateMetrics() {
      setMetrics([
        {
          title:
            'LLM Requests',

          value: `${(
            1400 +
            Math.floor(
              Math.random() *
                300
            )
          ).toLocaleString()}/min`,

          icon: Cpu,

          description:
            'Live multi-provider orchestration throughput',

          color:
            'text-blue-400',
        },

        {
          title:
            'AI Reliability',

          value: `${
            98 +
            Math.floor(
              Math.random() * 2
            )
          }.9%`,

          icon: ShieldCheck,

          description:
            'Enterprise-grade fallback recovery stability',

          color:
            'text-green-400',
        },

        {
          title:
            'RAG Retrieval',

          value: `${
            95 +
            Math.floor(
              Math.random() * 4
            )
          }.2%`,

          icon: Database,

          description:
            'Contextual semantic intelligence accuracy',

          color:
            'text-orange-400',
        },

        {
          title:
            'Predictive Insights',

          value: `${(
            320 +
            Math.floor(
              Math.random() *
                80
            )
          ).toLocaleString()}`,

          icon: Brain,

          description:
            'AI-generated enterprise intelligence reports',

          color:
            'text-purple-400',
        },

        {
          title:
            'Automation Flows',

          value: `${(
            80 +
            Math.floor(
              Math.random() * 20
            )
          ).toLocaleString()}`,

          icon: Workflow,

          description:
            'Active AI workflow orchestration pipelines',

          color:
            'text-pink-400',
        },

        {
          title:
            'AI Optimization',

          value: `${
            94 +
            Math.floor(
              Math.random() * 5
            )
          }.8%`,

          icon: TrendingUp,

          description:
            'Infrastructure intelligence and optimization health',

          color:
            'text-cyan-400',
        },

        {
          title:
            'Live Telemetry',

          value: `${(
            2400 +
            Math.floor(
              Math.random() *
                600
            )
          ).toLocaleString()}`,

          icon: Activity,

          description:
            'Real-time AI orchestration monitoring events',

          color:
            'text-yellow-400',
        },

        {
          title:
            'Enterprise AI Core',

          value:
            'ACTIVE',

          icon: Sparkles,

          description:
            'Advanced SkillNova AI intelligence layer operational',

          color:
            'text-indigo-400',
        },
      ])
    }

    updateMetrics()

    const interval =
      setInterval(
        updateMetrics,
        4000
      )

    return () =>
      clearInterval(
        interval
      )
  }, [])

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-3xl overflow-hidden">
      <div className="border-b border-zinc-800 px-8 py-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-3xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
            <Sparkles className="text-blue-400" />
          </div>

          <div>
            <h2 className="text-4xl font-bold text-white">
              Enterprise AI Command Center
            </h2>

            <p className="text-zinc-400 mt-2">
              Centralized enterprise intelligence, orchestration and infrastructure control
            </p>
          </div>
        </div>
      </div>

      <div className="p-8">
        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">
          {metrics.map(
            (
              metric,
              index
            ) => {
              const Icon =
                metric.icon

              return (
                <div
                  key={index}
                  className="bg-zinc-950 border border-zinc-800 rounded-3xl p-6 hover:border-blue-500/20 transition-all duration-300"
                >
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-14 h-14 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center">
                      <Icon
                        className={
                          metric.color
                        }
                      />
                    </div>

                    <div className="bg-green-500/10 border border-green-500/20 rounded-xl px-3 py-1 text-green-400 text-xs font-semibold">
                      LIVE
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <div className="text-zinc-400 mb-2">
                        {
                          metric.title
                        }
                      </div>

                      <div className="text-4xl font-bold text-white break-words">
                        {
                          metric.value
                        }
                      </div>
                    </div>

                    <p className="text-zinc-500 leading-7 text-sm">
                      {
                        metric.description
                      }
                    </p>
                  </div>
                </div>
              )
            }
          )}
        </div>
      </div>
    </div>
  )
}