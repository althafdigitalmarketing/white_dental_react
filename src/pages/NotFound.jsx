import { Link } from 'react-router-dom'
import { ArrowUpRight, Home } from 'lucide-react'
import Seo from '@/components/shared/Seo'

export default function NotFound() {
  return (
    <>
      <Seo
        title="Page Not Found | White Dental Clinic"
        description="The page you are looking for could not be found."
        path="/404"
        noIndex
      />
      <section className="relative min-h-[78vh] bg-[#0f1c19] text-white flex items-center overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse at 70% 20%, rgba(255,255,255,.10) 0%, transparent 60%)' }}
        />
        <div className="relative container-x py-24 text-center">
          <span className="font-serif italic text-[clamp(72px,14vw,160px)] leading-none text-white/25">404</span>
          <h1 className="text-[length:clamp(28px,4vw,52px)] leading-[1.05] tracking-[-0.035em] font-medium mt-2 mb-4">
            This page could not be <span className="font-serif italic font-normal">found.</span>
          </h1>
          <p className="text-white/65 max-w-[460px] mx-auto leading-[1.8] text-[14px] sm:text-[15px] mb-8">
            The link may be out of date, or the page may have moved. Let's get you back to your smile.
          </p>
          <Link
            to="/"
            className="group inline-flex items-center gap-3 rounded-full bg-white text-[#141311] pl-6 pr-2 py-2 text-[12.5px] font-semibold transition-all duration-300 hover:bg-white/90 hover:scale-[0.97]"
          >
            <Home size={15} strokeWidth={1.75} aria-hidden="true" />
            Back to Home
            <span className="w-8 h-8 rounded-full bg-[#141311] text-white grid place-items-center transition-transform duration-300 group-hover:rotate-45">
              <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
            </span>
          </Link>
        </div>
      </section>
    </>
  )
}
