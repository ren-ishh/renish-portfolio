"use client";

import { Monogram } from "./Marks";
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
        <a className="brand" href="#home" onClick={() => setOpen(false)}>
          <Monogram />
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
          <a className="menu-contact" href="#contact" onClick={() => setOpen(false)}>
            Let’s talk <ArrowUpRight size={18} />
          </a>
        </nav>
        <div className="header-actions">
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
