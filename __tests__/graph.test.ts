import { describe, it, expect } from 'vitest'
import { getConflicts, isComplete, countColorsUsed, colorsUsedSet } from '@/lib/graph'
import type { GraphNode, Edge, ColorMap } from '@/types'

const nodes: GraphNode[] = [
  { id: 'A', x: 0, y: 0 },
  { id: 'B', x: 1, y: 0 },
  { id: 'C', x: 2, y: 0 },
]
const edges: Edge[] = [{ from: 'A', to: 'B' }, { from: 'B', to: 'C' }]

describe('getConflicts', () => {
  it('returns empty set when no conflicts', () => {
    const colorMap: ColorMap = { A: '#ff0000', B: '#00ff00', C: '#ff0000' }
    expect(getConflicts(edges, colorMap).size).toBe(0)
  })

  it('returns conflicting node ids when adjacent nodes share a color', () => {
    const colorMap: ColorMap = { A: '#ff0000', B: '#ff0000', C: '#00ff00' }
    const conflicts = getConflicts(edges, colorMap)
    expect(conflicts.has('A')).toBe(true)
    expect(conflicts.has('B')).toBe(true)
    expect(conflicts.has('C')).toBe(false)
  })

  it('ignores uncolored nodes', () => {
    const colorMap: ColorMap = { A: '#ff0000' }
    expect(getConflicts(edges, colorMap).size).toBe(0)
  })
})

describe('isComplete', () => {
  it('returns true when all nodes are colored', () => {
    const colorMap: ColorMap = { A: '#f00', B: '#0f0', C: '#00f' }
    expect(isComplete(nodes, colorMap)).toBe(true)
  })

  it('returns false when a node is uncolored', () => {
    const colorMap: ColorMap = { A: '#f00', B: '#0f0' }
    expect(isComplete(nodes, colorMap)).toBe(false)
  })
})

describe('countColorsUsed', () => {
  it('counts distinct colors used', () => {
    const colorMap: ColorMap = { A: '#f00', B: '#0f0', C: '#f00' }
    expect(countColorsUsed(colorMap)).toBe(2)
  })

  it('returns 0 for empty map', () => {
    expect(countColorsUsed({})).toBe(0)
  })
})

describe('colorsUsedSet', () => {
  it('returns set of distinct colors', () => {
    const colorMap: ColorMap = { A: '#f00', B: '#0f0', C: '#f00' }
    const s = colorsUsedSet(colorMap)
    expect(s.size).toBe(2)
    expect(s.has('#f00')).toBe(true)
  })
})
