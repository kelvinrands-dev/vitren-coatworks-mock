import { Suspense, lazy } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import ScrollManager from './components/layout/ScrollManager'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import ConceptPill from './components/layout/ConceptPill'
import HomePage from './pages/Home/HomePage'

const ServicesPage = lazy(() => import('./pages/Services/ServicesPage'))
const WorkPage = lazy(() => import('./pages/Work/WorkPage'))

function RoutePlaceholder({ title }) {
  return (
    <main>
      <h1>{title}</h1>
    </main>
  )
}

function RouteFallback() {
  return <main className="min-h-[70svh] bg-graphite" aria-busy="true" />
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollManager />
      <Navbar />
      <Suspense fallback={<RouteFallback />}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/work" element={<WorkPage />} />
          <Route path="/quote" element={<RoutePlaceholder title="Get a Free Quote" />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
      <Footer />
      <ConceptPill />
    </BrowserRouter>
  )
}
