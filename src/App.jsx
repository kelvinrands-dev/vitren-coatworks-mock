import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'

function RoutePlaceholder({ title }) {
  return (
    <main className="min-h-screen p-8">
      <h1 className="text-2xl font-semibold">{title}</h1>
      <p className="mt-2 text-sm opacity-75">
        Vitren Coatworks route scaffold ready. Design system and UI pending Impeccable setup.
      </p>
    </main>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<RoutePlaceholder title="Vitren Coatworks" />} />
        <Route path="/services" element={<RoutePlaceholder title="Services & Packages" />} />
        <Route path="/work" element={<RoutePlaceholder title="Selected Studio Builds" />} />
        <Route path="/quote" element={<RoutePlaceholder title="Get a Free Quote" />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
