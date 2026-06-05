// app/play/[level]/page.tsx
'use client'
import { use, useState, useEffect, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import Graph from '@/components/Graph'
import ColorPalette from '@/components/ColorPalette'
import MathPanel from '@/components/MathPanel'
import { useGameState } from '@/hooks/useGameState'
import { levels, COLORS } from '@/data/levels'
import type { Level } from '@/types'

function saveProgress(levelId: number, winState: 'solved' | 'chromatic') {
  try {
    const raw = localStorage.getItem('chromatic-progress') ?? '{}'
    const progress = JSON.parse(raw)
    progress.completed = { ...progress.completed, [levelId]: true }
    if (winState === 'chromatic') {
      progress.chromatic = { ...progress.chromatic, [levelId]: true }
    }
    localStorage.setItem('chromatic-progress', JSON.stringify(progress))
  } catch { /* ignore */ }
}

function GameView({ level }: { level: Level }) {
  const router = useRouter()
  const levelId = level.id
  const nextLevel = levels.find(l => l.id === levelId + 1)

  const isTier2Intro = levelId === 6
  const [showCallout, setShowCallout] = useState(isTier2Intro)
  const [selectedNode, setSelectedNode] = useState<string | null>(null)
  const [selectedColor, setSelectedColor] = useState<string | null>(null)
  const [mathOpen, setMathOpen] = useState(false)

  const { colorMap, conflicts, winState, colorsUsed, moveCount, assignColor, undo, reset } = useGameState(level)

  useEffect(() => {
    if (winState === 'solved' || winState === 'chromatic') {
      saveProgress(levelId, winState)
    }
  }, [winState, levelId])

  const handleNodeClick = useCallback((nodeId: string) => {
    if (winState !== 'playing') return
    if (selectedColor) {
      assignColor(nodeId, selectedColor)
      setSelectedNode(null)
    } else {
      setSelectedNode(prev => prev === nodeId ? null : nodeId)
    }
  }, [selectedColor, assignColor, winState])

  const handleColorSelect = useCallback((color: string) => {
    if (selectedNode) {
      assignColor(selectedNode, color)
      setSelectedNode(null)
      setSelectedColor(null)
    } else {
      setSelectedColor(prev => prev === color ? null : color)
    }
  }, [selectedNode, assignColor])

  const palette = COLORS.slice(0, level.colorCount)

  return (
    <main className="max-w-3xl mx-auto px-4 py-8 min-h-screen flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={() => router.push('/')}
          className="text-slate-400 hover:text-white text-sm"
        >
          ← Back
        </button>
        <div className="text-center">
          <h1 className="text-white font-bold">{level.title}</h1>
          <p className="text-slate-500 text-xs">Level {level.id} · {moveCount} move{moveCount !== 1 ? 's' : ''}</p>
        </div>
        <button
          onClick={() => setMathOpen(true)}
          className="text-slate-400 hover:text-white text-sm"
          aria-label="Mathematics context"
        >
          ?
        </button>
      </div>

      {/* Win banner */}
      {winState === 'chromatic' && (
        <div className="mb-4 rounded-xl p-4 text-center" style={{ backgroundColor: '#16a34a22', border: '1px solid #16a34a' }}>
          <div className="text-green-400 font-bold text-lg">⭐ Chromatic!</div>
          <div className="text-green-300 text-sm">Solved with exactly {level.chromaticNumber} color{level.chromaticNumber !== 1 ? 's' : ''} — the minimum possible.</div>
          {nextLevel && (
            <button
              onClick={() => router.push(`/play/${nextLevel.id}`)}
              className="mt-2 text-xs text-green-300 underline hover:text-green-200"
            >
              Next level →
            </button>
          )}
        </div>
      )}

      {winState === 'solved' && (
        <div className="mb-4 rounded-xl p-4 text-center" style={{ backgroundColor: '#1d4ed822', border: '1px solid #1d4ed8' }}>
          <div className="text-blue-400 font-bold">Solved!</div>
          <div className="text-blue-300 text-sm">
            You used {colorsUsed} colors, but this graph only needs {level.chromaticNumber}. Can you do better?
          </div>
          {nextLevel && (
            <button
              onClick={() => router.push(`/play/${nextLevel.id}`)}
              className="mt-2 text-xs text-blue-300 underline hover:text-blue-200 block mx-auto"
            >
              Next level →
            </button>
          )}
        </div>
      )}

      {showCallout && (
        <div
          className="mb-4 rounded-xl p-4"
          style={{ backgroundColor: '#7c3aed22', border: '1px solid #7c3aed' }}
        >
          <div className="flex justify-between items-start">
            <div>
              <div className="text-purple-300 font-bold text-sm mb-1">The 4-Color Theorem</div>
              <div className="text-purple-200 text-xs leading-relaxed">
                Every planar map can be colored with at most 4 colors. From here on, some puzzles
                require all 4 — but never more.
              </div>
            </div>
            <button onClick={() => setShowCallout(false)} className="text-purple-400 hover:text-white ml-3 text-lg leading-none">×</button>
          </div>
        </div>
      )}

      {/* Graph + palette */}
      <div className="flex gap-4 flex-1 items-center">
        <div className="flex-1" style={{ minHeight: '380px' }}>
          <Graph
            nodes={level.nodes}
            edges={level.edges}
            colorMap={colorMap}
            conflicts={conflicts}
            selectedNode={selectedNode}
            onNodeClick={handleNodeClick}
          />
        </div>
        <ColorPalette
          colors={palette}
          selectedColor={selectedColor}
          onColorSelect={handleColorSelect}
        />
      </div>

      {/* Controls */}
      <div className="flex gap-3 justify-center mt-4">
        <button
          onClick={undo}
          className="px-4 py-2 rounded-lg text-sm text-slate-300 hover:text-white"
          style={{ backgroundColor: '#1e293b' }}
        >
          Undo
        </button>
        <button
          onClick={reset}
          className="px-4 py-2 rounded-lg text-sm text-slate-300 hover:text-white"
          style={{ backgroundColor: '#1e293b' }}
        >
          Reset
        </button>
      </div>

      <p className="text-center text-slate-500 text-xs mt-3">{level.description}</p>

      <MathPanel
        mathContext={level.mathContext}
        isOpen={mathOpen}
        onClose={() => setMathOpen(false)}
      />
    </main>
  )
}

export default function PlayPage({ params }: { params: Promise<{ level: string }> }) {
  const { level: levelParam } = use(params)
  const levelId = parseInt(levelParam, 10)
  const level = levels.find(l => l.id === levelId)

  if (!level) {
    return <div className="text-center py-20 text-slate-400">Level not found</div>
  }

  return <GameView level={level} />
}
