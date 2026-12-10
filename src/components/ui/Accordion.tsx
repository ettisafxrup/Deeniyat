import * as AccordionPrimitive from '@radix-ui/react-accordion';
import { ChevronDown } from 'lucide-react';
import type { ReactNode } from 'react';

export type AccordionItem = {
  value: string;
  title: string;
  content: ReactNode;
};

export function Accordion({
  items,
  defaultValue,
}: {
  items: AccordionItem[];
  defaultValue?: string;
}) {
  return (
    <AccordionPrimitive.Root
      type="single"
      collapsible
      defaultValue={defaultValue}
      className="border-t border-line"
    >
      {items.map((item) => (
        <AccordionPrimitive.Item key={item.value} value={item.value} className="border-b border-line">
          <AccordionPrimitive.Header>
            <AccordionPrimitive.Trigger className="flex w-full items-center justify-between gap-4 py-5 text-left text-[15px] font-medium text-forest transition-colors hover:text-forest-soft">
              {item.title}
              <ChevronDown className="h-4 w-4 shrink-0 transition-transform duration-200 data-[state=open]:rotate-180" />
            </AccordionPrimitive.Trigger>
          </AccordionPrimitive.Header>
          <AccordionPrimitive.Content className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
            <div className="pb-5 pr-8 text-[14px] leading-relaxed text-ink-soft">{item.content}</div>
          </AccordionPrimitive.Content>
        </AccordionPrimitive.Item>
      ))}
    </AccordionPrimitive.Root>
  );
}
