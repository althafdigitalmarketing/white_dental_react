import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'

export default function CtaBanner({ title, subtitle, btnLabel = 'Book an Appointment ↗', btnTo = '/contact' }) {
  return (
    <section className="bg-gradient-to-br from-[#236b68] to-[#153f43] py-20 text-center text-white">
      <div className="w-[min(1160px,92%)] mx-auto">
        <h2 className="text-[clamp(28px,3.5vw,44px)] font-extrabold mb-3.5">{title}</h2>
        {subtitle && <p className="text-white/78 text-[15px] mb-8">{subtitle}</p>}
        <Button variant="white" size="default" asChild>
          <Link to={btnTo}>{btnLabel}</Link>
        </Button>
      </div>
    </section>
  )
}
