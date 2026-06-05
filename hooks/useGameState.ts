'use client'
import { useState, useCallback, useMemo } from 'react'
import { getConflicts, isComplete, countColorsUsed } from '@/lib/graph'
import type { Level, ColorMap, WinState } from '@/types'

export function useGameState(level: Level) {
  const [colorMap, setColorMap] = useState<ColorMap>({})
  const [history, setHistory] = useState<ColorMap[]>([])
  const [moveCount, setMoveCount] = useState(0)

  const conflicts = useMemo(
    () => getConflicts(level.edges, colorMap),
    [level.edges, colorMap]
  )

  const winState = useMemo<WinState>(() => {
    if (!isComplete(level.nodes, colorMap)) return 'playing'
    if (conflicts.size > 0) return 'playing'
    const used = countColorsUsed(colorMap)
    return used === level.chromaticNumber ? 'chromatic' : 'solved'
  }, [level.nodes, level.chromaticNumber, colorMap, conflicts])

  const assignColor = useCallback((nodeId: string, color: string) => {
    setHistory(h => [...h, colorMap])
    setColorMap(prev => ({ ...prev, [nodeId]: color }))
    setMoveCount(c => c + 1)
  }, [colorMap])

  const undo = useCallback(() => {
    setHistory(h => {
      if (h.length === 0) return h
      const prev = h[h.length - 1]
      setColorMap(prev)
      return h.slice(0, -1)
    })
    setMoveCount(c => Math.max(0, c - 1))
  }, [])

  const reset = useCallback(() => {
    setColorMap({})
    setHistory([])
    setMoveCount(0)
  }, [])

  return { colorMap, conflicts, winState, colorsUsed: countColorsUsed(colorMap), moveCount, assignColor, undo, reset }
}
