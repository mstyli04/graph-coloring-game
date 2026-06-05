# Chromatic — Graph Coloring Puzzles

A browser-based puzzle game built with Next.js and TypeScript. Color graph nodes so no two adjacent nodes share a color, then try to minimize the number of colors used.

**[Play it live →](#)** *(deploy to Vercel and add URL here)*

## The Game

15 hand-crafted levels across three tiers:
- **Introduction (1–5):** Small graphs, chromatic numbers 2–3
- **Challenge (6–11):** Named graphs including K₃,₃ and the Petersen graph
- **Expert (12–15):** Complex planar graphs requiring all 4 colors

## The Mathematics

### Graph Coloring

A *proper coloring* of a graph assigns a color to every node such that no two adjacent nodes share the same color. The **chromatic number** χ(G) is the minimum number of colors needed.

Determining χ(G) is NP-hard in general — there is no known polynomial-time algorithm, and the problem is equivalent to the hardest problems in computer science.

### The 4-Color Theorem

Every planar graph satisfies χ(G) ≤ 4. Proved by Appel & Haken (1976) using computer-assisted verification of 1,936 configurations — the first major theorem proved with computer assistance.

### Notable Graphs in the Game

| Level | Graph | χ | Why it's interesting |
|-------|-------|---|---------------------|
| 3 | C₅ (odd cycle) | 3 | Smallest odd cycle, explains why χ ≥ 3 |
| 6 | W₅ (wheel) | 4 | Odd outer cycle forces a 4th color for the hub |
| 7 | K₃,₃ | 2 | Bipartite despite dense, tangled appearance |
| 8 | Petersen graph | 3 | Famous counterexample in many areas of graph theory |
| 12 | Icosahedron | 4 | Platonic solid graph requiring all 4 colors |

## Tech Stack

- **Next.js 14** (App Router)
- **TypeScript** — strict throughout
- **Tailwind CSS** — layout and typography
- **SVG** — graph rendering (no canvas library)
- **Vitest + React Testing Library** — unit tests for game logic

## Running Locally

```bash
npm install
npm run dev       # http://localhost:3000
npm test          # run test suite
```

## Architecture

```
types/index.ts        — shared interfaces (Level, GraphNode, Edge, ColorMap, WinState)
lib/graph.ts          — pure graph utilities (conflict detection, completeness check)
hooks/useGameState.ts — game logic (coloring, undo/redo, win detection)
data/levels.ts        — all 15 level definitions
components/Graph.tsx  — SVG renderer
app/play/[level]/     — game page
app/mathematics/      — maths explainer
```
