'use client'

import {
  Brain,
  Shield,
  Bell,
  Database,
  Globe,
  Sparkles,
  User,
  Palette,
  Save,
  Lock,
  Cpu,
  Activity,
} from 'lucide-react'

export default function SettingsPage() {
  return (
    <div className="min-h-screen bg-black text-white p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold">
              Settings
            </h1>

            <p className="text-zinc-400 mt-2">
              Manage your SkillNova AI platform
              configuration
            </p>
          </div>

          <button className="flex items-center gap-2 bg-white text-black px-5 py-3 rounded-xl font-semibold hover:scale-105 transition">
            <Save size={18} />
            Save Changes
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="space-y-6">
            <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6">
              <div className="flex items-center gap-3 mb-5">
                <User className="text-cyan-400" />
                <h2 className="text-xl font-semibold">
                  Profile
                </h2>
              </div>

              <div className="space-y-4">
                <input
                  placeholder="Name"
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 outline-none"
                />

                <input
                  placeholder="Email"
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 outline-none"
                />

                <textarea
                  placeholder="Bio"
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 outline-none h-28"
                />
              </div>
            </div>

            <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6">
              <div className="flex items-center gap-3 mb-5">
                <Palette className="text-pink-400" />
                <h2 className="text-xl font-semibold">
                  Appearance
                </h2>
              </div>

              <div className="space-y-4">
                <button className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-left hover:border-cyan-500 transition">
                  Dark Mode
                </button>

                <button className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-left hover:border-cyan-500 transition">
                  System Theme
                </button>
              </div>
            </div>

            <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6">
              <div className="flex items-center gap-3 mb-5">
                <Bell className="text-yellow-400" />
                <h2 className="text-xl font-semibold">
                  Notifications
                </h2>
              </div>

              <div className="space-y-4">
                {[
                  'Email Alerts',
                  'Workflow Notifications',
                  'Security Warnings',
                  'AI Insights',
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center justify-between"
                  >
                    <span>{item}</span>

                    <div className="w-12 h-6 bg-cyan-500 rounded-full relative">
                      <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-6">
            <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6">
              <div className="flex items-center gap-3 mb-6">
                <Brain className="text-cyan-400" />

                <h2 className="text-2xl font-semibold">
                  AI Configuration
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {[
                  {
                    title: 'Memory Engine',
                    icon: Database,
                    color: 'text-green-400',
                  },

                  {
                    title: 'RAG Pipeline',
                    icon: Sparkles,
                    color: 'text-purple-400',
                  },

                  {
                    title: 'Vector Search',
                    icon: Activity,
                    color: 'text-orange-400',
                  },

                  {
                    title: 'Autonomous Agents',
                    icon: Cpu,
                    color: 'text-cyan-400',
                  },
                ].map((feature) => (
                  <div
                    key={feature.title}
                    className="bg-zinc-950 border border-zinc-800 rounded-2xl p-5"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <feature.icon
                        className={feature.color}
                      />

                      <div className="w-12 h-6 bg-cyan-500 rounded-full relative">
                        <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full" />
                      </div>
                    </div>

                    <h3 className="font-semibold">
                      {feature.title}
                    </h3>

                    <p className="text-sm text-zinc-400 mt-2">
                      Enterprise AI capability enabled
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6">
              <div className="flex items-center gap-3 mb-6">
                <Globe className="text-blue-400" />

                <h2 className="text-2xl font-semibold">
                  Live Intelligence
                </h2>
              </div>

              <div className="space-y-5">
                <div className="flex items-center justify-between bg-zinc-950 border border-zinc-800 rounded-2xl p-5">
                  <div>
                    <h3 className="font-semibold">
                      Live Web Search
                    </h3>

                    <p className="text-sm text-zinc-400">
                      Enable real-time web intelligence
                    </p>
                  </div>

                  <div className="w-12 h-6 bg-cyan-500 rounded-full relative">
                    <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full" />
                  </div>
                </div>

                <div className="flex items-center justify-between bg-zinc-950 border border-zinc-800 rounded-2xl p-5">
                  <div>
                    <h3 className="font-semibold">
                      Knowledge Graph
                    </h3>

                    <p className="text-sm text-zinc-400">
                      Dynamic enterprise memory graph
                    </p>
                  </div>

                  <div className="w-12 h-6 bg-cyan-500 rounded-full relative">
                    <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full" />
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6">
              <div className="flex items-center gap-3 mb-6">
                <Shield className="text-red-400" />

                <h2 className="text-2xl font-semibold">
                  Security
                </h2>
              </div>

              <div className="space-y-5">
                <div>
                  <label className="text-sm text-zinc-400">
                    API Key
                  </label>

                  <div className="mt-2 flex gap-3">
                    <input
                      type="password"
                      value="sk_live_xxxxxxxxxxxxxx"
                      readOnly
                      className="flex-1 bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 outline-none"
                    />

                    <button className="bg-zinc-800 px-5 rounded-xl hover:bg-zinc-700 transition">
                      <Lock size={18} />
                    </button>
                  </div>
                </div>

                <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-5">
                  <h3 className="font-semibold mb-2">
                    Enterprise Status
                  </h3>

                  <div className="space-y-2 text-sm text-zinc-400">
                    <p>
                      AI Security Layer: Active
                    </p>

                    <p>
                      Semantic Protection: Enabled
                    </p>

                    <p>
                      Prompt Validation: Enabled
                    </p>

                    <p>
                      Rate Limiting: Active
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}