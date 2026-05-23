'use client'

import { AIChat } from '@/components/chat/ai-chat'

import { useAIStore } from '@/store/ai-store'

import {
  Sparkles,
  Cpu,
  ShieldCheck,
  Activity,
  BrainCircuit,
  BarChart3,
} from 'lucide-react'

export default function DashboardPage() {
  const { analytics } =
    useAIStore()

  const providers = [
    'Groq',
    'Gemini',
    'DeepSeek',
    'OpenAI',
  ]

  const features = [
    'Multi-LLM orchestration',
    'AI analytics',
    'Real-time streaming',
    'Structured reports',
    'Smart recommendations',
    'Enterprise memory engine',
  ]

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="max-w-[1600px] mx-auto px-4 py-6 lg:px-8 lg:py-8">
        <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-6 mb-8">
          <div>
            <div className="flex items-center gap-4 mb-3">
              <div className="bg-blue-500/10 border border-blue-500/20 p-4 rounded-3xl shadow-lg shadow-blue-500/10">
                <Sparkles className="text-blue-400 w-7 h-7" />
              </div>

              <div>
                <h1 className="text-4xl lg:text-5xl font-bold tracking-tight">
                  SkillNova AI
                </h1>

                <p className="text-zinc-400 mt-2 text-sm lg:text-base">
                  Enterprise-grade autonomous AI intelligence platform
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-4">
            <div className="bg-zinc-900 border border-zinc-800 rounded-3xl px-5 py-4 flex items-center gap-4">
              <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />

              <div>
                <div className="text-xs text-zinc-500 uppercase tracking-wide">
                  System Status
                </div>

                <div className="font-semibold text-green-400">
                  AI Online
                </div>
              </div>
            </div>

            <div className="bg-zinc-900 border border-zinc-800 rounded-3xl px-5 py-4 flex items-center gap-4">
              <ShieldCheck className="text-emerald-400 w-5 h-5" />

              <div>
                <div className="text-xs text-zinc-500 uppercase tracking-wide">
                  Security
                </div>

                <div className="font-semibold">
                  Protected
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid xl:grid-cols-12 gap-6">
          <div className="xl:col-span-8 space-y-6">
            <div className="bg-zinc-950 border border-zinc-800 rounded-[32px] overflow-hidden shadow-2xl shadow-black/40">
              <div className="border-b border-zinc-800 px-6 py-4 flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-semibold">
                    AI Workspace
                  </h2>

                  <p className="text-zinc-500 text-sm mt-1">
                    Real-time intelligent conversations
                  </p>
                </div>

                <div className="flex items-center gap-2 bg-zinc-900 px-3 py-2 rounded-2xl border border-zinc-800">
                  <Activity className="w-4 h-4 text-green-400" />

                  <span className="text-sm text-zinc-300">
                    Streaming
                  </span>
                </div>
              </div>

              <div className="p-2">
                <AIChat />
              </div>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-5">
                <div className="text-zinc-500 text-xs uppercase tracking-wide">
                  Provider
                </div>

                <div className="text-xl font-bold mt-3">
                  {analytics.activeModel ||
                    'Groq'}
                </div>
              </div>

              <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-5">
                <div className="text-zinc-500 text-xs uppercase tracking-wide">
                  Chats
                </div>

                <div className="text-xl font-bold mt-3">
                  {
                    analytics.tasksCompleted
                  }
                </div>
              </div>

              <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-5">
                <div className="text-zinc-500 text-xs uppercase tracking-wide">
                  Productivity
                </div>

                <div className="text-xl font-bold mt-3">
                  {
                    analytics.productivity
                  }
                  %
                </div>
              </div>

              <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-5">
                <div className="text-zinc-500 text-xs uppercase tracking-wide">
                  Risk Level
                </div>

                <div className="text-xl font-bold mt-3 text-green-400 capitalize">
                  {
                    analytics.riskLevel
                  }
                </div>
              </div>
            </div>
          </div>

          <div className="xl:col-span-4 space-y-6">
            <div className="bg-zinc-900 border border-zinc-800 rounded-[32px] p-6">
              <div className="flex items-center gap-3 mb-6">
                <Cpu className="text-blue-400 w-6 h-6" />

                <div>
                  <h2 className="text-xl font-bold">
                    AI Providers
                  </h2>

                  <p className="text-zinc-500 text-sm">
                    Connected inference engines
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                {providers.map(
                  (provider) => (
                    <div
                      key={provider}
                      className="flex items-center justify-between bg-zinc-800/60 border border-zinc-700 rounded-2xl px-4 py-4 hover:bg-zinc-800 transition-all"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
                          <BrainCircuit className="w-5 h-5 text-blue-400" />
                        </div>

                        <div>
                          <div className="font-medium">
                            {provider}
                          </div>

                          <div className="text-xs text-zinc-500">
                            Active Provider
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-green-500" />

                        <span className="text-xs text-green-400">
                          Online
                        </span>
                      </div>
                    </div>
                  )
                )}
              </div>
            </div>

            <div className="bg-zinc-900 border border-zinc-800 rounded-[32px] p-6">
              <div className="flex items-center gap-3 mb-6">
                <BarChart3 className="text-purple-400 w-6 h-6" />

                <div>
                  <h2 className="text-xl font-bold">
                    AI Features
                  </h2>

                  <p className="text-zinc-500 text-sm">
                    Enterprise intelligence capabilities
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                {features.map(
                  (feature) => (
                    <div
                      key={feature}
                      className="bg-zinc-800/50 border border-zinc-700 rounded-2xl px-4 py-4 text-sm text-zinc-300 hover:bg-zinc-800 transition-all"
                    >
                      {feature}
                    </div>
                  )
                )}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-5">
                <div className="text-zinc-500 text-xs uppercase tracking-wide">
                  Confidence
                </div>

                <div className="text-2xl font-bold mt-3">
                  {
                    analytics.confidence
                  }
                  %
                </div>
              </div>

              <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-5">
                <div className="text-zinc-500 text-xs uppercase tracking-wide">
                  Status
                </div>

                <div className="text-2xl font-bold mt-3 text-green-400">
                  Online
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}