// components/LevelCard.tsx
'use client'
import Link from 'next/link'
import type { Level } from '@/types'

interface Props {
  level: Level
  completed: boolean
  chromatic: boolean
}

const TIER_COLORS = ['#3B82F6', '#F97316', '#EF4444']
const TIER_LABELS = ['Introduction', 'Challenge', 'Expert']

function getTier(id: number): number {
  if (id <= 5) return 0
  if (id <= 11) return 1
  return 2
}

export default function LevelCard({ level, completed, chromatic }: Props) {
  const tier = getTier(level.id)
  const tierColor = TIER_COLORS[tier]

  return (
    <Link href={`/play/${level.id}`}>
      <div
        className="rounded-xl p-4 cursor-pointer transition-transform hover:scale-105"
        style={{
          backgroundColor: '#1e293b',
          border: `2px solid ${completed ? tierColor : '#334155'}`,
          boxShadow: completed ? `0 0 12px ${tierColor}44` : 'none',
        }}
      >
        <div className="flex justify-between items-start mb-2">
          <span className="text-xs font-semibold" style={{ color: tierColor }}>
            {TIER_LABELS[tier]}
          </span>
          {chromatic && <span className="text-xs">⭐ Chromatic!</span>}
          {completed && !chromatic && <span className="text-xs text-slate-400">✓ Solved</span>}
        </div>
        <div className="text-white font-bold text-sm mb-1">{level.id}. {level.title}</div>
        <div className="text-slate-400 text-xs">{level.description}</div>
      </div>
    </Link>
  )
}
