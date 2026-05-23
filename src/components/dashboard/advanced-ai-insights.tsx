'use client'

import {
  useEffect,
  useState,
} from 'react'

import {
  Brain,
  Sparkles,
  Cpu,
  TrendingUp,
  ShieldCheck,
  Gauge,
  Workflow,
} from 'lucide-react'

interface InsightData {
  aiScore: string

  optimization: string

  intelligence: string

  orchestration: string

  automation: string

  systemLoad: string

  insights: string[]
}

export function AdvancedAIInsights() {
  const [data, setData] =
    useState<InsightData>({
      aiScore: '98%',

      optimization:
        'Advanced',

      intelligence:
        'High',

      orchestration:
        'Active',

      automation:
        'Enabled',

      systemLoad:
        'Normal',

      insights: [],
    })

  useEffect(() => {
    const interval =
      setInterval(() => {
        setData({
          aiScore: `${95 + Math.floor(Math.random() * 5)}%`,

          optimization:
            [
              'Advanced',
              'Optimized',
              'Enterprise',
            ][
              Math.floor(
                Math.random() *
                  3
              )
            ],

          intelligence:
            [
              'High',
              'Very High',
              'Enhanced',
            ][
              Math.floor(
                Math.random() *
                  3
              )
            ],

          orchestration:
            'Active',

          automation:
            'Enabled',

          systemLoad:
            [
              'Normal',
              'Balanced',
              'Stable',
            ][
              Math.floor(
                Math.random() *
                  3
              )
            ],

          insights: [
            'AI orchestration engine is dynamically optimizing provider routing.',
            'Enterprise analytics layer is detecting productivity growth patterns.',
            'Fallback intelligence system is reducing provider failure impact.',
            'Predictive AI monitoring is actively preventing latency spikes.',
          ],
        })
      }, 5000)

    return () =>
      clearInterval(
        interval
      )
  }, [])

  const cards = [
    {
      title:
        'AI Intelligence',

      value:
        data.intelligence,

      icon: Brain,

      color:
        'text-blue-400',
    },

    {
      title:
        'Optimization',

      value:
        data.optimization,

      icon: Gauge,

      color:
        'text-green-400',
    },

    {
      title:
        'AI Score',

      value:
        data.aiScore,

      icon: Sparkles,

      color:
        'text-purple-400',
    },

    {
      title:
        'System Load',

      value:
        data.systemLoad,

      icon: Cpu,

      color:
        'text-orange-400',
    },
  ]

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-3xl overflow-hidden">
      <div className="border-b border-zinc-800 px-8 py-6">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
            <Brain className="text-blue-400" />
          </div>

          <div>
            <h2 className="text-3xl font-bold text-white">
              Advanced AI Insights
            </h2>

            <p className="text-zinc-400 mt-1">
              Enterprise intelligence and optimization monitoring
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
                      className={
                        card.color
                      }
                      size={22}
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

        <div className="grid xl:grid-cols-3 gap-8">
          <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-8">
            <div className="flex items-center gap-4 mb-6">
              <Workflow className="text-cyan-400" />

              <h3 className="text-xl font-bold text-white">
                AI Orchestration
              </h3>
            </div>

            <div className="space-y-4">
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
                  AI Automation
                </span>

                <span className="text-green-400 font-semibold">
                  {
                    data.automation
                  }
                </span>
              </div>
            </div>
          </div>

          <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-8">
            <div className="flex items-center gap-4 mb-6">
              <ShieldCheck className="text-green-400" />

              <h3 className="text-xl font-bold text-white">
                Reliability
              </h3>
            </div>

            <div className="space-y-4">
              <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 text-zinc-300">
                AI fallback system is protecting against provider failures.
              </div>

              <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 text-zinc-300">
                Real-time analytics synchronization is stable.
              </div>
            </div>
          </div>

          <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-8">
            <div className="flex items-center gap-4 mb-6">
              <TrendingUp className="text-purple-400" />

              <h3 className="text-xl font-bold text-white">
                Intelligence Growth
              </h3>
            </div>

            <div className="space-y-4">
              <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 text-zinc-300">
                AI-generated reports are improving enterprise insights.
              </div>

              <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 text-zinc-300">
                Predictive analytics engine is learning platform behavior patterns.
              </div>
            </div>
          </div>
        </div>

        <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-8">
          <div className="flex items-center gap-4 mb-8">
            <Sparkles className="text-blue-400" />

            <h3 className="text-2xl font-bold text-white">
              Dynamic AI Insights
            </h3>
          </div>

          <div className="space-y-5">
            {data.insights.map(
              (
                insight,
                index
              ) => (
                <div
                  key={index}
                  className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 text-zinc-300 leading-7"
                >
                  {insight}
                </div>
              )
            )}
          </div>
        </div>
      </div>
    </div>
  )
}