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
      {Object.keys(progress.completed).length === 15 && (
        <section className="mt-10 rounded-2xl p-6 text-center" style={{ backgroundColor: '#16a34a22', border: '1px solid #16a34a' }}>
          <div className="text-green-400 font-bold text-xl mb-2">All 15 levels complete!</div>
          <p className="text-green-300 text-sm leading-relaxed max-w-md mx-auto">
            The 4-color theorem guarantees every planar graph needs at most 4 colors — proved by
            Appel &amp; Haken in 1976 using computer-assisted verification of 1,936 configurations.
            You&apos;ve now seen the theorem in action across 15 hand-crafted graphs.
          </p>
          <Link href="/mathematics" className="inline-block mt-3 text-green-300 text-xs underline hover:text-green-200">
            Explore the mathematics →
          </Link>
        </section>
      )}
    </main>
  )
}
