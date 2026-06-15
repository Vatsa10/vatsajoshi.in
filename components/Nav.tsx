"use client";

import { useState, useEffect, useCallback } from "react";
import { GithubLogo, LinkedinLogo } from "@phosphor-icons/react";

const NAV_LINKS = [
  { href: "/about", label: "About" },
  { href: "/experience", label: "Experience" },
  { href: "/projects", label: "Projects" },
];

export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const close = useCallback(() => setMenuOpen(false), []);

  return (
    <>
      <nav className="nav">
        <div className="nav-inner">
          <a href="/" className="nav-logo no-line">
            VATSA<span>JOSHI</span>
          </a>

          <div className="nav-links">
            {NAV_LINKS.map((l) => (
              <a key={l.href} href={l.href} className="no-line">
                {l.label}
              </a>
            ))}
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 0 }}>
            <a
              href="https://linkedin.com/in/vatsa-joshi"
              target="_blank"
              rel="noopener"
              className="nav-cta no-line"
              style={{ borderRight: "none" }}
              aria-label="LinkedIn"
            >
              <LinkedinLogo size={16} weight="fill" color="#fff" />
            </a>
            <a
              href="https://github.com/Vatsa10"
              target="_blank"
              rel="noopener"
              className="nav-cta no-line"
              style={{ borderRight: "none" }}
              aria-label="GitHub"
            >
              <GithubLogo size={16} weight="fill" color="#fff" />
            </a>
            <button
              className={`hamburger${menuOpen ? " open" : ""}`}
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </nav>

      <div className={`mobile-nav${menuOpen ? " open" : ""}`}>
        {NAV_LINKS.map((l) => (
          <a key={l.href} href={l.href} onClick={close} className="no-line">
            {l.label}
          </a>
        ))}
        <a href="/about#contact" onClick={close} className="no-line">
          [ CONTACT ]
        </a>
      </div>
    </>
  );
}
