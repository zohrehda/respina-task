import { useParams } from 'react-router-dom'
import { QueryState } from '@/shared/components'
import { useCustomer } from '../hooks/use-customers'
import { ServiceList } from '@/features/services'
import { memo } from 'react'

function CustomerDetails() {
  const { id } = useParams()
  const query = useCustomer(id)

  return (
    <div className="space-y-8">
      <QueryState query={query}>
        {(customer) => (
          <section className="rounded-lg border bg-white p-4 md:p-6">
            <h2 className="mb-3 text-xl font-semibold">
              {customer.first_name} {customer.last_name}
            </h2>
            <dl className="grid gap-2 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-gray-500">Email</dt>
                <dd>{customer.email}</dd>
              </div>
              <div>
                <dt className="text-gray-500">Mobile</dt>
                <dd>{customer.mobile}</dd>
              </div>
            </dl>
          </section>
        )}
      </QueryState>

      <ServiceList customerId={id} />
    </div>
  )
}


export default memo(CustomerDetails);