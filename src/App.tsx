import { Navigate, Route, Routes } from 'react-router'
import { SiteLayout } from './components/SiteLayout'
import { About } from './pages/About'
import { Campus } from './pages/Campus'
import { Home } from './pages/Home'
import { Result } from './pages/Result'
import { Test } from './pages/Test'

function App() {
  return (
    <SiteLayout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/tes" element={<Test />} />
        <Route path="/hasil" element={<Result />} />
        <Route path="/kampus" element={<Campus />} />
        <Route path="/tentang" element={<About />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </SiteLayout>
  )
}

export default App
