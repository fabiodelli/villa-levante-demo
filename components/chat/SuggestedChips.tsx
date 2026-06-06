"use client"

interface SuggestedChipsProps {
  onSelect: (message: string) => void
}

const CHIPS = [
  "Disponibilità e prenotazioni",
  "Camere e tariffe",
  "Servizi inclusi",
  "Come arrivare",
]

export function SuggestedChips({ onSelect }: SuggestedChipsProps) {
  return (
    <div className="px-4 pb-3 flex flex-wrap gap-2">
      {CHIPS.map((chip) => (
        <button
          key={chip}
          onClick={() => onSelect(chip)}
          className="text-xs px-3 py-1.5 rounded-full border border-brand-sand bg-brand-sand/20 text-brand-navy hover:bg-brand-sand/40 transition-colors font-medium"
        >
          {chip}
        </button>
      ))}
    </div>
  )
}
