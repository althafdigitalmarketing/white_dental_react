import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Layout from '@/components/layout/Layout'
import Home from '@/pages/Home'

// Route-level code splitting — secondary pages load on demand
const About        = lazy(() => import('@/pages/About'))
const Treatments   = lazy(() => import('@/pages/Treatments'))
const WhyUs        = lazy(() => import('@/pages/WhyUs'))
const Gallery      = lazy(() => import('@/pages/Gallery'))
const Testimonials = lazy(() => import('@/pages/Testimonials'))
const Contact      = lazy(() => import('@/pages/Contact'))
const Privacy      = lazy(() => import('@/pages/Privacy'))
const NotFound     = lazy(() => import('@/pages/NotFound'))

function PageLoader() {
  return (
    <div
      style={{
        minHeight: '60vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#4F665F',
        fontSize: '14px',
      }}
      aria-label="Loading page"
    >
      Loading…
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/"             element={<Home />} />
            <Route path="/about"        element={<About />} />
            <Route path="/treatments"   element={<Treatments />} />
            <Route path="/why-us"       element={<WhyUs />} />
            <Route path="/gallery"      element={<Gallery />} />
            <Route path="/testimonials" element={<Testimonials />} />
            <Route path="/team"         element={<Navigate to="/#team" replace />} />
            <Route path="/contact"      element={<Contact />} />
            <Route path="/privacy"      element={<Privacy />} />
            <Route path="*"             element={<NotFound />} />
          </Routes>
        </Suspense>
      </Layout>
    </BrowserRouter>
  )
}
