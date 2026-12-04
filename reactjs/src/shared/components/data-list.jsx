import { Pagination } from '@/shared/components'
import { QueryState } from '@/shared/components'
import { memo } from 'react'


function DataList({ query, columns, page, limit, onPageChange, emptyText = 'Nothing here yet.' }) {
  return (
    <QueryState query={query}>
      {({ results, count }) => (
        <div className={query.isPlaceholderData ? 'opacity-60' : ''}>
          <div className="overflow-x-auto rounded-lg border border-gray-200 bg-white">
            <table className="min-w-full divide-y divide-gray-200 text-sm">
              <thead className="bg-gray-50 text-left text-gray-600">
                <tr>
                  {columns.map((c) => (
                    <th key={c.key} className="px-4 py-3 font-medium">
                      {c.header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {results.length === 0 && (
                  <tr>
                    <td colSpan={columns.length} className="px-4 py-6 text-center text-gray-500">
                      {emptyText}
                    </td>
                  </tr>
                )}
                {results.map((row) => (
                  <tr key={row.id}>
                    {columns.map((c) => (
                      <td key={c.key} className="px-4 py-3">
                        {c.render ? c.render(row) : row[c.key]}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Pagination page={page} limit={limit} total={count} onChange={onPageChange} />
        </div>
      )}
    </QueryState>
  )
}

export default memo(DataList)