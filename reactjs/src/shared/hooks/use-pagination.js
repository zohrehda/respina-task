import { useSearchParams } from 'react-router-dom'

export function usePagination(defaultLimit = 10) {
  const [params, setParams] = useSearchParams()
  const page = Math.max(1, Number(params.get('page')) || 1)
  const limit = Number(params.get('per_page')) || defaultLimit

  const setPage = (next) =>
    setParams((prev) => {
      const copy = new URLSearchParams(prev)
      copy.set('page', next)
      return copy
    })

  return { page, limit, setPage }
}
