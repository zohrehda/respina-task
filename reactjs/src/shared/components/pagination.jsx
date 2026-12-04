import { Button } from '@/shared/components'
import { memo } from 'react'

function Pagination({ page, limit, total, onChange }) {
  const pages = Math.max(1, Math.ceil(total / limit))

  return (
    <div className="flex items-center justify-between pt-4 text-sm text-gray-600">
      <span>
        Page {page} of {pages}
      </span>
      <div className="flex gap-2">
        <Button variant="secondary" disabled={page <= 1} onClick={() => onChange(page - 1)}>
          Previous
        </Button>
        <Button variant="secondary" disabled={page >= pages} onClick={() => onChange(page + 1)}>
          Next
        </Button>
      </div>
    </div>
  )
}
export default memo(Pagination)
