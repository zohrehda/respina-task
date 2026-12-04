import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { createService, getCustomerServices, updateService } from '@/features/services/api/service-api'

export const useCustomerServices = (customerId, { page, limit }) =>
  useQuery({
    queryKey: ['services', customerId, { page, limit }],
    queryFn: () => getCustomerServices(customerId, { page, limit }),
    placeholderData: keepPreviousData,
  })

export function useCreateService(customerId) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (values) => createService(customerId, { ...values, customer_id: customerId }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['services', customerId] }),
  })
}

export function useUpdateService(customerId) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, ...body }) => updateService(id, body),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['services', customerId] }),
  })
}
