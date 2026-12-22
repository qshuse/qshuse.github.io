"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Globe2, Menu, X } from "lucide-react";
import { locales, type dictionaries, type Locale } from "@/lib/content";

type Props = { locale: Locale; nav: (typeof dictionaries)[Locale]["nav"] };

export function Navigation({ locale, nav }: Props) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>("main section[id]"));
    function update() {
      const reached = sections.filter((section) => section.getBoundingClientRect().top < 155);
      setActive(reached.at(-1)?.id ?? "home");
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-white/90 backdrop-blur-lg"
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          document.getElementById("toggle-nav")?.focus();
        }
      }}>
      <div className="shell header-row">
        <div className="flex items-center gap-4 sm:gap-6">
          <a href="#home" aria-label="Trần Thái Quốc" onClick={() => setOpen(false)}
            className="inline-flex shrink-0 rounded-xl">
            <Image src="/nimbus-mark.png" width={44} height={44} alt="" unoptimized loading="eager"
              className="size-10 rounded-xl bg-slate-50 sm:size-11" />
          </a>
          <nav aria-label={nav.language} className="languages flex items-center">
            <Globe2 size={17} className="mr-1 hidden sm:block" />
            {locales.map((language) => (
              <Link key={language} href={`/${language}#${active}`} lang={language} hrefLang={language}
                aria-label={language === "en" ? "English" : "Tiếng Việt"}
                aria-current={language === locale ? "page" : undefined}
                className="px-1.5 py-3">{language.toUpperCase()}</Link>
            ))}
          </nav>
        </div>
        <nav className={`main-links ${open ? "is-open" : ""}`} id="navigation" aria-label={nav.label}>
          {(["home", "skills", "stack", "experience", "projects", "research"] as const).map((id) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)}
              aria-current={active === id ? "location" : undefined}>{nav[id]}</a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href="#contact" className="button cta" onClick={() => setOpen(false)}>
            {nav.contact}<ArrowUpRight size={18} />
          </a>
          <button type="button" aria-label={nav.menu} id="toggle-nav" aria-expanded={open}
            aria-controls="navigation" className="menu p-2" onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}
