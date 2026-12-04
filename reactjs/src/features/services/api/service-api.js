import { http } from '@/shared/api/http-client'

export const getCustomerServices = (customerId, params) =>
  http(`/customers/${customerId}/services`, { params })
export const createService = (customerId, body) =>
  http(`/customers/${customerId}/services/`, { method: 'POST', body })
export const updateService = (id, body) => http(`/services/${id}/`, { method: 'PATCH', body })
