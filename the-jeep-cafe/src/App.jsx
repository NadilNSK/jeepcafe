import { lazy, Suspense } from 'react'
import { MotionConfig } from 'framer-motion'
import { Navigate, Route, Routes } from 'react-router-dom'
import { HomePage } from './pages/HomePage'

const DesignSystemPreview = lazy(() =>
  import('./pages/DesignSystemPreview').then((module) => ({
    default: module.DesignSystemPreview,
  })),
)

function RouteFallback() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="min-h-screen bg-canvas flex items-center justify-center text-cream-muted font-sans text-xs uppercase tracking-[0.24em]"
    >
      Loading...
    </div>
  )
}

/**
 * Root application shell configuring Framer Motion accessibility preferences and routes.
 */
function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route
          path="/design-system"
          element={
            <Suspense fallback={<RouteFallback />}>
              <DesignSystemPreview />
            </Suspense>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </MotionConfig>
  )
}

export default App
