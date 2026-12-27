"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";

const links = ["Home", "Projects", "Activity", "Skills", "About"];

export default function Navbar() {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);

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

  function toggleTheme() {
    const root = document.documentElement;
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    try {
      localStorage.setItem("theme", root.dataset.theme);
    } catch {
      /* The theme still works with storage disabled. */
    }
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
        <nav id="nav" className={open ? "glass open" : "glass"} aria-label="Main">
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
            className="icon-btn glass theme"
            onClick={toggleTheme}
            aria-label="Toggle light and dark mode"
          >
            <Moon size={20} />
            <Sun size={21} />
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
