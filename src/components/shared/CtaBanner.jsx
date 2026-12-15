import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function CtaBanner({ title, subtitle, btnLabel = 'Book an Appointment', btnTo = '/contact', headingClassName }) {
  return (
    <section className="bg-gradient-to-br from-[#236b68] to-[#153f43] py-14 sm:py-16 lg:py-20 text-center text-white">
      <div className="w-[min(1160px,92%)] mx-auto">
        <h2
          className={`leading-[1.1] font-extrabold mb-3 ${headingClassName ?? ''}`.trim()}
          style={headingClassName ? undefined : { fontSize: 'clamp(26px, 3.5vw, 44px)' }}
        >{title}</h2>
        {subtitle && (
          <p className="text-white/78 mb-6 sm:mb-8 max-w-[580px] mx-auto leading-[1.7]" style={{ fontSize: 'clamp(13px, 1.2vw, 16px)' }}>
            {subtitle}
          </p>
        )}
        <Button variant="on-image" size="default" asChild className="min-h-[48px]">
          <Link to={btnTo}>
            {btnLabel} <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
          </Link>
        </Button>
      </div>
    </section>
  )
}
