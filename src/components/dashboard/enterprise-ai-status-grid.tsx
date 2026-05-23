'use client'

import {
  useEffect,
  useState,
} from 'react'

import {
  Brain,
  Cpu,
  Database,
  ShieldCheck,
  Sparkles,
  Workflow,
  Activity,
  Server,
} from 'lucide-react'

interface StatusCard {
  title: string

  status: string

  description: string

  icon: any

  color: string
}

export function EnterpriseAIStatusGrid() {
  const [
    statuses,
    setStatuses,
  ] = useState<
    StatusCard[]
  >([])

  useEffect(() => {
    function generateStatuses() {
      setStatuses([
        {
          title:
            'Multi-LLM Engine',

          status:
            'ACTIVE',

          description:
            'Dynamic orchestration and intelligent fallback routing operational.',

          icon: Cpu,

          color:
            'text-blue-400',
        },

        {
          title:
            'RAG Intelligence',

          status:
            'OPTIMIZED',

          description:
            'Hybrid semantic retrieval and contextual compression enabled.',

          icon: Database,

          color:
            'text-orange-400',
        },

        {
          title:
            'AI Analytics',

          status:
            'RUNNING',

          description:
            'Predictive insights and productivity intelligence processing live data.',

          icon: Brain,

          color:
            'text-purple-400',
        },

        {
          title:
            'Infrastructure',

          status:
            'HEALTHY',

          description:
            'Enterprise AI infrastructure operating with stable performance.',

          icon: Server,

          color:
            'text-green-400',
        },

        {
          title:
            'AI Reliability',

          status:
            'SECURED',

          description:
            'Fallback recovery and provider protection systems active.',

          icon: ShieldCheck,

          color:
            'text-cyan-400',
        },

        {
          title:
            'Workflow Automation',

          status:
            'ENABLED',

          description:
            'AI automation and intelligent workflow orchestration enabled.',

          icon: Workflow,

          color:
            'text-pink-400',
        },

        {
          title:
            'Live Monitoring',

          status:
            'TRACKING',

          description:
            'Real-time AI telemetry and orchestration analytics active.',

          icon: Activity,

          color:
            'text-yellow-400',
        },

        {
          title:
            'AI Intelligence Layer',

          status:
            'ADVANCED',

          description:
            'Enterprise-grade AI reasoning and adaptive intelligence operational.',

          icon: Sparkles,

          color:
            'text-indigo-400',
        },
      ])
    }

    generateStatuses()

    const interval =
      setInterval(
        generateStatuses,
        6000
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
              Enterprise AI Status Grid
            </h2>

            <p className="text-zinc-400 mt-2">
              Real-time operational intelligence across the SkillNova AI platform
            </p>
          </div>
        </div>
      </div>

      <div className="p-8">
        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">
          {statuses.map(
            (
              item,
              index
            ) => {
              const Icon =
                item.icon

              return (
                <div
                  key={index}
                  className="bg-zinc-950 border border-zinc-800 rounded-3xl p-6 hover:border-blue-500/30 transition-all duration-300"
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
                    <h3 className="text-xl font-bold text-white">
                      {
                        item.title
                      }
                    </h3>

                    <p className="text-zinc-400 leading-7 text-sm">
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
  )
}