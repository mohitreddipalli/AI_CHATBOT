'use client'

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from 'recharts'

import {
  Activity,
  Brain,
  Cpu,
  ShieldAlert,
} from 'lucide-react'

import {
  useEffect,
  useState,
} from 'react'

interface AnalyticsData {
  system: {
    activeModel: string
    status: string
  }

  metrics: {
    confidence: number
    productivity: number
    tasksCompleted: number
    latency: number
    tokenUsage: number
    riskLevel: string
  }

  charts: {
    productivityTrend: number[]
    confidenceTrend: number[]
  }

  insights: string[]
}

export default function AnalyticsPage() {
  const [analytics, setAnalytics] =
    useState<AnalyticsData | null>(
      null
    )

  async function loadAnalytics() {
    try {
      const res = await fetch(
        '/api/auth/ai/analytics'
      )

      const data =
        await res.json()

      setAnalytics(data)
    } catch (error) {
      console.error(error)
    }
  }

  useEffect(() => {
    loadAnalytics()

    const interval =
      setInterval(
        loadAnalytics,
        5000
      )

    return () =>
      clearInterval(interval)
  }, [])

  const productivityData =
    analytics?.charts
      ?.productivityTrend?.map(
        (
          value,
          index
        ) => ({
          day: `T${index + 1}`,
          value,
        })
      ) || []

  const confidenceData =
    analytics?.charts
      ?.confidenceTrend?.map(
        (
          value,
          index
        ) => ({
          day: `C${index + 1}`,
          value,
        })
      ) || []

  return (
    <div className="min-h-screen bg-black text-white p-10">
      <div className="max-w-7xl mx-auto">
        <div className="mb-10">
          <h1 className="text-5xl font-bold flex items-center gap-4">
            <Brain size={42} />
            AI Analytics
          </h1>

          <p className="text-zinc-400 mt-4">
            Real-time GenAI system intelligence dashboard
          </p>
        </div>

        <div className="grid lg:grid-cols-4 gap-6 mb-10">
          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-zinc-400">
                  AI Confidence
                </div>

                <div className="text-4xl font-bold mt-3">
                  {
                    analytics
                      ?.metrics
                      ?.confidence
                  }
                  %
                </div>
              </div>

              <Brain className="text-blue-400" />
            </div>
          </div>

          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-zinc-400">
                  Productivity
                </div>

                <div className="text-4xl font-bold mt-3">
                  {
                    analytics
                      ?.metrics
                      ?.productivity
                  }
                  %
                </div>
              </div>

              <Activity className="text-green-400" />
            </div>
          </div>

          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-zinc-400">
                  Active Model
                </div>

                <div className="text-3xl font-bold mt-3 capitalize">
                  {
                    analytics
                      ?.system
                      ?.activeModel
                  }
                </div>
              </div>

              <Cpu className="text-yellow-400" />
            </div>
          </div>

          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-zinc-400">
                  Risk Level
                </div>

                <div className="text-3xl font-bold mt-3 capitalize">
                  {
                    analytics
                      ?.metrics
                      ?.riskLevel
                  }
                </div>
              </div>

              <ShieldAlert className="text-red-400" />
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-10">
          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8">
            <h2 className="text-2xl font-bold mb-8">
              Productivity Trend
            </h2>

            <div className="h-[320px]">
              <ResponsiveContainer
                width="100%"
                height="100%"
              >
                <LineChart
                  data={
                    productivityData
                  }
                >
                  <CartesianGrid stroke="#27272a" />

                  <XAxis dataKey="day" />

                  <YAxis />

                  <Tooltip />

                  <Line
                    type="monotone"
                    dataKey="value"
                    stroke="#3b82f6"
                    strokeWidth={3}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8">
            <h2 className="text-2xl font-bold mb-8">
              Confidence Trend
            </h2>

            <div className="h-[320px]">
              <ResponsiveContainer
                width="100%"
                height="100%"
              >
                <LineChart
                  data={
                    confidenceData
                  }
                >
                  <CartesianGrid stroke="#27272a" />

                  <XAxis dataKey="day" />

                  <YAxis />

                  <Tooltip />

                  <Line
                    type="monotone"
                    dataKey="value"
                    stroke="#22c55e"
                    strokeWidth={3}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8">
          <h2 className="text-3xl font-bold mb-6">
            AI Insights
          </h2>

          <div className="space-y-4">
            {analytics?.insights?.map(
              (
                insight,
                index
              ) => (
                <div
                  key={index}
                  className="bg-zinc-800 rounded-2xl p-5"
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