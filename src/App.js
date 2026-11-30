import React, { Suspense } from 'react'
import ErrorBoundary from './ErrorBoundary'
const Button = React.lazy(() => import('MicroFrontend/Button'))

export default function App() {
  return (
    <div>
      App 2
      <ErrorBoundary fallback={<div>Failed to load remote Button</div>}>
        <Suspense fallback={<div>Loading remote Button...</div>}>
          <Button buttonName={"Hey there"} />
        </Suspense>
      </ErrorBoundary>
    </div>
  )
}