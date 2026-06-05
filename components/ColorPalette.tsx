// components/ColorPalette.tsx
'use client'

interface Props {
  colors: string[]
  selectedColor: string | null
  onColorSelect: (color: string) => void
}

export default function ColorPalette({ colors, selectedColor, onColorSelect }: Props) {
  return (
    <div className="flex flex-col gap-3 items-center">
      {colors.map(color => (
        <button
          key={color}
          onClick={() => onColorSelect(color)}
          className="w-10 h-10 rounded-full border-4 transition-transform hover:scale-110"
          style={{
            backgroundColor: color,
            borderColor: selectedColor === color ? 'white' : 'transparent',
            boxShadow: selectedColor === color
              ? `0 0 0 2px ${color}, 0 0 12px ${color}88`
              : 'none',
          }}
          aria-label={`Select color ${color}`}
        />
      ))}
    </div>
  )
}
