// types/index.ts
export interface GraphNode {
  id: string
  x: number
  y: number
}

export interface Edge {
  from: string
  to: string
}

export interface Level {
  id: number
  title: string
  description: string
  mathContext: string
  nodes: GraphNode[]
  edges: Edge[]
  chromaticNumber: number
  colorCount: number
}

export type ColorMap = Record<string, string> // nodeId → color hex

export type WinState = 'playing' | 'solved' | 'chromatic'
