import { AIChat } from '@/components/ai/ai-chat'

import { AnalyticsOverview } from '@/components/dashboard/analytics-overview'

import { InsightsPanel } from '@/components/dashboard/insights-panel'

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-black text-white">
      <div className="max-w-[1700px] mx-auto px-8 py-10">
        <div className="mb-10">
          <h1 className="text-5xl font-bold">
            SkillNova AI Platform
          </h1>

          <p className="text-zinc-400 mt-4 text-lg">
            Enterprise-grade GenAI intelligence platform with analytics, reporting and multi-LLM orchestration.
          </p>
        </div>

        <div className="mb-10">
          <AnalyticsOverview />
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-[1.4fr_0.9fr] gap-8">
          <AIChat />

          <InsightsPanel />
        </div>
      </div>
    </div>
  )
}