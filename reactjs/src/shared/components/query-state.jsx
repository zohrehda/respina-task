import Button from './button'
import { memo } from 'react'


function QueryState({ query, children }) {
  if (query.isPending) {
    return (
      <div className="flex justify-center p-8" role="status" aria-label="Loading">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-gray-200 border-t-primary" />
      </div>
    )
  }

  if (query.isError) {
    return (
      <div className="rounded-md bg-error/10 p-4 text-sm text-error">
        <p className="mb-2">{query.error.message}</p>
        <Button variant="danger" onClick={() => query.refetch()}>
          Try again
        </Button>
      </div>
    )
  }

  return children(query.data)
}


export default memo(QueryState)