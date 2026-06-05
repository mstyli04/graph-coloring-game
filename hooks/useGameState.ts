'use client'
import { useState, useCallback, useMemo, useRef } from 'react'
import { getConflicts, isComplete, countColorsUsed } from '@/lib/graph'
import type { Level, ColorMap, WinState } from '@/types'

export function useGameState(level: Level) {
  const [colorMap, setColorMap] = useState<ColorMap>({})
  const [moveCount, setMoveCount] = useState(0)
  const historyRef = useRef<ColorMap[]>([])

  const conflicts = useMemo(
    () => getConflicts(level.edges, colorMap),
    [level.edges, colorMap]
  )

  const colorsUsed = useMemo(() => countColorsUsed(colorMap), [colorMap])

  const winState = useMemo<WinState>(() => {
    if (!isComplete(level.nodes, colorMap)) return 'playing'
    if (conflicts.size > 0) return 'playing'
    return colorsUsed === level.chromaticNumber ? 'chromatic' : 'solved'
  }, [level.nodes, level.chromaticNumber, colorMap, conflicts, colorsUsed])

  const assignColor = useCallback((nodeId: string, color: string) => {
    historyRef.current = [...historyRef.current, colorMap]
    setColorMap(prev => ({ ...prev, [nodeId]: color }))
    setMoveCount(c => c + 1)
  }, [colorMap])

  const undo = useCallback(() => {
    if (historyRef.current.length === 0) return
    const prev = historyRef.current[historyRef.current.length - 1]
    historyRef.current = historyRef.current.slice(0, -1)
    setColorMap(prev)
    setMoveCount(c => Math.max(0, c - 1))
  }, [])

  const reset = useCallback(() => {
    historyRef.current = []
    setColorMap({})
    setMoveCount(0)
  }, [])

  return { colorMap, conflicts, winState, colorsUsed, moveCount, assignColor, undo, reset }
}
