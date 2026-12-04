import * as AccordionPrimitive from '@radix-ui/react-accordion'
import { Plus } from 'lucide-react'
import { cn } from '@/lib/utils'

const Accordion = AccordionPrimitive.Root

const AccordionItem = ({ className, ...props }) => (
  <AccordionPrimitive.Item
    className={cn(
      'border border-[#dfe9e6] rounded-[18px] overflow-hidden mb-3.5 bg-white transition-shadow duration-300 data-[state=open]:border-[#b9d3cc] data-[state=open]:shadow-[0_10px_30px_rgba(21,63,67,.06)]',
      className
    )}
    {...props}
  />
)

const AccordionTrigger = ({ className, children, ...props }) => (
  <AccordionPrimitive.Header>
    <AccordionPrimitive.Trigger
      className={cn(
        'w-full flex justify-between items-center text-left px-6 py-5 font-bold text-base text-[#153f43] cursor-pointer bg-transparent border-0 font-[Manrope] gap-4 group',
        className
      )}
      {...props}
    >
      {children}
      <Plus
        size={22}
        className="text-[#236b68] flex-shrink-0 transition-transform duration-300 group-data-[state=open]:rotate-45"
      />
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
    <div className="px-6 pb-6">{children}</div>
  </AccordionPrimitive.Content>
)

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent }
