import { Slot } from '@radix-ui/react-slot'
import { cva } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2.5 rounded-full font-semibold text-[13px] tracking-[0.01em] transition-all duration-300 cursor-pointer border disabled:opacity-50 disabled:pointer-events-none active:scale-[0.97]',
  {
    variants: {
      variant: {
        primary: 'bg-[#141311] text-white border-[#141311] hover:bg-[#1f5f56] hover:border-[#1f5f56] hover:scale-[0.965]',
        secondary: 'bg-transparent border-[#b9cdc6] text-[#141311] hover:border-[#141311] hover:bg-[#141311] hover:text-white hover:scale-[0.965]',
        'on-image': 'bg-white text-[#141311] border-white hover:bg-white/85 hover:scale-[0.965]',
      },
      size: {
        default: 'px-7 py-[15px]',
        sm: 'px-5 py-2.5 text-xs',
        nav: 'px-5 py-2.5 text-xs',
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
