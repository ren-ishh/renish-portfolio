"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";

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
    function update() {
      header.current?.classList.toggle("scrolled", window.scrollY > 4);
      let current = "home";
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= window.innerHeight * 0.35) current = section.id;
      }
      setActive(current);
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    // Decode the other background before the first switch without competing with the hero.
    const image = new Image();
    image.fetchPriority = "low";
    image.src = document.documentElement.dataset.theme === "dark" ? "/alpine.webp" : "/night.webp";
    void image.decode().catch(() => {});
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
    if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      applyTheme();
      return;
    }
    document.startViewTransition(applyTheme);
  }

  return (
    <header ref={header}
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false);
      }}
    >
      <div className="wrap header-inner">
        <a className="brand" href="#home" onClick={() => setOpen(false)}>
          <svg viewBox="0 0 40 40" width="36" height="36" fill="none" aria-hidden="true">
            <path
              fill="currentColor"
              d="M3 11 11 3h14a12 12 0 0 1 3 23.6L38 37H26L12 20h13a4.5 4.5 0 0 0 0-9Z"
            />
            <path fill="#1547bc" d="m12 20 6.7 8.15L12 37H3Z" />
            <path className="fold" fill="var(--accent)" d="m3 17 9-6v18l-9 8Z" />
          </svg>
          Renish R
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
        </nav>
        <div className="header-actions">
          <button
            className="icon-btn theme"
            onClick={toggleTheme}
            aria-label="Toggle light and dark mode"
          >
            <Moon size={16} />
            <Sun size={17} />
          </button>
          <a href="#contact" className="pill talk" onClick={() => setOpen(false)}>
            Let’s talk <ArrowUpRight size={18} />
          </a>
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
