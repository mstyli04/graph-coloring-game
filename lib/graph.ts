import type { GraphNode, Edge, ColorMap } from '@/types'

export function getConflicts(edges: Edge[], colorMap: ColorMap): Set<string> {
  const conflicts = new Set<string>()
  for (const { from, to } of edges) {
    const cf = colorMap[from]
    const ct = colorMap[to]
    if (cf && ct && cf === ct) {
      conflicts.add(from)
      conflicts.add(to)
    }
  }
  return conflicts
}

export function isComplete(nodes: GraphNode[], colorMap: ColorMap): boolean {
  return nodes.every(n => colorMap[n.id] !== undefined)
}

export function countColorsUsed(colorMap: ColorMap): number {
  return colorsUsedSet(colorMap).size
}

export function colorsUsedSet(colorMap: ColorMap): Set<string> {
  return new Set(Object.values(colorMap))
}
