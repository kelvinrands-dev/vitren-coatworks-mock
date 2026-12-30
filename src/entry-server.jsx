import { renderToString } from 'react-dom/server'
import { Navigate, Route, Routes, StaticRouter } from 'react-router-dom'
import ScrollManager from './components/layout/ScrollManager'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import ConceptPill from './components/layout/ConceptPill'
import HomePage from './pages/Home/HomePage'
import ServicesPage from './pages/Services/ServicesPage'
import WorkPage from './pages/Work/WorkPage'
import QuotePage from './pages/Quote/QuotePage'

export function render(url) {
  return renderToString(
    <StaticRouter location={url}>
      <ScrollManager />
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/work" element={<WorkPage />} />
        <Route path="/quote" element={<QuotePage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Footer />
      <ConceptPill />
    </StaticRouter>,
  )
}
