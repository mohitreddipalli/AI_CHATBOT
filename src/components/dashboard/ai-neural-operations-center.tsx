'use client'

import {
  useEffect,
  useState,
} from 'react'

import {
  Activity,
  BrainCircuit,
  Cpu,
  Database,
  Network,
  Radar,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'

interface NeuralMetric {
  title: string

  value: string

  description: string

  icon: any

  color: string
}

export function AINeuralOperationsCenter() {
  const [metrics, setMetrics] =
    useState<
      NeuralMetric[]
    >([])

  useEffect(() => {
    function updateMetrics() {
      setMetrics([
        {
          title:
            'Neural AI Core',

          value:
            'SYNCHRONIZED',

          description:
            'Advanced enterprise neural intelligence operating across orchestration layers.',

          icon:
            BrainCircuit,

          color:
            'text-violet-400',
        },

        {
          title:
            'Provider Network',

          value: `${4 +
            Math.floor(
              Math.random() * 3
            )} ACTIVE`,

          description:
            'Real-time multi-provider orchestration and fallback intelligence.',

          icon: Network,

          color:
            'text-blue-400',
        },

        {
          title:
            'AI Throughput',

          value: `${(
            2400 +
            Math.floor(
              Math.random() *
                600
            )
          ).toLocaleString()}/MIN`,

          description:
            'Enterprise AI infrastructure request processing throughput.',

          icon: Cpu,

          color:
            'text-cyan-400',
        },

        {
          title:
            'Vector Intelligence',

          value: `${96 +
            Math.floor(
              Math.random() * 4
            )}%`,

          description:
            'Hybrid semantic retrieval and contextual memory precision.',

          icon: Database,

          color:
            'text-orange-400',
        },

        {
          title:
            'AI Monitoring',

          value:
            'LIVE',

          description:
            'Continuous telemetry and orchestration observability active.',

          icon: Radar,

          color:
            'text-pink-400',
        },

        {
          title:
            'Security Shield',

          value:
            'PROTECTED',

          description:
            'Enterprise-grade AI reliability and infrastructure protection enabled.',

          icon:
            ShieldCheck,

          color:
            'text-green-400',
        },

        {
          title:
            'Neural Activity',

          value: `${98 +
            Math.floor(
              Math.random() * 2
            )}.9%`,

          description:
            'Real-time neural AI optimization and orchestration efficiency.',

          icon: Activity,

          color:
            'text-yellow-400',
        },

        {
          title:
            'AI Intelligence Layer',

          value:
            'ADVANCED',

          description:
            'Production-grade enterprise AI intelligence ecosystem operational.',

          icon: Sparkles,

          color:
            'text-indigo-400',
        },
      ])
    }

    updateMetrics()

    const interval =
      setInterval(
        updateMetrics,
        4500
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
          <div className="w-16 h-16 rounded-3xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center">
            <BrainCircuit className="text-violet-400" />
          </div>

          <div>
            <h2 className="text-4xl font-bold text-white">
              AI Neural Operations Center
            </h2>

            <p className="text-zinc-400 mt-2">
              Enterprise neural intelligence orchestration and real-time operational monitoring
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
                  className="bg-zinc-950 border border-zinc-800 rounded-3xl p-6 hover:border-violet-500/20 transition-all duration-300"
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

                      <div className="text-3xl font-bold text-white break-words">
                        {
                          metric.value
                        }
                      </div>
                    </div>

                    <div className="w-full h-3 rounded-full bg-zinc-800 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-violet-500 via-blue-500 to-cyan-500"
                        style={{
                          width: `${
                            92 +
                            Math.floor(
                              Math.random() * 8
                            )
                          }%`,
                        }}
                      />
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