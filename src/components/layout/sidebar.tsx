'use client'

import Link from 'next/link'

import {
  LayoutDashboard,
  MessageSquare,
  FileText,
  BrainCircuit,
  Settings,
  Cpu,
} from 'lucide-react'

import { usePathname } from 'next/navigation'

const links = [
  {
    name: 'Dashboard',
    href: '/dashboard',
    icon: LayoutDashboard,
  },

  {
    name: 'AI Chat',
    href: '/chat',
    icon: MessageSquare,
  },

  {
    name: 'Reports',
    href: '/reports',
    icon: FileText,
  },

  {
    name: 'Analytics',
    href: '/analytics',
    icon: BrainCircuit,
  },

  {
    name: 'Settings',
    href: '/settings',
    icon: Settings,
  },
]

export function Sidebar() {
  const pathname =
    usePathname()

  return (
    <div className="w-[280px] h-screen bg-zinc-950 border-r border-zinc-800 flex flex-col">
      <div className="p-8 border-b border-zinc-800">
        <div className="flex items-center gap-4">
          <div className="bg-blue-600 p-3 rounded-2xl">
            <Cpu size={26} />
          </div>

          <div>
            <h1 className="text-2xl font-bold text-white">
              SkillNova AI
            </h1>

            <p className="text-zinc-400 text-sm">
              GenAI Platform
            </p>
          </div>
        </div>
      </div>

      <div className="flex-1 p-5 space-y-3">
        {links.map(
          ({
            name,
            href,
            icon: Icon,
          }) => {
            const active =
              pathname === href

            return (
              <Link
                key={href}
                href={href}
                className={`flex items-center gap-4 px-5 py-4 rounded-2xl transition-all ${
                  active
                    ? 'bg-blue-600 text-white'
                    : 'text-zinc-400 hover:bg-zinc-900 hover:text-white'
                }`}
              >
                <Icon size={22} />

                <span className="font-medium">
                  {name}
                </span>
              </Link>
            )
          }
        )}
      </div>

      <div className="p-5 border-t border-zinc-800">
        <div className="bg-zinc-900 rounded-2xl p-4">
          <div className="flex items-center justify-between mb-3">
            <span className="text-zinc-400 text-sm">
              AI Engine
            </span>

            <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />
          </div>

          <div className="text-white font-semibold">
            Multi-LLM Active
          </div>

          <div className="text-zinc-500 text-sm mt-1">
            Groq • Gemini • DeepSeek
          </div>
        </div>
      </div>
    </div>
  )
}