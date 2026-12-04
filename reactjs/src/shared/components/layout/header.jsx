import { memo } from "react"

function Header({ onMenuClick }) {
  return (
    <header className="flex h-14 items-center gap-3 bg-primary px-4 text-white">
      <button className="md:hidden" onClick={onMenuClick} aria-label="Open menu">
        ☰
      </button>
      <h1 className="text-lg font-semibold">Customer Manager</h1>
    </header>
  )
}

export default memo(Header)
