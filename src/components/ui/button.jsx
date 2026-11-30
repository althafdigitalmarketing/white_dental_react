import { Slot } from '@radix-ui/react-slot'
import { cva } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-3 rounded-full font-bold text-sm transition-all duration-200 cursor-pointer border-0 disabled:opacity-50 disabled:pointer-events-none',
  {
    variants: {
      variant: {
        primary: 'bg-[#153f43] text-white hover:bg-[#236b68] hover:-translate-y-0.5',
        ghost: 'border border-[#c9d9d5] text-[#153f43] bg-white/65 hover:bg-white',
        teal: 'bg-[#236b68] text-white hover:bg-[#1d5a57] hover:-translate-y-px',
        white: 'bg-white text-[#153f43] hover:bg-[#e8f5f2] hover:-translate-y-0.5',
        'outline-white': 'border border-white/45 text-white bg-transparent hover:bg-white/10',
      },
      size: {
        default: 'px-6 py-[15px]',
        sm: 'px-4 py-2 text-xs',
        nav: 'px-4 py-2 text-xs font-bold',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'default',
    },
  }
)

export function Button({ className, variant, size, asChild = false, ...props }) {
  const Comp = asChild ? Slot : 'button'
  return (
    <Comp className={cn(buttonVariants({ variant, size }), className)} {...props} />
  )
}
