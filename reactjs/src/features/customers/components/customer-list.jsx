import { Link } from 'react-router-dom'
import { Button, DataList } from '@/shared/components'
import { usePagination } from '@/shared/hooks/use-pagination'
import { useCustomers } from '../hooks/use-customers'
import { memo } from 'react'

const columns = [
  { key: 'first_name', header: 'First name' },
  { key: 'last_name', header: 'Last name' },
  { key: 'email', header: 'Email' },
  { key: 'mobile', header: 'Mobile' },
  {
    key: 'created_at', header: 'Created at', render: (row) => (new Date(row.created_at)).toLocaleString()
  },

  {
    key: 'actions',
    header: '',
    render: (row) => (
      <Link to={`/customer/${row.id}`} className="text-primary hover:underline">
        Details
      </Link>
    ),
  },
]

function CustomerList() {
  const { page, limit, setPage } = usePagination()
  const query = useCustomers({ page, limit })

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Customers</h2>
        <Button ><Link to='/customer/create' >New Customer</Link></Button>
      </div>
      <DataList query={query} columns={columns} page={page} limit={limit} onPageChange={setPage} emptyText="No customers yet." />
    </section>
  )
}
export default memo(CustomerList);
