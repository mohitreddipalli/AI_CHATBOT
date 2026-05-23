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
  Gauge,
  Sparkles,
  TrendingUp,
} from 'lucide-react'

interface MatrixData {
  responseAccuracy: number

  orchestrationEfficiency: number

  ragPerformance: number

  analyticsPrecision: number

  aiReliability: number

  infrastructureHealth: number
}

export function AIPerformanceMatrix() {
  const [data, setData] =
    useState<MatrixData>({
      responseAccuracy: 98,

      orchestrationEfficiency: 96,

      ragPerformance: 97,

      analyticsPrecision: 95,

      aiReliability: 99,

      infrastructureHealth: 96,
    })

  useEffect(() => {
    const interval =
      setInterval(() => {
        setData({
          responseAccuracy:
            95 +
            Math.floor(
              Math.random() * 5
            ),

          orchestrationEfficiency:
            94 +
            Math.floor(
              Math.random() * 6
            ),

          ragPerformance:
            95 +
            Math.floor(
              Math.random() * 5
            ),

          analyticsPrecision:
            93 +
            Math.floor(
              Math.random() * 7
            ),

          aiReliability:
            97 +
            Math.floor(
              Math.random() * 3
            ),

          infrastructureHealth:
            94 +
            Math.floor(
              Math.random() * 6
            ),
        })
      }, 4000)

    return () =>
      clearInterval(
        interval
      )
  }, [])

  const metrics = [
    {
      title:
        'Response Accuracy',

      value:
        data.responseAccuracy,

      icon: Brain,

      color:
        'from-blue-500 to-cyan-500',
    },

    {
      title:
        'LLM Orchestration',

      value:
        data.orchestrationEfficiency,

      icon: Cpu,

      color:
        'from-purple-500 to-pink-500',
    },

    {
      title:
        'RAG Performance',

      value:
        data.ragPerformance,

      icon: Database,

      color:
        'from-orange-500 to-yellow-500',
    },

    {
      title:
        'Analytics Precision',

      value:
        data.analyticsPrecision,

      icon: TrendingUp,

      color:
        'from-green-500 to-emerald-500',
    },

    {
      title:
        'AI Reliability',

      value:
        data.aiReliability,

      icon: Activity,

      color:
        'from-red-500 to-orange-500',
    },

    {
      title:
        'Infrastructure Health',

      value:
        data.infrastructureHealth,

      icon: Gauge,

      color:
        'from-indigo-500 to-blue-500',
    },
  ]

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-3xl overflow-hidden">
      <div className="border-b border-zinc-800 px-8 py-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-3xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center">
            <Sparkles className="text-purple-400" />
          </div>

          <div>
            <h2 className="text-4xl font-bold text-white">
              AI Performance Matrix
            </h2>

            <p className="text-zinc-400 mt-2">
              Enterprise AI infrastructure intelligence and optimization metrics
            </p>
          </div>
        </div>
      </div>

      <div className="p-8">
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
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
                  className="bg-zinc-950 border border-zinc-800 rounded-3xl p-8"
                >
                  <div className="flex items-center justify-between mb-8">
                    <div className="w-14 h-14 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center">
                      <Icon className="text-white" />
                    </div>

                    <div className="text-zinc-400 text-sm">
                      LIVE
                    </div>
                  </div>

                  <div className="space-y-5">
                    <div>
                      <div className="text-zinc-400 mb-2">
                        {
                          metric.title
                        }
                      </div>

                      <div className="text-5xl font-bold text-white">
                        {
                          metric.value
                        }
                        %
                      </div>
                    </div>

                    <div className="w-full h-4 rounded-full bg-zinc-800 overflow-hidden">
                      <div
                        className={`h-full rounded-full bg-gradient-to-r ${metric.color}`}
                        style={{
                          width: `${metric.value}%`,
                        }}
                      />
                    </div>

                    <div className="text-zinc-500 leading-7">
                      Enterprise AI system operating at optimized production-grade performance levels.
                    </div>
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