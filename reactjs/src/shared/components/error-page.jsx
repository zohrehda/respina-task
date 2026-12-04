import { memo } from "react";
import { isRouteErrorResponse, Link, useRouteError } from 'react-router-dom'

function ErrorPage() {

    const error = useRouteError()
    const message = isRouteErrorResponse(error)
        ? `${error.status} ${error.statusText}`
        : error?.status === 404
            ? 'That record does not exist.'
            : error?.message || 'Something went wrong.'


    return <div role="alert" className="flex flex-wrap items-center justify-between gap-3 rounded-md border  border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
        <span>{message || 'Something went wrong.'}</span>
        <button onClick={() => window.location.reload()} className="rounded border border-red-300 px-3 py-1 font-medium hover:bg-red-100">
            Try again
        </button>
    </div>


}

export default memo(ErrorPage);