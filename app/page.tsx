// app/page.tsx
'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import LevelCard from '@/components/LevelCard'
import { levels } from '@/data/levels'

interface Progress {
  completed: Record<number, boolean>
  chromatic: Record<number, boolean>
}

function loadProgress(): Progress {
  if (typeof window === 'undefined') return { completed: {}, chromatic: {} }
  try {
    return JSON.parse(localStorage.getItem('chromatic-progress') ?? 'null') ?? { completed: {}, chromatic: {} }
  } catch {
    return { completed: {}, chromatic: {} }
  }
}

export default function HomePage() {
  const [progress, setProgress] = useState<Progress>({ completed: {}, chromatic: {} })

  useEffect(() => {
    setProgress(loadProgress())
  }, [])

  const tier1 = levels.filter(l => l.id <= 5)
  const tier2 = levels.filter(l => l.id >= 6 && l.id <= 11)
  const tier3 = levels.filter(l => l.id >= 12)

  return (
    <main className="max-w-3xl mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-black mb-3" style={{ letterSpacing: '-0.03em' }}>
          Chromatic
        </h1>
        <p className="text-slate-400 text-lg mb-2">Graph coloring puzzles</p>
        <p className="text-slate-500 text-sm max-w-md mx-auto">
          Color every node so no two connected nodes share a color.
          Can you find the minimum number of colors?
        </p>
        <Link
          href="/mathematics"
          className="inline-block mt-4 text-xs text-blue-400 hover:text-blue-300 underline"
        >
          The Mathematics →
        </Link>
      </div>

      {[
        { label: 'Introduction', color: '#3B82F6', levels: tier1 },
        { label: 'Challenge', color: '#F97316', levels: tier2 },
        { label: 'Expert', color: '#EF4444', levels: tier3 },
      ].map(({ label, color, levels: tierLevels }) => (
        <section key={label} className="mb-10">
          <h2 className="text-sm font-bold mb-4 uppercase tracking-widest" style={{ color }}>
            {label}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {tierLevels.map(level => (
              <LevelCard
                key={level.id}
                level={level}
                completed={!!progress.completed[level.id]}
                chromatic={!!progress.chromatic[level.id]}
              />
            ))}
          </div>
        </section>
      ))}
    </main>
  )
}
