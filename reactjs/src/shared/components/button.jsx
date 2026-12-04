import { memo } from "react"

const variants = {
  primary: 'bg-primary text-white hover:bg-primary-dark',
  danger: 'bg-error text-white hover:opacity-90',
  secondary: 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50',
}

function Button({ variant = 'primary', className = '', ...props }) {
  return (
    <button
      className={`rounded-md px-4 py-2 text-sm font-medium disabled:opacity-50 ${variants[variant]} ${className}`}
      {...props}
    />
  )
}

export default memo(Button)
