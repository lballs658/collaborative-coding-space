import { Menu, X } from "lucide-react";
import { useState } from "react";
import { BrandMark, BrandName } from "@/components/brand";

const links = [
  { label: "Services", href: "/#services" },
  { label: "Tools", href: "/#tools" },
  { label: "Coverage", href: "/#coverage" },
  { label: "FAQ", href: "/#faq" },
  { label: "Contact", href: "/#contact" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-white/15 bg-ink text-white">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href="/" className="flex items-center gap-2 sm:gap-2.5">
          <BrandMark className="h-8 w-10 shrink-0 sm:h-10 sm:w-12" />
          <BrandName className="whitespace-nowrap text-[15px] sm:text-lg" />
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-base font-medium text-white/80 hover:text-white"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="tel:+15513201730"
            className="rounded-md bg-primary px-4 py-2 text-base font-semibold text-white hover:bg-primary-dark"
          >
            <span className="hidden sm:inline">551-320-1730</span>
            <span className="sm:hidden">Call</span>
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="grid h-10 w-10 place-items-center text-white md:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-white/15 bg-ink md:hidden">
          <div className="mx-auto flex max-w-6xl flex-col px-5 py-3">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="border-b border-white/10 py-3.5 text-lg font-medium text-white last:border-0"
              >
                {l.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
