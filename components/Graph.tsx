// components/Graph.tsx
'use client'
import type { GraphNode, Edge, ColorMap } from '@/types'

interface Props {
  nodes: GraphNode[]
  edges: Edge[]
  colorMap: ColorMap
  conflicts: Set<string>
  selectedNode: string | null
  onNodeClick: (nodeId: string) => void
}

const NODE_RADIUS = 22
const UNCOLORED = '#334155'
const EDGE_NORMAL = '#475569'
const EDGE_CONFLICT = '#ef4444'

export default function Graph({ nodes, edges, colorMap, conflicts, selectedNode, onNodeClick }: Props) {
  const nodeById = Object.fromEntries(nodes.map(n => [n.id, n]))

  return (
    <svg
      viewBox="0 0 560 400"
      className="w-full h-full"
      style={{ maxHeight: '420px' }}
    >
      {/* Edges */}
      {edges.map(({ from, to }) => {
        const a = nodeById[from]
        const b = nodeById[to]
        const isConflict = conflicts.has(from) && conflicts.has(to) &&
          colorMap[from] === colorMap[to]
        return (
          <line
            key={`${from}-${to}`}
            x1={a.x} y1={a.y}
            x2={b.x} y2={b.y}
            stroke={isConflict ? EDGE_CONFLICT : EDGE_NORMAL}
            strokeWidth={isConflict ? 3 : 2}
            strokeLinecap="round"
          />
        )
      })}

      {/* Nodes */}
      {nodes.map(node => {
        const color = colorMap[node.id] ?? UNCOLORED
        const isSelected = selectedNode === node.id
        const isConflicting = conflicts.has(node.id)
        return (
          <g
            key={node.id}
            onClick={() => onNodeClick(node.id)}
            onKeyDown={e => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                onNodeClick(node.id)
              }
            }}
            role="button"
            tabIndex={0}
            aria-label={`Node ${node.id}${isConflicting ? ', conflict' : ''}`}
            className="cursor-pointer"
          >
            {/* glow ring for selected */}
            {isSelected && (
              <circle
                cx={node.x} cy={node.y}
                r={NODE_RADIUS + 6}
                fill="none"
                stroke="white"
                strokeWidth={2}
                opacity={0.6}
              />
            )}
            {/* conflict ring */}
            {isConflicting && (
              <circle
                cx={node.x} cy={node.y}
                r={NODE_RADIUS + 4}
                fill="none"
                stroke={EDGE_CONFLICT}
                strokeWidth={2}
              />
            )}
            <circle
              cx={node.x} cy={node.y}
              r={NODE_RADIUS}
              fill={color}
              stroke={isSelected ? 'white' : '#1e293b'}
              strokeWidth={isSelected ? 2.5 : 1.5}
            />
            <text
              x={node.x} y={node.y}
              textAnchor="middle"
              dominantBaseline="central"
              fontSize={11}
              fontWeight="600"
              fill={colorMap[node.id] ? 'white' : '#94a3b8'}
              style={{ userSelect: 'none', pointerEvents: 'none' }}
            >
              {node.id}
            </text>
          </g>
        )
      })}
    </svg>
  )
}
