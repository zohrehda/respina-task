import { Form, Formik } from 'formik'
import * as Yup from 'yup'
import { Button, FormError, FormField } from '@/shared/components'
import { memo } from 'react'

const schema = Yup.object({
  first_name: Yup.string().trim().required('First name is required'),
  last_name: Yup.string().trim().required('Last name is required'),
  email: Yup.string().email('Enter a valid email').required('Email is required'),
  mobile: Yup.string()
    .matches(/^\+?[0-9\s-]{7,15}$/, 'Enter a valid mobile number')
    .required('Mobile is required'),
})

function CustomerForm({ onSubmit }) {
  return (
    <Formik
      initialValues={{ first_name: '', last_name: '', email: '', mobile: '' }}
      validationSchema={schema}
      onSubmit={async (values, { setStatus }) => {
        setStatus(null)
        try {
          await onSubmit(values)
        } catch (error) {
          setStatus( Object.values(error.response?.data || {}).flat())
        }
      }}
    >
      {({ isSubmitting, status }) => (
        <Form className="max-w-lg space-y-4 rounded-lg border bg-white p-4 md:p-6">
          <FormError message={status} />
          <FormField label="First name" name="first_name" />
          <FormField label="Last name" name="last_name" />
          <FormField label="Email" name="email" type="email" />
          <FormField label="Mobile" name="mobile" type="tel" />
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Saving…' : 'Create customer'}
          </Button>
        </Form>
      )}
    </Formik>
  )
}

export default memo(CustomerForm);
