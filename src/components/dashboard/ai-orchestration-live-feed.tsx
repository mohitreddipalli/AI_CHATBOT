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
} from 'lucide-react'

interface FeedItem {
  title: string

  status: string

  time: string

  icon: any

  color: string
}

export function AIOrchestrationLiveFeed() {
  const [feed, setFeed] =
    useState<FeedItem[]>(
      []
    )

  useEffect(() => {
    function generateFeed() {
      const items: FeedItem[] =
        [
          {
            title:
              'Groq provider processed AI request',

            status:
              'SUCCESS',

            time:
              new Date().toLocaleTimeString(),

            icon: Cpu,

            color:
              'text-blue-400',
          },

          {
            title:
              'Hybrid RAG retrieval completed',

            status:
              'OPTIMIZED',

            time:
              new Date().toLocaleTimeString(),

            icon: Database,

            color:
              'text-orange-400',
          },

          {
            title:
              'Predictive analytics generated insights',

            status:
              'ACTIVE',

            time:
              new Date().toLocaleTimeString(),

            icon: Brain,

            color:
              'text-purple-400',
          },

          {
            title:
              'Fallback recovery monitoring stable',

            status:
              'HEALTHY',

            time:
              new Date().toLocaleTimeString(),

            icon: ShieldCheck,

            color:
              'text-green-400',
          },

          {
            title:
              'Real-time orchestration telemetry updated',

            status:
              'LIVE',

            time:
              new Date().toLocaleTimeString(),

            icon: Activity,

            color:
              'text-cyan-400',
          },

          {
            title:
              'Enterprise AI intelligence synchronized',

            status:
              'RUNNING',

            time:
              new Date().toLocaleTimeString(),

            icon: Sparkles,

            color:
              'text-pink-400',
          },
        ]

      setFeed(items)
    }

    generateFeed()

    const interval =
      setInterval(
        generateFeed,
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
          <div className="w-16 h-16 rounded-3xl bg-green-500/10 border border-green-500/20 flex items-center justify-center">
            <Activity className="text-green-400" />
          </div>

          <div>
            <h2 className="text-4xl font-bold text-white">
              AI Orchestration Live Feed
            </h2>

            <p className="text-zinc-400 mt-2">
              Real-time AI engine execution, orchestration and infrastructure telemetry
            </p>
          </div>
        </div>
      </div>

      <div className="p-8">
        <div className="space-y-5">
          {feed.map(
            (
              item,
              index
            ) => {
              const Icon =
                item.icon

              return (
                <div
                  key={index}
                  className="bg-zinc-950 border border-zinc-800 rounded-3xl p-6 flex items-center justify-between gap-6 hover:border-green-500/20 transition-all duration-300"
                >
                  <div className="flex items-center gap-5">
                    <div className="w-14 h-14 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center">
                      <Icon
                        className={
                          item.color
                        }
                      />
                    </div>

                    <div>
                      <div className="text-white font-semibold text-lg">
                        {
                          item.title
                        }
                      </div>

                      <div className="text-zinc-500 mt-1">
                        {
                          item.time
                        }
                      </div>
                    </div>
                  </div>

                  <div className="bg-green-500/10 border border-green-500/20 rounded-2xl px-5 py-2 text-green-400 font-semibold whitespace-nowrap">
                    {
                      item.status
                    }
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