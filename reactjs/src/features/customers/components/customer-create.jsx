import { useNavigate } from 'react-router-dom'
import  CustomerForm  from './customer-form'
import { useCreateCustomer } from '../hooks/use-customers'
import { memo } from 'react'

function CustomerCreate() {
  const navigate = useNavigate()
  const { mutateAsync } = useCreateCustomer()

  const handleSubmit = async (values) => {
    const customer = await mutateAsync(values)
    navigate(customer?.id ? `/customer/${customer.id}` : '/customers')
  }

  return <CustomerForm onSubmit={handleSubmit} />
}

export default memo(CustomerCreate);