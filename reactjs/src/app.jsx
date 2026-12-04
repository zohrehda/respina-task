import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom'
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClient } from '@/shared/api/query-client'
import AppLayout from '@/shared/components/layout/app-layout'
import { CustomerCreatePage, CustomerDetailPage, CustomerListPage } from '@/features/customers'
import ErrorPage from './shared/components/error-page'

const customers = { label: 'Customers', to: '/customers' }

const router = createBrowserRouter([
  {
    element: <AppLayout />,
    errorElement: <ErrorPage />,
    children: [
      {
        path: '/',
        element: <Navigate to="/customers" replace />,

      },
      {
        path: '/customers',
        element: <CustomerListPage />,
        handle: { crumbs: [customers] },
        //  loader: ({ request }) => queryClient.fetchQuery(customerListQuery(getPageFromRequest(request))),

      },
      {
        path: '/customer/create',
        element: <CustomerCreatePage />,
        handle: { crumbs: [customers, { label: 'New customer' }] },
      },
      {
        path: '/customer/:id',
        element: <CustomerDetailPage />,
        handle: { crumbs: [customers, { label: 'Details' }] },
      },
    ],
  },
])

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  )
}
