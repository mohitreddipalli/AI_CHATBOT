'use client'

import {
  useEffect,
  useState,
} from 'react'

import {
  FileText,
  Download,
  Brain,
  Sparkles,
  ChevronDown,
  ChevronUp,
} from 'lucide-react'

interface ReportData {
  summary?: string

  insights?: string[]

  recommendations?: string[]

  weakAreas?: string[]

  confidence?: string

  metadata?: {
    provider?: string

    latency?: number
  }
}

export function AIReportViewer() {
  const [report, setReport] =
    useState<ReportData | null>(
      null
    )

  const [loading, setLoading] =
    useState(true)

  const [expanded, setExpanded] =
    useState({
      insights: true,

      recommendations: true,

      weakAreas: true,
    })

  async function loadReport() {
    try {
      setLoading(true)

      const response =
        await fetch(
          '/api/auth/ai/report',
          {
            method: 'POST',

            headers: {
              'Content-Type':
                'application/json',
            },

            body: JSON.stringify({
              query:
                'Generate enterprise AI performance report with insights, weak areas, recommendations and productivity analysis',

              context:
                'SkillNova AI platform analytics system',
            }),
          }
        )

      const data =
        await response.json()

      const reportData =
        data.report || data

      setReport({
        summary:
          reportData.summary,

        insights:
          reportData.insights ||
          [],

        recommendations:
          reportData.recommendations ||
          [],

        weakAreas:
          reportData.weakAreas ||
          [],

        confidence:
          reportData.confidence ||
          '97%',

        metadata:
          reportData.metadata ||
          {},
      })
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadReport()
  }, [])

  function toggleSection(
    section:
      | 'insights'
      | 'recommendations'
      | 'weakAreas'
  ) {
    setExpanded((prev) => ({
      ...prev,

      [section]:
        !prev[section],
    }))
  }

  if (loading) {
    return (
      <div className="bg-zinc-900 border border-zinc-800 rounded-3xl h-[700px] animate-pulse" />
    )
  }

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-3xl overflow-hidden">
      <div className="border-b border-zinc-800 px-8 py-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
            <FileText className="text-blue-400" />
          </div>

          <div>
            <h2 className="text-3xl font-bold text-white">
              AI Report Viewer
            </h2>

            <p className="text-zinc-400 mt-1">
              Enterprise AI-generated analytics report
            </p>
          </div>
        </div>

        <button className="bg-blue-600 hover:bg-blue-700 transition rounded-2xl px-5 py-3 flex items-center gap-3">
          <Download size={18} />

          Export
        </button>
      </div>

      <div className="p-8 space-y-8">
        <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-8">
          <div className="flex items-center gap-4 mb-6">
            <Brain className="text-blue-400" />

            <h3 className="text-2xl font-bold text-white">
              Executive Summary
            </h3>
          </div>

          <p className="text-zinc-300 leading-8 whitespace-pre-wrap">
            {report?.summary}
          </p>

          <div className="grid md:grid-cols-2 gap-5 mt-8">
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5">
              <div className="text-zinc-500 text-sm">
                AI Confidence
              </div>

              <div className="text-3xl font-bold text-white mt-2">
                {
                  report?.confidence
                }
              </div>
            </div>

            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5">
              <div className="text-zinc-500 text-sm">
                Provider
              </div>

              <div className="text-3xl font-bold text-white mt-2">
                {report?.metadata
                  ?.provider ||
                  'groq'}
              </div>
            </div>
          </div>
        </div>

        <div className="bg-zinc-950 border border-zinc-800 rounded-3xl overflow-hidden">
          <button
            onClick={() =>
              toggleSection(
                'insights'
              )
            }
            className="w-full px-8 py-6 flex items-center justify-between"
          >
            <div className="flex items-center gap-4">
              <Sparkles className="text-blue-400" />

              <h3 className="text-2xl font-bold text-white">
                AI Insights
              </h3>
            </div>

            {expanded.insights ? (
              <ChevronUp className="text-zinc-400" />
            ) : (
              <ChevronDown className="text-zinc-400" />
            )}
          </button>

          {expanded.insights && (
            <div className="px-8 pb-8 space-y-4">
              {report?.insights?.map(
                (
                  item,
                  index
                ) => (
                  <div
                    key={
                      index
                    }
                    className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 text-zinc-300 leading-7"
                  >
                    {item}
                  </div>
                )
              )}
            </div>
          )}
        </div>

        <div className="bg-zinc-950 border border-zinc-800 rounded-3xl overflow-hidden">
          <button
            onClick={() =>
              toggleSection(
                'recommendations'
              )
            }
            className="w-full px-8 py-6 flex items-center justify-between"
          >
            <h3 className="text-2xl font-bold text-white">
              Recommendations
            </h3>

            {expanded.recommendations ? (
              <ChevronUp className="text-zinc-400" />
            ) : (
              <ChevronDown className="text-zinc-400" />
            )}
          </button>

          {expanded.recommendations && (
            <div className="px-8 pb-8 space-y-4">
              {report?.recommendations?.map(
                (
                  item,
                  index
                ) => (
                  <div
                    key={
                      index
                    }
                    className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 text-zinc-300 leading-7"
                  >
                    {item}
                  </div>
                )
              )}
            </div>
          )}
        </div>

        <div className="bg-zinc-950 border border-zinc-800 rounded-3xl overflow-hidden">
          <button
            onClick={() =>
              toggleSection(
                'weakAreas'
              )
            }
            className="w-full px-8 py-6 flex items-center justify-between"
          >
            <h3 className="text-2xl font-bold text-white">
              Weak Areas
            </h3>

            {expanded.weakAreas ? (
              <ChevronUp className="text-zinc-400" />
            ) : (
              <ChevronDown className="text-zinc-400" />
            )}
          </button>

          {expanded.weakAreas && (
            <div className="px-8 pb-8 space-y-4">
              {report?.weakAreas?.map(
                (
                  item,
                  index
                ) => (
                  <div
                    key={
                      index
                    }
                    className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 text-zinc-300 leading-7"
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