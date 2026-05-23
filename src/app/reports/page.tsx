'use client'

import {
  FileText,
  Download,
  Brain,
  ShieldAlert,
  Activity,
} from 'lucide-react'

import {
  useEffect,
  useState,
} from 'react'

interface Report {
  id: number

  title: string

  status: string

  createdAt: string

  riskLevel: string

  productivity: number
}

export default function ReportsPage() {
  const [reports, setReports] =
    useState<Report[]>([])

  async function loadReports() {
    try {
      const generatedReports =
        Array.from({
          length: 6,
        }).map((_, index) => ({
          id: index + 1,

          title: `AI Productivity Report #${
            index + 1
          }`,

          status: 'generated',

          createdAt:
            new Date().toLocaleDateString(),

          riskLevel:
            ['low', 'medium'][
              Math.floor(
                Math.random() * 2
              )
            ],

          productivity:
            Math.floor(
              Math.random() * 30
            ) + 70,
        }))

      setReports(
        generatedReports
      )
    } catch (error) {
      console.error(error)
    }
  }

  useEffect(() => {
    loadReports()
  }, [])

  return (
    <div className="min-h-screen bg-black text-white p-10">
      <div className="max-w-7xl mx-auto">
        <div className="mb-10">
          <h1 className="text-5xl font-bold flex items-center gap-4">
            <FileText size={42} />
            AI Reports
          </h1>

          <p className="text-zinc-400 mt-4">
            AI-generated productivity and analytics reports
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mb-10">
          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-7">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-zinc-400">
                  Generated Reports
                </div>

                <div className="text-4xl font-bold mt-3">
                  {
                    reports.length
                  }
                </div>
              </div>

              <FileText className="text-blue-400" />
            </div>
          </div>

          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-7">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-zinc-400">
                  AI Analytics
                </div>

                <div className="text-4xl font-bold mt-3">
                  Active
                </div>
              </div>

              <Brain className="text-green-400" />
            </div>
          </div>

          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-7">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-zinc-400">
                  Risk Monitoring
                </div>

                <div className="text-4xl font-bold mt-3">
                  Enabled
                </div>
              </div>

              <ShieldAlert className="text-red-400" />
            </div>
          </div>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded-3xl overflow-hidden">
          <div className="p-8 border-b border-zinc-800">
            <h2 className="text-3xl font-bold">
              Generated Reports
            </h2>
          </div>

          <div className="divide-y divide-zinc-800">
            {reports.map(
              (report) => (
                <div
                  key={report.id}
                  className="p-8 flex items-center justify-between hover:bg-zinc-800/40 transition"
                >
                  <div>
                    <h3 className="text-xl font-semibold">
                      {report.title}
                    </h3>

                    <div className="flex items-center gap-6 mt-3 text-zinc-400">
                      <span>
                        {report.createdAt}
                      </span>

                      <span className="capitalize">
                        Risk:{' '}
                        {
                          report.riskLevel
                        }
                      </span>

                      <span>
                        Productivity:{' '}
                        {
                          report.productivity
                        }
                        %
                      </span>
                    </div>
                  </div>

                  <button className="bg-blue-600 hover:bg-blue-700 transition px-5 py-3 rounded-2xl flex items-center gap-3">
                    <Download size={18} />
                    Download
                  </button>
                </div>
              )
            )}
          </div>
        </div>

        <div className="mt-10 bg-zinc-900 border border-zinc-800 rounded-3xl p-8">
          <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
            <Activity />
            AI Report Insights
          </h2>

          <div className="grid lg:grid-cols-2 gap-6">
            <div className="bg-zinc-800 rounded-2xl p-6">
              AI identified productivity improvement opportunities across workflow execution.
            </div>

            <div className="bg-zinc-800 rounded-2xl p-6">
              Risk analysis detected minor performance inconsistencies requiring monitoring.
            </div>

            <div className="bg-zinc-800 rounded-2xl p-6">
              Multi-LLM orchestration improved report generation latency.
            </div>

            <div className="bg-zinc-800 rounded-2xl p-6">
              AI analytics engine generated structured recommendations successfully.
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}