'use client'

import {
  Brain,
  Cpu,
  Database,
  Sparkles,
  ShieldCheck,
  TrendingUp,
  Workflow,
} from 'lucide-react'

const timeline = [
  {
    title:
      'Multi-LLM Orchestration Engine',

    description:
      'Dynamic provider routing, fallback intelligence, latency tracking and AI optimization system.',

    icon: Cpu,

    status:
      'COMPLETED',
  },

  {
    title:
      'Advanced RAG Intelligence',

    description:
      'Hybrid vector search, metadata retrieval, contextual compression and semantic optimization.',

    icon: Database,

    status:
      'COMPLETED',
  },

  {
    title:
      'AI Analytics Engine',

    description:
      'Enterprise analytics generation with AI insights, productivity intelligence and risk analysis.',

    icon: TrendingUp,

    status:
      'COMPLETED',
  },

  {
    title:
      'Predictive Intelligence System',

    description:
      'AI forecasting, smart alerts, performance prediction and advanced recommendations.',

    icon: Brain,

    status:
      'COMPLETED',
  },

  {
    title:
      'Enterprise AI Infrastructure',

    description:
      'Production-grade orchestration, reliability monitoring and intelligent scaling architecture.',

    icon: ShieldCheck,

    status:
      'COMPLETED',
  },

  {
    title:
      'Real-Time AI Monitoring',

    description:
      'Live orchestration tracking, provider health monitoring and AI runtime analytics.',

    icon: Workflow,

    status:
      'COMPLETED',
  },
]

export function AISystemTimeline() {
  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-3xl overflow-hidden">
      <div className="border-b border-zinc-800 px-8 py-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-3xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
            <Sparkles className="text-blue-400" />
          </div>

          <div>
            <h2 className="text-4xl font-bold text-white">
              AI System Evolution
            </h2>

            <p className="text-zinc-400 mt-2">
              Production-grade SkillNova AI intelligence architecture
            </p>
          </div>
        </div>
      </div>

      <div className="p-10">
        <div className="relative">
          <div className="absolute left-7 top-0 bottom-0 w-[2px] bg-zinc-800" />

          <div className="space-y-10">
            {timeline.map(
              (
                item,
                index
              ) => {
                const Icon =
                  item.icon

                return (
                  <div
                    key={index}
                    className="relative flex gap-8"
                  >
                    <div className="relative z-10 w-14 h-14 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center shrink-0">
                      <Icon className="text-blue-400" />
                    </div>

                    <div className="flex-1 bg-zinc-950 border border-zinc-800 rounded-3xl p-8">
                      <div className="flex items-center justify-between gap-6 flex-wrap">
                        <h3 className="text-2xl font-bold text-white">
                          {
                            item.title
                          }
                        </h3>

                        <div className="bg-green-500/10 border border-green-500/20 rounded-2xl px-5 py-2 text-green-400 font-semibold">
                          {
                            item.status
                          }
                        </div>
                      </div>

                      <p className="text-zinc-400 leading-8 mt-5 text-lg">
                        {
                          item.description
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
    </div>
  )
}