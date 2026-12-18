import * as AccordionPrimitive from '@radix-ui/react-accordion'
import { Plus } from 'lucide-react'
import { cn } from '@/lib/utils'

const Accordion = AccordionPrimitive.Root

const AccordionItem = ({ className, ...props }) => (
  <AccordionPrimitive.Item
    className={cn(
      'border-b border-[#d9e5e0] transition-colors duration-300',
      className
    )}
    {...props}
  />
)

const AccordionTrigger = ({ className, children, ...props }) => (
  <AccordionPrimitive.Header>
    <AccordionPrimitive.Trigger
      className={cn(
        'w-full flex justify-between items-center text-left py-6 sm:py-7 font-medium text-[length:clamp(18px,2.2vw,26px)] tracking-[-0.02em] text-[#141311] cursor-pointer bg-transparent border-0 gap-4 group',
        className
      )}
      {...props}
    >
      {children}
      <span className="w-9 h-9 rounded-full border border-[#c9d9d3] grid place-items-center flex-shrink-0 transition-all duration-300 group-hover:bg-[#141311] group-hover:border-[#141311] group-hover:text-white">
        <Plus
          size={17}
          strokeWidth={1.5}
          className="transition-transform duration-500 group-data-[state=open]:rotate-45"
        />
      </span>
    </AccordionPrimitive.Trigger>
  </AccordionPrimitive.Header>
)

const AccordionContent = ({ className, children, ...props }) => (
  <AccordionPrimitive.Content
    className={cn(
      'overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down',
      className
    )}
    {...props}
  >
    <div className="pb-7 pr-12 max-w-[760px]">{children}</div>
  </AccordionPrimitive.Content>
)

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent }
