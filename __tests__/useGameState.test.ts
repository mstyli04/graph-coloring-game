// __tests__/useGameState.test.ts
import { describe, it, expect } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { useGameState } from '@/hooks/useGameState'
import type { Level } from '@/types'

const mockLevel: Level = {
  id: 99,
  title: 'Test',
  description: '',
  mathContext: '',
  nodes: [
    { id: 'A', x: 0, y: 0 },
    { id: 'B', x: 1, y: 0 },
    { id: 'C', x: 2, y: 0 },
  ],
  edges: [{ from: 'A', to: 'B' }, { from: 'B', to: 'C' }],
  chromaticNumber: 2,
  colorCount: 3,
}

describe('useGameState', () => {
  it('starts with empty colorMap and playing state', () => {
    const { result } = renderHook(() => useGameState(mockLevel))
    expect(result.current.colorMap).toEqual({})
    expect(result.current.winState).toBe('playing')
    expect(result.current.conflicts.size).toBe(0)
  })

  it('assigns a color to a node', () => {
    const { result } = renderHook(() => useGameState(mockLevel))
    act(() => { result.current.assignColor('A', '#ff0000') })
    expect(result.current.colorMap['A']).toBe('#ff0000')
  })

  it('detects a conflict when adjacent nodes share a color', () => {
    const { result } = renderHook(() => useGameState(mockLevel))
    act(() => { result.current.assignColor('A', '#ff0000') })
    act(() => { result.current.assignColor('B', '#ff0000') })
    expect(result.current.conflicts.has('A')).toBe(true)
    expect(result.current.conflicts.has('B')).toBe(true)
  })

  it('transitions to "chromatic" when solved with minimum colors', () => {
    const { result } = renderHook(() => useGameState(mockLevel))
    act(() => { result.current.assignColor('A', '#ff0000') })
    act(() => { result.current.assignColor('B', '#00ff00') })
    act(() => { result.current.assignColor('C', '#ff0000') })
    expect(result.current.winState).toBe('chromatic')
  })

  it('transitions to "solved" when complete but uses more than minimum colors', () => {
    const { result } = renderHook(() => useGameState(mockLevel))
    act(() => { result.current.assignColor('A', '#ff0000') })
    act(() => { result.current.assignColor('B', '#00ff00') })
    act(() => { result.current.assignColor('C', '#0000ff') })
    expect(result.current.winState).toBe('solved')
  })

  it('undoes the last color assignment', () => {
    const { result } = renderHook(() => useGameState(mockLevel))
    act(() => { result.current.assignColor('A', '#ff0000') })
    act(() => { result.current.undo() })
    expect(result.current.colorMap['A']).toBeUndefined()
  })

  it('resets to empty state', () => {
    const { result } = renderHook(() => useGameState(mockLevel))
    act(() => { result.current.assignColor('A', '#ff0000') })
    act(() => { result.current.reset() })
    expect(result.current.colorMap).toEqual({})
    expect(result.current.winState).toBe('playing')
  })

  it('increments moveCount on each assignColor', () => {
    const { result } = renderHook(() => useGameState(mockLevel))
    act(() => { result.current.assignColor('A', '#ff0000') })
    expect(result.current.moveCount).toBe(1)
    act(() => { result.current.assignColor('B', '#00ff00') })
    expect(result.current.moveCount).toBe(2)
  })

  it('decrements moveCount on undo (min 0)', () => {
    const { result } = renderHook(() => useGameState(mockLevel))
    act(() => { result.current.assignColor('A', '#ff0000') })
    act(() => { result.current.undo() })
    expect(result.current.moveCount).toBe(0)
  })

  it('resets moveCount to 0', () => {
    const { result } = renderHook(() => useGameState(mockLevel))
    act(() => { result.current.assignColor('A', '#ff0000') })
    act(() => { result.current.assignColor('B', '#00ff00') })
    act(() => { result.current.reset() })
    expect(result.current.moveCount).toBe(0)
  })
})
