import { MotionConfig } from 'framer-motion'
import { Route, Routes } from 'react-router-dom'
import { DesignSystemPreview } from './pages/DesignSystemPreview'

/**
 * Root application shell configuring Framer Motion accessibility preferences and client routes.
 */
function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Routes>
        <Route path="/" element={<DesignSystemPreview />} />
      </Routes>
    </MotionConfig>
  )
}

export default App
