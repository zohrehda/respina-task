import { memo } from 'react'
import { Link, useMatches } from 'react-router-dom'

function Breadcrumbs() {
  const matches = useMatches()
  const crumbs = matches.at(-1)?.handle?.crumbs ?? []

  return (
    <nav aria-label="Breadcrumb" className="mb-4 text-sm text-gray-500">
      {crumbs.map((crumb, i) => (
        <span key={crumb.label}>
          {i > 0 && <span className="mx-2">/</span>}
          {crumb.to ? (
            <Link to={crumb.to} className="text-primary hover:underline">
              {crumb.label}
            </Link>
          ) : (
            <span className="text-gray-800">{crumb.label}</span>
          )}
        </span>
      ))}
    </nav>
  )
}


export default memo(Breadcrumbs)