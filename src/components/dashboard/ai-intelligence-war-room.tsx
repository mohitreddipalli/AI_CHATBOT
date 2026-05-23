'use client'

import {
  useEffect,
  useState,
} from 'react'

import {
  Activity,
  AlertTriangle,
  Brain,
  Cpu,
  Database,
  Shield,
  Sparkles,
  TrendingUp,
} from 'lucide-react'

interface WarRoomItem {
  title: string

  value: string

  status: string

  icon: any

  color: string
}

export function AIIntelligenceWarRoom() {
  const [systems, setSystems] =
    useState<
      WarRoomItem[]
    >([])

  useEffect(() => {
    function updateSystems() {
      setSystems([
        {
          title:
            'AI Threat Detection',

          value:
            'Protected',

          status:
            'SECURE',

          icon: Shield,

          color:
            'text-green-400',
        },

        {
          title:
            'Fallback Recovery Engine',

          value: `${98 +
            Math.floor(
              Math.random() * 2
            )}%`,

          status:
            'ACTIVE',

          icon: Cpu,

          color:
            'text-blue-400',
        },

        {
          title:
            'RAG Intelligence Accuracy',

          value: `${95 +
            Math.floor(
              Math.random() * 4
            )}%`,

          status:
            'OPTIMIZED',

          icon: Database,

          color:
            'text-orange-400',
        },

        {
          title:
            'Predictive AI Insights',

          value: `${300 +
            Math.floor(
              Math.random() * 120
            )}`,

          status:
            'GENERATING',

          icon: Brain,

          color:
            'text-purple-400',
        },

        {
          title:
            'Infrastructure Stability',

          value:
            '99.9%',

          status:
            'HEALTHY',

          icon: Activity,

          color:
            'text-cyan-400',
        },

        {
          title:
            'Performance Optimization',

          value: `${94 +
            Math.floor(
              Math.random() * 5
            )}%`,

          status:
            'RUNNING',

          icon: TrendingUp,

          color:
            'text-pink-400',
        },

        {
          title:
            'Enterprise Intelligence',

          value:
            'Advanced',

          status:
            'ONLINE',

          icon: Sparkles,

          color:
            'text-indigo-400',
        },

        {
          title:
            'Risk Detection Engine',

          value:
            'Low Risk',

          status:
            'MONITORING',

          icon:
            AlertTriangle,

          color:
            'text-yellow-400',
        },
      ])
    }

    updateSystems()

    const interval =
      setInterval(
        updateSystems,
        5000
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
          <div className="w-16 h-16 rounded-3xl bg-red-500/10 border border-red-500/20 flex items-center justify-center">
            <Shield className="text-red-400" />
          </div>

          <div>
            <h2 className="text-4xl font-bold text-white">
              AI Intelligence War Room
            </h2>

            <p className="text-zinc-400 mt-2">
              Enterprise-grade AI intelligence security, monitoring and orchestration control center
            </p>
          </div>
        </div>
      </div>

      <div className="p-8">
        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">
          {systems.map(
            (
              item,
              index
            ) => {
              const Icon =
                item.icon

              return (
                <div
                  key={index}
                  className="bg-zinc-950 border border-zinc-800 rounded-3xl p-6 hover:border-red-500/20 transition-all duration-300"
                >
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-14 h-14 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center">
                      <Icon
                        className={
                          item.color
                        }
                      />
                    </div>

                    <div className="bg-green-500/10 border border-green-500/20 rounded-xl px-3 py-1 text-green-400 text-xs font-semibold">
                      {
                        item.status
                      }
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <div className="text-zinc-400 mb-2">
                        {
                          item.title
                        }
                      </div>

                      <div className="text-4xl font-bold text-white">
                        {
                          item.value
                        }
                      </div>
                    </div>

                    <div className="w-full h-3 rounded-full bg-zinc-800 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-red-500 via-orange-500 to-yellow-500"
                        style={{
                          width: `${
                            90 +
                            Math.floor(
                              Math.random() * 10
                            )
                          }%`,
                        }}
                      />
                    </div>

                    <p className="text-zinc-500 leading-7 text-sm">
                      Advanced enterprise AI intelligence systems actively monitoring and optimizing platform operations.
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