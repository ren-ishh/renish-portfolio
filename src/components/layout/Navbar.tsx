"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";

const links = ["Home", "Skills", "Projects", "Activity", "About"];

export default function Navbar() {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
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

  function applyTheme() {
    const root = document.documentElement;
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    try {
      localStorage.setItem("theme", root.dataset.theme);
    } catch {
      /* The theme still works with storage disabled. */
    }
  }

  function toggleTheme(event: React.MouseEvent<HTMLButtonElement>) {
    if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      applyTheme();
      return;
    }
    const { left, top, width, height } = event.currentTarget.getBoundingClientRect();
    document.documentElement.style.setProperty(
      "--switch-origin",
      left + width / 2 + "px " + (top + height / 2) + "px",
    );
    document.startViewTransition(applyTheme);
  }

  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false);
      }}
    >
      <div className="wrap header-inner">
        <a className="brand" href="#home" onClick={() => setOpen(false)}>
          <svg viewBox="0 0 40 36" width="39" height="36" aria-hidden="true">
            <path
              fill="currentColor"
              d="M1 2h21c8 0 13 4 13 11 0 5-3 9-8 10l8 11H24L13 18h9c3 0 4-2 4-4.5S24 9 21 9H1zM1 13h9v21H1z"
            />
            <path fill="var(--accent)" d="M1 34h9l7-10-5-7z" />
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
