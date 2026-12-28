"use client";

import { Monogram } from "./Marks";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const links = ["Home", "Skills", "Projects", "Lab", "Activity", "About"];

export default function Navbar() {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const nav = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = nav.current!;
    function align() {
      const link = el.querySelector<HTMLElement>("[aria-current]");
      if (!link || !link.offsetWidth) {
        el.removeAttribute("data-tracking");
        return;
      }
      el.style.setProperty("--pill-x", link.offsetLeft + "px");
      el.style.setProperty("--pill-width", link.offsetWidth + "px");
      el.dataset.tracking = "true";
    }
    align();
    const observer = new ResizeObserver(align);
    observer.observe(el);
    return () => observer.disconnect();
  }, [active]);

  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>("main > section");
    const greeting = document.querySelector<HTMLElement>("#home .hello");
    const brand = header.current?.querySelector<HTMLElement>(".brand");
    const identity = header.current?.querySelector<HTMLElement>(".brand-identity");
    const avatar = identity?.querySelector<HTMLElement>(".brand-avatar");
    const actions = header.current?.querySelector<HTMLElement>(".header-actions");
    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    function update() {
      frame = 0;
      const bar = header.current;
      bar?.classList.toggle("scrolled", window.scrollY > 4);
      if (bar && greeting) {
        // Hand off the live greeting to its visual twin in the header,
        // starting at the original position and shrinking into the brand slot.
        const h = bar.getBoundingClientRect();
        const g = greeting.getBoundingClientRect();
        const start = h.bottom + 18;
        const distance = 18 + Math.max(g.height, 40);
        const progress = Math.min(1, Math.max(0, (start - g.top) / distance));
        const ease = (value: number) => value * value * (3 - 2 * value);
        const blend = reducedMotion.matches
          ? Number(progress >= 0.5)
          : ease(Math.min(1, Math.max(0, (progress - 0.14) / 0.22)));
        const sourceBlend = reducedMotion.matches
          ? blend
          : ease(Math.min(1, progress / 0.18));
        const travel = reducedMotion.matches ? blend : ease(progress);
        bar.style.setProperty("--identity-blend", String(blend));
        bar.style.setProperty("--identity-progress", String(travel));
        greeting.style.setProperty("--identity-blend", String(sourceBlend));
        if (brand && identity && avatar && actions) {
          const target = brand.getBoundingClientRect();
          const navRect = nav.current?.getBoundingClientRect();
          const rightEdge = navRect?.width ? navRect.left : actions.getBoundingClientRect().left;
          const maxScale = Math.max(1, (rightEdge - target.left - 6) / identity.offsetWidth);
          const sourceScale = Math.min(1.65, maxScale, g.height / avatar.offsetHeight);
          const offset = (g.top + g.height / 2 - target.top - target.height / 2) * (1 - travel);
          bar.style.setProperty("--identity-offset", `${offset}px`);
          bar.style.setProperty("--identity-scale", String(1 + (sourceScale - 1) * (1 - travel)));
        }
      }
      let current = "home";
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= window.innerHeight * 0.35) current = section.id;
      }
      setActive(current);
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    update();
    const observer = new ResizeObserver(schedule);
    if (header.current) observer.observe(header.current);
    if (greeting) observer.observe(greeting);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    reducedMotion.addEventListener("change", schedule);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      reducedMotion.removeEventListener("change", schedule);
      greeting?.style.removeProperty("--identity-blend");
    };
  }, []);

  function applyTheme() {
    const root = document.documentElement;
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    try {
      localStorage.setItem("theme", root.dataset.theme);
    } catch {
      /* The theme still works with storage disabled. */
    }
  }

  function toggleTheme() {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      applyTheme();
      return;
    }
    function changeWithEclipse() {
      applyTheme();
      header.current?.querySelector(".lens svg")?.animate(
        [
          { offset: 0.25, filter: "drop-shadow(0 0 4px #fff9)" },
          { offset: 0.44, filter: "drop-shadow(0 0 2px #ffcb75) drop-shadow(0 0 5px #ffaf41)" },
          { offset: 0.68, filter: "drop-shadow(0 0 4px #fff9)" },
        ],
        { duration: 620 },
      );
    }
    if (document.startViewTransition) document.startViewTransition(changeWithEclipse);
    else changeWithEclipse();
  }

  return (
    <header ref={header}
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false);
      }}
    >
      <div className="wrap header-inner">
        <a className="brand" href="#home" aria-label="Renish R, home" onClick={() => setOpen(false)}>
          <span className="brand-mark" aria-hidden="true"><Monogram /></span>
          <span className="brand-identity" aria-hidden="true">
            <span className="brand-avatar">
              <Image src="/renish.webp" alt="" width={36} height={36} unoptimized />
            </span>
            <span>Hey, I’m <strong>Renish R</strong></span>
          </span>
        </a>
        <nav ref={nav} id="nav" className={open ? "glass open" : "glass"} aria-label="Main">
          {links.map((label) => (
            <a
              key={label}
              href={`#${label.toLowerCase()}`}
              onClick={() => setOpen(false)}
              aria-current={active === label.toLowerCase() ? "location" : undefined}
            >
              {label}
            </a>
          ))}
          <a className="menu-contact" href="#contact" onClick={() => setOpen(false)}>
            Let’s talk <ArrowUpRight size={18} />
          </a>
        </nav>
        <div className="header-actions">
          <a href="#contact" className="pill talk" onClick={() => setOpen(false)}>
            Let’s talk <ArrowUpRight size={18} />
          </a>
          <button
            className="theme"
            onClick={toggleTheme}
            aria-label="Toggle light and dark mode"
          >
            <span className="sky" aria-hidden="true">
              <span>Dark</span><span>Light</span>
            </span>
            <span className="lens" aria-hidden="true">
              <svg viewBox="0 0 32 32" width="24" height="24">
                <defs>
                  <mask id="eclipse">
                    <rect width="32" height="32" fill="white" />
                    <circle className="shadow-disc" cx="16" cy="16" r="10.2" fill="black" />
                  </mask>
                </defs>
                <circle className="disc" cx="16" cy="16" r="11" fill="white" mask="url(#eclipse)" />
                <path className="rays" stroke="white" strokeWidth="2" strokeLinecap="round"
                  d="M16 2v3m0 22v3M2 16h3m22 0h3M6 6l2 2m16 16 2 2M6 26l2-2M24 8l2-2" />
              </svg>
            </span>
          </button>
          <button
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-expanded={open}
            aria-controls="nav"
            className="icon-btn glass menu"
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}
