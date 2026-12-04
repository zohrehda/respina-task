import { useField } from 'formik'
import { memo } from 'react'


export const FormField = memo(({ label, as: As = 'input', children, ...props }) => {
  const [field, meta] = useField(props)
  const hasError = meta.touched && meta.error

  return (
    <label className="block">
      <span className="mb-1 block text-sm font-medium text-gray-700">{label}</span>
      <As
        {...field}
        {...props}
        className={`w-full rounded-md border px-3 py-2 text-sm focus:outline-none focus:ring-2 ${hasError ? 'border-error focus:ring-error/30' : 'border-gray-300 focus:ring-primary/30'
          }`}
      >
        {children}
      </As>
      {hasError && <span className="mt-1 block text-xs text-error">{meta.error}</span>}
    </label>
  )
}

)


export function FormError({ message }) {
 // console.log(message);

  if (!message) return null
  return <p className="rounded-md bg-error/10 p-3 text-sm text-error">{message}</p>
}
