"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { NavItem } from "@/types";
import "@/styles/navbar.css";

/** Navigation items for the main site. */
const NAV_ITEMS: NavItem[] = [
  { label: "Beranda",         href: "/"                                  },
  { label: "Peta",            href: "/peta"                              },
  { label: "Tentang Kami",    href: "/about"                             },
  { label: "Hubungi Kami",    href: "/contact"                           },
  { label: "Sensus Literasi", href: "https://sensus.literasibandung.id"  },
];

/**
 * Sticky navbar that transitions from transparent to navy on scroll.
 * Includes a mobile hamburger drawer.
 */
export default function Navbar() {
  const pathname   = usePathname();
  const [scrolled, setScrolled]  = useState(false);
  const [menuOpen, setMenuOpen]  = useState(false);

  /** Track scroll position to toggle scrolled state at 60px. */
  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 60);
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    // eslint-disable-next-line react-hooks/set-state-in-effect
    handleScroll(); // run once to set initial state
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  /** Close mobile menu on route change. */
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMenuOpen(false);
  }, [pathname]);

  /** Lock body scroll when mobile menu is open. */
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  /** Navbar is transparent only on the landing page — solid everywhere else. */
  const isLandingPage = pathname === "/";
  const isSolid = !isLandingPage || scrolled;

  return (
    <>
      <header
        className={`navbar ${isSolid ? "navbar--solid" : ""} ${menuOpen ? "navbar--menu-open" : ""}`}
        role="banner"
      >
        <div className="navbar__inner">
          {/* Logo */}
          <Link href="/" className="navbar__logo" aria-label="Literasi Bandung — Beranda">
            <img src="/images/logo-api.png" alt="Logo API" className="navbar__logo-img" />
            <span className="navbar__logo-text">
              Literasi<strong style={{ color: "var(--color-gold)" }}>Bandung</strong>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="navbar__links" aria-label="Menu utama">
            {NAV_ITEMS.map((item) => {
              const isExternal = item.href.startsWith("http");
              return isExternal ? (
                <a
                  key={item.href}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="navbar__link"
                >
                  {item.label}
                </a>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`navbar__link ${pathname === item.href ? "navbar__link--active" : ""}`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link href="/peta" className="btn btn-primary navbar__cta">
              Jelajahi Peta
            </Link>
          </nav>

          {/* Mobile hamburger */}
          <button
            className={`navbar__hamburger ${menuOpen ? "open" : ""}`}
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
            aria-expanded={menuOpen}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </header>

      {/* Mobile drawer overlay */}
      {menuOpen && (
        <div
          className="navbar__overlay"
          onClick={() => setMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Mobile drawer */}
      <nav
        className={`navbar__drawer ${menuOpen ? "navbar__drawer--open" : ""}`}
        aria-label="Menu mobile"
      >
        <div className="navbar__drawer-header">
          <Link href="/" className="navbar__logo">
            <img src="/images/logo-api.png" alt="Logo API" className="navbar__logo-img" />
            <span className="navbar__logo-text">
              Literasi<strong>Bandung</strong>
            </span>
          </Link>
        </div>

        <ul className="navbar__drawer-links">
          {NAV_ITEMS.map((item) => {
            const isExternal = item.href.startsWith("http");
            return (
              <li key={item.href}>
                {isExternal ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="navbar__drawer-link"
                    onClick={() => setMenuOpen(false)}
                  >
                    {item.label}
                  </a>
                ) : (
                  <Link
                    href={item.href}
                    className={`navbar__drawer-link ${pathname === item.href ? "navbar__drawer-link--active" : ""}`}
                    onClick={() => setMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            );
          })}
        </ul>

        <div className="navbar__drawer-footer">
          <Link href="/peta" className="btn btn-primary" style={{ width: "100%", justifyContent: "center" }}>
            Jelajahi Peta →
          </Link>
        </div>
      </nav>
    </>
  );
}
