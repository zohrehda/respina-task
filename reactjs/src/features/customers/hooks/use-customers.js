import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { createCustomer, getCustomer, getCustomers } from '../api/customer-api'

export const useCustomers = ({ page, limit }) =>
  useQuery({
    queryKey: ['customers','list', { page, limit }],
    queryFn: () => getCustomers({ page, limit }),
    placeholderData: keepPreviousData,
  })

export const useCustomer = (id) =>
  useQuery({ queryKey: ['customers','details', id], queryFn: () => getCustomer(id) })

export function useCreateCustomer() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: createCustomer,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['customers'] }),
  })
}
