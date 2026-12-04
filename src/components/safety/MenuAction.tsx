import { MenuItem } from '@headlessui/react'

// One row of a "…" menu; `danger` for destructive ones (delete, block)
export function MenuAction({ label, onClick, danger = false }: { label: string; onClick: () => void; danger?: boolean }) {
  return (
    <MenuItem>
      <button type="button" onClick={onClick} className={`w-full rounded-xl px-4 py-3 text-left font-bold data-[focus]:bg-raised ${danger ? 'text-live-text' : 'text-fg'}`}>
        {label}
      </button>
    </MenuItem>
  )
}
