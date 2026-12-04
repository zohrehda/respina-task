import { memo } from 'react'
import { NavLink } from 'react-router-dom'

const menu = [
  { to: '/customers', label: 'Customers' },
]

function Sidebar({ open, onClose }) {
  return (
    <>
      {open && <div className="fixed inset-0 z-10 bg-black/40 md:hidden" onClick={onClose} />}
      <aside
        className={`fixed inset-y-0 left-0 z-20 w-56 transform border-r bg-white pt-16 transition md:static md:translate-x-0 md:pt-4 ${open ? 'translate-x-0' : '-translate-x-full'
          }`}
      >
        <nav className="flex flex-col gap-1 px-3">
          {menu.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end
              onClick={onClose}
              className={({ isActive }) =>
                `rounded-md px-3 py-2 text-sm ${isActive ? 'bg-primary/10 font-medium text-primary' : 'text-gray-700 hover:bg-gray-100'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </aside>
    </>
  )
}

export default memo(Sidebar)