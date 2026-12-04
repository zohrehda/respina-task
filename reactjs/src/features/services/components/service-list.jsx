import { useState } from 'react'
import { Button, DataList, Switch } from '@/shared/components'
import { usePagination } from '@/shared/hooks/use-pagination'
import ServiceForm from './service-form'
import {
  useCreateService,
  useCustomerServices,
  useUpdateService,
} from '../hooks/use-services'

function ServiceList({ customerId }) {
  const [showForm, setShowForm] = useState(false)
  const { page, limit, setPage } = usePagination(5)
  const query = useCustomerServices(customerId, { page, limit })
  const create = useCreateService(customerId)
  const update = useUpdateService(customerId)

  const columns = [
    { key: 'name', header: 'Name' },
    { key: 'type', header: 'Type' },
    {
      key: 'status',
      header: 'Status',
      render: (row) => (
        <div className="flex items-center gap-2">
          <Switch
            label={`Toggle ${row.name}`}
            checked={row.status === 'active'}
            disabled={update.isPending && update.variables?.id === row.id}
            onChange={(on) => update.mutate({ id: row.id, status: on ? 'active' : 'suspended' })}
          />
          <span className="capitalize">{row.status}</span>
        </div>
      ),
    },
    {
      key: 'created_at', header: 'Created at', render: (row) => (new Date(row.created_at)).toLocaleString()
    },

  ]

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Services</h2>
        {!showForm && <Button onClick={() => setShowForm(true)}>New service</Button>}
      </div>

      {showForm && (
        <ServiceForm
          onCancel={() => setShowForm(false)}
          onSubmit={async (values) => {
            await create.mutateAsync(values)
            setShowForm(false)
          }}
        />
      )}

      {update.isError && (
        <p className="rounded-md bg-error/10 p-3 text-sm text-error">{update.error.message}</p>
      )}

      <DataList query={query} columns={columns} page={page} limit={limit} onPageChange={setPage} emptyText="No services yet." />
    </section>
  )
}

export default (ServiceList)