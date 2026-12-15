import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { ArrowUp } from 'lucide-react'
import Navbar from './Navbar'
import Footer from './Footer'

export default function Layout({ children }) {
  const { pathname } = useLocation()
  const progressRef = useRef(null)
  const toTopRef = useRef(null)

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  // Progress bar + back-to-top
  useEffect(() => {
    const bar = progressRef.current
    const btn = toTopRef.current
    let tick = false

    const frame = () => {
      const y = window.scrollY
      const h = document.documentElement.scrollHeight - window.innerHeight
      if (bar) bar.style.transform = `scaleX(${h > 0 ? y / h : 0})`
      if (btn) btn.classList.toggle('show', y > 700)
      tick = false
    }

    const onScroll = () => {
      if (!tick) { tick = true; requestAnimationFrame(frame) }
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    frame()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Intersection observer for .reveal elements (re-runs on route change)
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    if (!els.length) return

    const io = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('visible')
          io.unobserve(e.target)
        }
      }),
      { threshold: 0.12 }
    )
    els.forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [pathname])

  return (
    <>
      <div ref={progressRef} className="progress-bar" aria-hidden="true" />
      <Navbar />
      <main>{children}</main>
      <Footer />
      <button
        ref={toTopRef}
        className="to-top"
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        <ArrowUp size={18} strokeWidth={1.75} aria-hidden="true" />
      </button>
    </>
  )
}
