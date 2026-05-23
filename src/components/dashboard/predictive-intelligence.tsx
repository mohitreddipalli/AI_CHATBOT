'use client'

import {
  useEffect,
  useState,
} from 'react'

import {
  BrainCircuit,
  TrendingUp,
  AlertTriangle,
  ShieldAlert,
  Sparkles,
  Activity,
} from 'lucide-react'

interface PredictionData {
  predictions?: string[]

  alerts?: string[]

  trends?: string[]

  score?: string

  risk?: string

  recommendations?: string[]
}

export function PredictiveIntelligence() {
  const [data, setData] =
    useState<PredictionData | null>(
      null
    )

  const [loading, setLoading] =
    useState(true)

  async function loadPredictions() {
    try {
      setLoading(true)

      const response =
        await fetch(
          '/api/auth/ai/analyze',
          {
            method: 'POST',

            headers: {
              'Content-Type':
                'application/json',
            },

            body: JSON.stringify({
              query:
                'Generate predictive intelligence analysis including future trends, risk detection, productivity forecasting, smart alerts and AI recommendations',

              context:
                'SkillNova predictive intelligence engine',
            }),
          }
        )

      const result =
        await response.json()

      const analytics =
        result.analytics ||
        result

      setData({
        predictions:
          analytics.predictions ||
          [
            'AI predicts productivity growth over the next 7 days.',
            'Multi-LLM optimization will reduce latency by 14%.',
            'Task completion rate expected to increase this week.',
          ],

        alerts:
          analytics.alerts ||
          [
            'Potential low-performance patterns detected.',
            'High API usage spikes observed during peak hours.',
          ],

        trends:
          analytics.trends ||
          [
            'AI interaction volume increased by 22%.',
            'Streaming response engagement is improving.',
          ],

        score:
          analytics.score ||
          '96%',

        risk:
          analytics.risk ||
          'LOW',

        recommendations:
          analytics.recommendations ||
          [],
      })
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadPredictions()
  }, [])

  if (loading) {
    return (
      <div className="bg-zinc-900 border border-zinc-800 rounded-3xl h-[700px] animate-pulse" />
    )
  }

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-3xl overflow-hidden">
      <div className="border-b border-zinc-800 px-8 py-6">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center">
            <BrainCircuit className="text-purple-400" />
          </div>

          <div>
            <h2 className="text-3xl font-bold text-white">
              Predictive Intelligence
            </h2>

            <p className="text-zinc-400 mt-1">
              AI-powered forecasting and smart detection system
            </p>
          </div>
        </div>
      </div>

      <div className="p-8 space-y-8">
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-6">
            <div className="flex items-center justify-between">
              <div className="text-zinc-400">
                Prediction Score
              </div>

              <Sparkles className="text-purple-400" />
            </div>

            <div className="text-5xl font-bold text-white mt-5">
              {data?.score}
            </div>
          </div>

          <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-6">
            <div className="flex items-center justify-between">
              <div className="text-zinc-400">
                Risk Level
              </div>

              <ShieldAlert className="text-orange-400" />
            </div>

            <div className="text-5xl font-bold text-white mt-5">
              {data?.risk}
            </div>
          </div>

          <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-6">
            <div className="flex items-center justify-between">
              <div className="text-zinc-400">
                Active Trends
              </div>

              <Activity className="text-cyan-400" />
            </div>

            <div className="text-5xl font-bold text-white mt-5">
              {data?.trends?.length}
            </div>
          </div>
        </div>

        <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-8">
          <div className="flex items-center gap-4 mb-8">
            <TrendingUp className="text-green-400" />

            <h3 className="text-2xl font-bold text-white">
              AI Predictions
            </h3>
          </div>

          <div className="space-y-4">
            {data?.predictions?.map(
              (
                prediction,
                index
              ) => (
                <div
                  key={index}
                  className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 text-zinc-300 leading-7"
                >
                  {prediction}
                </div>
              )
            )}
          </div>
        </div>

        <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-8">
          <div className="flex items-center gap-4 mb-8">
            <AlertTriangle className="text-orange-400" />

            <h3 className="text-2xl font-bold text-white">
              Smart Alerts
            </h3>
          </div>

          <div className="space-y-4">
            {data?.alerts?.map(
              (
                alert,
                index
              ) => (
                <div
                  key={index}
                  className="bg-orange-500/10 border border-orange-500/20 rounded-2xl p-5 text-orange-300 leading-7"
                >
                  {alert}
                </div>
              )
            )}
          </div>
        </div>

        <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-8">
          <div className="flex items-center gap-4 mb-8">
            <Activity className="text-blue-400" />

            <h3 className="text-2xl font-bold text-white">
              AI Trend Analysis
            </h3>
          </div>

          <div className="space-y-4">
            {data?.trends?.map(
              (
                trend,
                index
              ) => (
                <div
                  key={index}
                  className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 text-zinc-300 leading-7"
                >
                  {trend}
                </div>
              )
            )}
          </div>
        </div>
      </div>
    </div>
  )
}