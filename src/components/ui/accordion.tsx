"use client";

import * as React from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface AccordionContextValue {
  openItem: string | null;
  toggle: (value: string) => void;
}

const AccordionContext = React.createContext<AccordionContextValue | null>(
  null
);

function useAccordion() {
  const ctx = React.useContext(AccordionContext);
  if (!ctx) {
    throw new Error("Accordion components must be used inside <Accordion />");
  }
  return ctx;
}

/* Root */
interface AccordionProps {
  children: React.ReactNode;
  defaultValue?: string;
}

export function Accordion({ children, defaultValue }: AccordionProps) {
  const [openItem, setOpenItem] = React.useState<string | null>(
    defaultValue ?? null
  );

  const toggle = (value: string) => {
    setOpenItem((prev) => (prev === value ? null : value));
  };

  return (
    <AccordionContext.Provider value={{ openItem, toggle }}>
      <div className="divide-y divide-neutral-200 dark:divide-neutral-800">
        {children}
      </div>
    </AccordionContext.Provider>
  );
}

/* Item */
interface AccordionItemProps {
  value: string;
  children: React.ReactNode;
}

export function AccordionItem({ value, children }: AccordionItemProps) {
  return (
    <div data-value={value} className="py-2">
      {children}
    </div>
  );
}

/* Trigger */
interface AccordionTriggerProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  value: string;
}

export function AccordionTrigger({
  value,
  className,
  children,
  ...props
}: AccordionTriggerProps) {
  const { openItem, toggle } = useAccordion();
  const isOpen = openItem === value;

  return (
    <button
      type="button"
      aria-expanded={isOpen}
      onClick={() => toggle(value)}
      className={cn(
        `
        flex w-full items-center justify-between gap-4
        py-4 text-left font-medium
        text-neutral-900 hover:text-emerald-600
        dark:text-neutral-100 dark:hover:text-emerald-400
        transition-colors
        `,
        className
      )}
      {...props}
    >
      <span>{children}</span>
      <ChevronDown
        className={cn(
          "h-5 w-5 transition-transform duration-200",
          isOpen && "rotate-180"
        )}
      />
    </button>
  );
}

/* Content */
interface AccordionContentProps {
  value: string;
  children: React.ReactNode;
}

export function AccordionContent({
  value,
  children,
}: AccordionContentProps) {
  const { openItem } = useAccordion();
  const isOpen = openItem === value;

  return (
    <div
      className={cn(
        `
        grid overflow-hidden transition-all duration-300 ease-in-out
        `,
        isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
      )}
    >
      <div className="overflow-hidden pb-4 text-sm text-neutral-600 dark:text-neutral-400">
        {children}
      </div>
    </div>
  );
}
