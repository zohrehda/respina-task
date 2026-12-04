import { http } from '@/shared/api/http-client'

export const getCustomers = (params) => http('/customers', { params })
export const getCustomer = (id) => http(`/customers/${id}`)
export const createCustomer = (body) => http('/customers/', { method: 'POST', body })
