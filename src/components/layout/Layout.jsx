import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { ArrowUp } from 'lucide-react'
import Navbar from './Navbar'
import Footer from './Footer'

export default function Layout({ children }) {
  const { pathname, hash } = useLocation()
  const progressRef = useRef(null)
  const toTopRef = useRef(null)

  // Scroll to top on route change — or to the anchored section when a hash
  // is present (e.g. /#team).
  useEffect(() => {
    if (hash) {
      const id = hash.slice(1)
      const t = setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, 140)
      return () => clearTimeout(t)
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])

  // Progress bar + back-to-top
  useEffect(() => {
    const bar = progressRef.current
    const btn = toTopRef.current
    let tick = false

    const frame = () => {
      const y = window.scrollY
      const h = document.documentElement.scrollHeight - window.innerHeight
      if (bar) bar.style.transform = `scaleX(${h > 0 ? Math.min(1, y / h) : 0})`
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

  // Intersection observer for .reveal elements — also picks up elements added
  // later (lazy routes, Suspense) via MutationObserver.
  useEffect(() => {
    const io = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('visible')
          io.unobserve(e.target)
        }
      }),
      { threshold: 0.12 },
    )

    const observeAll = (root = document) => {
      root.querySelectorAll?.('.reveal:not(.visible)').forEach(el => io.observe(el))
      if (root.classList?.contains('reveal') && !root.classList.contains('visible')) io.observe(root)
    }

    const mo = new MutationObserver(mutations => {
      mutations.forEach(m => {
        m.addedNodes.forEach(node => {
          if (node.nodeType === 1) observeAll(node)
        })
      })
    })

    // Run after the new route has committed to the DOM
    const raf = requestAnimationFrame(() => observeAll())
    mo.observe(document.body, { childList: true, subtree: true })

    return () => {
      cancelAnimationFrame(raf)
      mo.disconnect()
      io.disconnect()
    }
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
        <ArrowUp size={18} strokeWidth={1.5} aria-hidden="true" />
      </button>
    </>
  )
}
