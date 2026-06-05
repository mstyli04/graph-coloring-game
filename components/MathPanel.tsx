// components/MathPanel.tsx
'use client'

interface Props {
  mathContext: string
  isOpen: boolean
  onClose: () => void
}

export default function MathPanel({ mathContext, isOpen, onClose }: Props) {
  if (!isOpen) return null
  return (
    <div
      role="presentation"
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ backgroundColor: 'rgba(0,0,0,0.6)' }}
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="math-panel-title"
        className="max-w-md w-full rounded-2xl p-6 shadow-2xl"
        style={{ backgroundColor: '#1e293b', border: '1px solid #334155' }}
        onClick={e => e.stopPropagation()}
      >
        <div className="flex justify-between items-start mb-4">
          <h3 id="math-panel-title" className="text-white font-bold text-lg">The Mathematics</h3>
          <button
            onClick={onClose}
            aria-label="Close"
            className="text-slate-400 hover:text-white text-xl leading-none"
          >
            ×
          </button>
        </div>
        <p className="text-slate-300 leading-relaxed text-sm">{mathContext}</p>
      </div>
    </div>
  )
}
