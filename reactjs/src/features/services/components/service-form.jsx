import { Form, Formik } from 'formik'
import * as Yup from 'yup'
import { Button, FormError, FormField } from '@/shared/components'
import { memo } from 'react'

const schema = Yup.object({
  name: Yup.string().trim().required('Name is required'),
  type: Yup.string().oneOf(['vps', 'cloud_server']).required(),
  status: Yup.string().oneOf(['active', 'suspended']).required(),

})

function ServiceForm({ onSubmit, onCancel }) {
  return (
    <Formik
      initialValues={{ name: '', type: 'vps', status: 'active' }}
      validationSchema={schema}
      onSubmit={async (values, { setStatus, resetForm }) => {
        setStatus(null)
        try {
          await onSubmit(values)
          resetForm()
        } catch (error) {
          setStatus(error.message)
        }
      }}
    >
      {({ isSubmitting, status }) => (
        <Form className="space-y-4 rounded-lg border bg-white p-4">
          <FormError message={status} />
          <div className="grid gap-4 sm:grid-cols-3">
            <FormField label="Name" name="name" />
            <FormField label="Type" name="type" as="select">
              <option value="vps">VPS</option>
              <option value="cloud_server">Cloud Server</option>
            </FormField>

            <FormField label="Status" name="status" as="select">
              <option value="active">Active</option>
              <option value="suspended">Suspended</option>
            </FormField>
          </div>
          <div className="flex gap-2">
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Saving…' : 'Add service'}
            </Button>
            <Button type="button" variant="secondary" onClick={onCancel}>
              Cancel
            </Button>
          </div>
        </Form>
      )}
    </Formik>
  )
}

export default memo(ServiceForm)
