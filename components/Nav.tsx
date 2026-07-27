"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { JollyRogerEmblem } from "./icons";
import { ThemeToggle } from "./ThemeToggle";
import { LanguageToggle } from "./LanguageToggle";
import { useLanguage } from "@/lib/LanguageContext";

export function Nav() {
  const [open, setOpen] = useState(false);
  const { t } = useLanguage();

  const links = [
    { href: "#log-book", label: t.nav.logBook },
    { href: "#arsenal", label: t.nav.arsenal },
    { href: "#treasures", label: t.nav.treasures },
    { href: "#honors", label: t.nav.honors },
    { href: "#contact", label: t.nav.contact },
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-ink-3/60 bg-ink/80 backdrop-blur-md">
      <nav className="mx-auto flex max-w-content items-center justify-between px-6 py-4 sm:px-10">
        <a
          href="#top"
          className="flex items-center gap-2.5 text-foam"
          onClick={() => setOpen(false)}
        >
          <JollyRogerEmblem className="h-7 w-7 text-gold" />
          <span className="font-mono text-xs tracking-[0.2em] uppercase">
            {t.profile.shortName}
          </span>
        </a>

        <div className="flex items-center gap-3 sm:gap-6">
          <ul className="hidden items-center gap-8 sm:flex">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-mist transition-colors hover:text-gold"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <LanguageToggle />
            <ThemeToggle />
          </div>

          <button
            type="button"
            aria-label={open ? t.ui.closeMenu : t.ui.openMenu}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="text-foam sm:hidden"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {open && (
        <ul className="flex flex-col gap-1 border-t border-ink-3/60 bg-ink px-6 py-4 sm:hidden">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="block py-2.5 font-mono text-xs uppercase tracking-[0.18em] text-mist hover:text-gold"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
