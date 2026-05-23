'use client'

import {
  Activity,
  AlertTriangle,
  Brain,
  CheckCircle2,
  Cpu,
  TrendingUp,
} from 'lucide-react'

import {
  useEffect,
  useState,
} from 'react'

import { useAIStore } from '@/store/ai-store'

export function AnalyticsCards() {
  const {
    analytics,
    updateAnalytics,
  } = useAIStore()

  const [loading, setLoading] =
    useState(false)

  useEffect(() => {
    async function loadAnalytics() {
      try {
        setLoading(true)

        const res = await fetch(
          '/api/auth/ai/analytics'
        )

        const data =
          await res.json()

       updateAnalytics({
            confidence:
              data.confidence || 0,

            productivity:
              data.productivity || 0,

            tasksCompleted:
              data.tasksCompleted || 0,

            riskLevel:
              data.riskLevel || 'low',

            activeModel:
              data.activeModel ||
              'groq',
          }) 
      } catch (error) {
        console.error(
          'Analytics fetch failed',
          error
        )
      } finally {
        setLoading(false)
      }
    }

    loadAnalytics()

    const interval =
      setInterval(
        loadAnalytics,
        5000
      )

    return () =>
      clearInterval(interval)
  }, [updateAnalytics])

  const cards = [
    {
      title: 'AI Confidence',
      value: `${analytics.confidence}%`,
      icon: Brain,
      description:
        'AI response reliability',
    },

    {
      title: 'Tasks Completed',
      value:
        analytics.tasksCompleted,
      icon: CheckCircle2,
      description:
        'AI processed tasks',
    },

    {
      title: 'Productivity',
      value: `${analytics.productivity}%`,
      icon: TrendingUp,
      description:
        'Performance score',
    },

    {
      title: 'Risk Alerts',
      value:
        analytics.riskLevel,
      icon: AlertTriangle,
      description:
        'Detected risk status',
    },

    {
      title: 'Active Provider',
      value:
        analytics.activeModel ||
        'groq',
      icon: Cpu,
      description:
        'Current LLM model',
    },

    {
      title: 'System Status',
      value: loading
        ? 'Syncing'
        : 'Online',
      icon: Activity,
      description:
        'Live AI engine status',
    },
  ]

  return (
    <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-6">
      {cards.map(
        (
          {
            title,
            value,
            icon: Icon,
            description,
          },
          index
        ) => (
          <div
            key={index}
            className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 transition hover:border-blue-500 hover:shadow-xl hover:shadow-blue-500/10"
          >
            <div className="flex items-center justify-between mb-5">
              <div>
                <div className="text-zinc-400 text-sm">
                  {title}
                </div>

                <div className="text-zinc-500 text-xs mt-1">
                  {description}
                </div>
              </div>

              <div className="bg-zinc-800 p-3 rounded-2xl">
                <Icon
                  size={22}
                  className="text-blue-400"
                />
              </div>
            </div>

            <div className="text-4xl font-bold capitalize">
              {value}
            </div>

            <div className="mt-5 h-2 bg-zinc-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-blue-500 rounded-full transition-all duration-700"
                style={{
                  width: `${
                    typeof value ===
                      'string' &&
                    value.includes('%')
                      ? Number(
                          value.replace(
                            '%',
                            ''
                          )
                        )
                      : 80
                  }%`,
                }}
              />
            </div>
          </div>
        )
      )}
    </div>
  )
}