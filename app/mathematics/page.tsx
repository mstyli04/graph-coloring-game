// app/mathematics/page.tsx
import Link from 'next/link'

export const metadata = {
  title: 'The Mathematics — Chromatic',
}

export default function MathematicsPage() {
  return (
    <main className="max-w-2xl mx-auto px-4 py-12">
      <Link href="/" className="text-slate-400 hover:text-white text-sm mb-8 inline-block">
        ← Back to puzzles
      </Link>

      <h1 className="text-4xl font-black mb-2">The Mathematics</h1>
      <p className="text-slate-400 mb-10">The graph theory behind Chromatic</p>

      <Section title="Graph Coloring">
        <p>
          A <em>graph</em> is a set of <strong>nodes</strong> (vertices) connected by <strong>edges</strong>.
          A <em>proper coloring</em> assigns a color to every node such that no two adjacent nodes
          (joined by an edge) share the same color. Graph coloring models dozens of real-world
          problems: scheduling exams so no student has two at once, assigning radio frequencies to
          towers so nearby towers don&apos;t interfere, and allocating CPU registers during compilation.
        </p>
      </Section>

      <Section title="Chromatic Number χ(G)">
        <p>
          The <strong>chromatic number</strong> χ(G) of a graph G is the minimum number of colors
          needed for a proper coloring. Finding it is the central challenge of the game.
        </p>
        <ul className="list-disc list-inside mt-3 space-y-1 text-slate-300">
          <li>A path or tree always has χ = 2 (no odd cycles)</li>
          <li>An odd cycle C₂ₙ₊₁ has χ = 3</li>
          <li>The complete graph Kₙ has χ = n (every node must differ from every other)</li>
          <li>The Petersen graph has χ = 3</li>
        </ul>
        <p className="mt-3">
          Determining χ(G) for an arbitrary graph is <strong>NP-hard</strong>: no efficient
          algorithm is known, and most researchers believe none exists. This means that even with
          modern computers, large graph coloring problems remain intractable — the puzzle is
          genuinely hard, not just unfamiliar.
        </p>
      </Section>

      <Section title="The 4-Color Theorem">
        <p>
          A <em>planar graph</em> can be drawn in a plane with no edges crossing — equivalently,
          it represents a flat map where nodes are regions and edges are shared borders.
        </p>
        <p className="mt-3">
          The <strong>4-color theorem</strong> states: every planar graph has χ ≤ 4. Every map can
          be colored with at most four colors so that no two neighboring regions share a color.
        </p>
        <p className="mt-3">
          Conjectured in 1852 by Francis Guthrie, the theorem resisted proof for over a century.
          In 1976, Kenneth Appel and Wolfgang Haken finally proved it — using a computer to check
          1,936 unavoidable configurations, making it the first major theorem proved with computer
          assistance. The proof remains controversial to some mathematicians who prefer
          human-readable proofs, but it has been independently verified multiple times.
        </p>
      </Section>

      <Section title="Real-World Applications">
        <ul className="list-disc list-inside space-y-2 text-slate-300">
          <li><strong>Map coloring</strong> — the original motivation, still used in cartography</li>
          <li><strong>Compiler register allocation</strong> — variables that are &quot;live&quot; at the same time conflict; coloring assigns them to distinct CPU registers</li>
          <li><strong>Exam scheduling</strong> — students sharing a subject conflict; coloring assigns time slots</li>
          <li><strong>Frequency assignment</strong> — nearby mobile towers must use different frequencies to avoid interference</li>
          <li><strong>Sudoku</strong> — a specialised graph coloring problem on a 81-node graph</li>
        </ul>
      </Section>

      <Section title="Further Reading">
        <ul className="list-disc list-inside space-y-1 text-slate-300 text-sm">
          <li>Robin Wilson, <em>Four Colors Suffice</em> (2002) — accessible history of the theorem</li>
          <li>Diestel, <em>Graph Theory</em> (free online) — rigorous treatment of coloring theory</li>
          <li>Garey &amp; Johnson, <em>Computers and Intractability</em> — NP-hardness of χ(G)</li>
        </ul>
      </Section>

      <div className="mt-10 text-center">
        <Link href="/" className="text-blue-400 hover:text-blue-300 text-sm underline">
          Back to puzzles →
        </Link>
      </div>
    </main>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-8">
      <h2 className="text-xl font-bold mb-3 text-white">{title}</h2>
      <div className="text-slate-300 leading-relaxed space-y-2">
        {children}
      </div>
    </section>
  )
}
