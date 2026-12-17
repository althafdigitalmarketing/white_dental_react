import { cn } from '@/lib/utils'

export function Card({ className, ...props }) {
  return (
    <div
      className={cn('bg-white border border-[#e4e2dc] rounded-[20px] overflow-hidden', className)}
      {...props}
    />
  )
}

export function CardContent({ className, ...props }) {
  return <div className={cn('p-6', className)} {...props} />
}
