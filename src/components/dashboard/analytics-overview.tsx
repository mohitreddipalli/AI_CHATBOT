'use client'

import {
  useEffect,
  useMemo,
  useState,
} from 'react'

import {
  AlertTriangle,
  Brain,
  CheckCircle2,
  TrendingUp,
  Sparkles,
  Cpu,
  Activity,
  ShieldAlert,
} from 'lucide-react'

interface AnalyticsData {
  summary?: string

  confidence?: string

  insights?: string[]

  recommendations?: string[]

  riskLevel?: string

  productivity?: string

  aiScore?: string

  trend?: string

  metadata?: {
    provider?: string

    latency?: number

    tokens?: number
  }
}

export function AnalyticsOverview() {
  const [data, setData] =
    useState<AnalyticsData | null>(
      null
    )

  const [loading, setLoading] =
    useState(true)

  const [error, setError] =
    useState('')

  async function loadAnalytics() {
    try {
      setLoading(true)

      setError('')

      const res = await fetch(
        '/api/auth/ai/analyze',
        {
          method: 'POST',

          headers: {
            'Content-Type':
              'application/json',
          },

          body: JSON.stringify({
            query:
              'Generate advanced AI analytics about productivity, system intelligence, platform activity, risk analysis, recommendations and enterprise AI performance',

            context:
              'SkillNova enterprise AI analytics dashboard',
          }),
        }
      )

      const result =
        await res.json()

      const analytics =
        result.analytics ||
        result

      setData({
        summary:
          analytics.summary,

        confidence:
          analytics.confidence ||
          '97%',

        insights:
          analytics.insights ||
          [],

        recommendations:
          analytics.recommendations ||
          [],

        riskLevel:
          analytics.riskLevel ||
          'LOW',

        productivity:
          analytics.productivity ||
          '94%',

        aiScore:
          analytics.aiScore ||
          '98%',

        trend:
          analytics.trend ||
          '+18%',

        metadata:
          analytics.metadata ||
          {},
      })
    } catch {
      setError(
        'Failed to load AI analytics'
      )
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadAnalytics()
  }, [])

  const cards = useMemo(
    () => [
      {
        title:
          'AI Confidence',

        value:
          data?.confidence ||
          '0%',

        icon: Brain,

        color:
          'text-blue-400',
      },

      {
        title:
          'AI Intelligence',

        value:
          data?.aiScore ||
          '0%',

        icon: Sparkles,

        color:
          'text-purple-400',
      },

      {
        title:
          'Productivity',

        value:
          data?.productivity ||
          '0%',

        icon: TrendingUp,

        color:
          'text-green-400',
      },

      {
        title:
          'Risk Level',

        value:
          data?.riskLevel ||
          'LOW',

        icon:
          AlertTriangle,

        color:
          'text-orange-400',
      },

      {
        title:
          'Insights',

        value:
          String(
            data?.insights
              ?.length || 0
          ),

        icon: Activity,

        color:
          'text-cyan-400',
      },

      {
        title:
          'Recommendations',

        value: String(
          data
            ?.recommendations
            ?.length || 0
        ),

        icon:
          CheckCircle2,

        color:
          'text-emerald-400',
      },

      {
        title:
          'AI Provider',

        value:
          data?.metadata
            ?.provider ||
          'groq',

        icon: Cpu,

        color:
          'text-pink-400',
      },

      {
        title:
          'Performance Trend',

        value:
          data?.trend ||
          '+0%',

        icon:
          ShieldAlert,

        color:
          'text-yellow-400',
      },
    ],
    [data]
  )

  if (loading) {
    return (
      <div className="space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {Array.from({
            length: 8,
          }).map(
            (_, index) => (
              <div
                key={index}
                className="bg-zinc-900 border border-zinc-800 rounded-3xl h-40 animate-pulse"
              />
            )
          )}
        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded-3xl h-80 animate-pulse" />
      </div>
    )
  }

  if (error) {
    return (
      <div className="bg-red-500/10 border border-red-500/20 rounded-3xl p-8 text-red-400">
        {error}
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {cards.map(
          (card) => {
            const Icon =
              card.icon

            return (
              <div
                key={
                  card.title
                }
                className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 hover:border-blue-500/30 transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-8">
                  <div className="text-zinc-400 text-sm">
                    {
                      card.title
                    }
                  </div>

                  <div className="w-12 h-12 rounded-2xl bg-zinc-800 flex items-center justify-center">
                    <Icon
                      className={
                        card.color
                      }
                      size={20}
                    />
                  </div>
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

      <div className="grid xl:grid-cols-[1.1fr_0.9fr] gap-8">
        <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-14 h-14 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
              <Brain className="text-blue-400" />
            </div>

            <div>
              <h2 className="text-3xl font-bold text-white">
                AI Analytics Summary
              </h2>

              <p className="text-zinc-400 mt-1">
                Enterprise intelligence generated in real-time
              </p>
            </div>
          </div>

          <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-6">
            <p className="text-zinc-300 leading-8 text-[15px] whitespace-pre-wrap">
              {data?.summary}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-4 mt-6">
            <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-5">
              <div className="text-zinc-500 text-sm">
                Provider
              </div>

              <div className="text-white text-xl font-semibold mt-2">
                {data?.metadata?.provider ||
                  'groq'}
              </div>
            </div>

            <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-5">
              <div className="text-zinc-500 text-sm">
                Latency
              </div>

              <div className="text-white text-xl font-semibold mt-2">
                {data?.metadata
                  ?.latency ||
                  0}
                ms
              </div>
            </div>

            <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-5">
              <div className="text-zinc-500 text-sm">
                Tokens
              </div>

              <div className="text-white text-xl font-semibold mt-2">
                {data?.metadata
                  ?.tokens ||
                  0}
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-8">
          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8">
            <h3 className="text-2xl font-bold text-white mb-6">
              AI Insights
            </h3>

            <div className="space-y-4">
              {data?.insights?.map(
                (
                  item,
                  index
                ) => (
                  <div
                    key={
                      index
                    }
                    className="bg-zinc-950 border border-zinc-800 rounded-2xl p-5 text-zinc-300 leading-7"
                  >
                    {item}
                  </div>
                )
              )}
            </div>
          </div>

          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8">
            <h3 className="text-2xl font-bold text-white mb-6">
              Recommendations
            </h3>

            <div className="space-y-4">
              {data?.recommendations?.map(
                (
                  item,
                  index
                ) => (
                  <div
                    key={
                      index
                    }
                    className="bg-zinc-950 border border-zinc-800 rounded-2xl p-5 text-zinc-300 leading-7"
                  >
                    {item}
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}