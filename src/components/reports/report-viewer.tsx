'use client'

import { useEffect, useState } from 'react'
import {
  AlertTriangle,
  Brain,
  ChevronDown,
  ChevronUp,
  FileText,
  ShieldAlert,
} from 'lucide-react'

interface ReportData {
  summary?: string

  confidence?: string

  riskLevel?: string

  report?: {
    overview?: string

    keyInsights?: string[]

    weakAreas?: string[]

    recommendations?: string[]
  }

  metadata?: {
    provider?: string
  }
}

export function ReportViewer() {
  const [data, setData] =
    useState<ReportData | null>(null)

  const [loading, setLoading] =
    useState(true)

  const [expanded, setExpanded] =
    useState<string | null>('overview')

  async function loadReport() {
    try {
      setLoading(true)

      const res = await fetch(
        '/api/auth/ai/report',
        {
          method: 'POST',

          headers: {
            'Content-Type':
              'application/json',
          },

          body: JSON.stringify({
            query:
              'Generate full AI productivity report',

            context:
              'SkillNova platform analytics',
          }),
        }
      )

      const result = await res.json()

      setData(result)
    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadReport()
  }, [])

  function toggle(section: string) {
    setExpanded((prev) =>
      prev === section ? null : section
    )
  }

  if (loading) {
    return (
      <div className="space-y-6">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="bg-zinc-900 border border-zinc-800 rounded-3xl h-40 animate-pulse"
          />
        ))}
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold flex items-center gap-3">
              <FileText size={28} />
              AI Report Viewer
            </h1>

            <p className="text-zinc-400 mt-2">
              AI-generated analytics report
            </p>
          </div>

          <button className="bg-blue-600 hover:bg-blue-700 transition px-5 py-3 rounded-2xl">
            Export Report
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          <div className="bg-zinc-800 rounded-2xl p-5">
            <div className="flex items-center gap-3 mb-3">
              <Brain size={18} />

              <span>Confidence</span>
            </div>

            <h2 className="text-3xl font-bold">
              {data?.confidence}
            </h2>
          </div>

          <div className="bg-zinc-800 rounded-2xl p-5">
            <div className="flex items-center gap-3 mb-3">
              <ShieldAlert size={18} />

              <span>Risk Level</span>
            </div>

            <h2 className="text-3xl font-bold capitalize">
              {data?.riskLevel}
            </h2>
          </div>

          <div className="bg-zinc-800 rounded-2xl p-5">
            <div className="flex items-center gap-3 mb-3">
              <AlertTriangle size={18} />

              <span>Provider</span>
            </div>

            <h2 className="text-2xl font-bold capitalize">
              {data?.metadata?.provider}
            </h2>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div className="bg-zinc-900 border border-zinc-800 rounded-3xl overflow-hidden">
          <button
            onClick={() =>
              toggle('overview')
            }
            className="w-full flex items-center justify-between p-6"
          >
            <h2 className="text-xl font-semibold">
              Overview
            </h2>

            {expanded === 'overview' ? (
              <ChevronUp />
            ) : (
              <ChevronDown />
            )}
          </button>

          {expanded === 'overview' && (
            <div className="px-6 pb-6 text-zinc-300 leading-8">
              {
                data?.report
                  ?.overview
              }
            </div>
          )}
        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded-3xl overflow-hidden">
          <button
            onClick={() =>
              toggle('insights')
            }
            className="w-full flex items-center justify-between p-6"
          >
            <h2 className="text-xl font-semibold">
              Key Insights
            </h2>

            {expanded === 'insights' ? (
              <ChevronUp />
            ) : (
              <ChevronDown />
            )}
          </button>

          {expanded === 'insights' && (
            <div className="px-6 pb-6 space-y-3">
              {data?.report?.keyInsights?.map(
                (item, index) => (
                  <div
                    key={index}
                    className="bg-zinc-800 rounded-2xl p-4"
                  >
                    {item}
                  </div>
                )
              )}
            </div>
          )}
        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded-3xl overflow-hidden">
          <button
            onClick={() =>
              toggle('weak')
            }
            className="w-full flex items-center justify-between p-6"
          >
            <h2 className="text-xl font-semibold">
              Weak Areas
            </h2>

            {expanded === 'weak' ? (
              <ChevronUp />
            ) : (
              <ChevronDown />
            )}
          </button>

          {expanded === 'weak' && (
            <div className="px-6 pb-6 space-y-3">
              {data?.report?.weakAreas?.map(
                (item, index) => (
                  <div
                    key={index}
                    className="bg-zinc-800 rounded-2xl p-4"
                  >
                    {item}
                  </div>
                )
              )}
            </div>
          )}
        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded-3xl overflow-hidden">
          <button
            onClick={() =>
              toggle('recommendations')
            }
            className="w-full flex items-center justify-between p-6"
          >
            <h2 className="text-xl font-semibold">
              Recommendations
            </h2>

            {expanded ===
            'recommendations' ? (
              <ChevronUp />
            ) : (
              <ChevronDown />
            )}
          </button>

          {expanded ===
            'recommendations' && (
            <div className="px-6 pb-6 space-y-3">
              {data?.report?.recommendations?.map(
                (item, index) => (
                  <div
                    key={index}
                    className="bg-zinc-800 rounded-2xl p-4"
                  >
                    {item}
                  </div>
                )
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}