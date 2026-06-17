"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

const navItems = [
  { href: "#services", label: "Leistungen" },
  { href: "#ablauf", label: "Ablauf" },
  { href: "#bewertungen", label: "Bewertungen" },
  { href: "#kontakt", label: "Kontakt" },
];

export default function SiteHeader() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <a
        className="skip-link"
        href="#main-content"
      >
        Zum Inhalt springen
      </a>

      <header className="site-header">
        <div className="container header-inner">
          <Link
            href="/"
            className="brand-mark"
            aria-label="MOVER Startseite"
          >
            <span
              className="brand-logo"
              aria-hidden="true"
            >
              <Image
                src="/images/mover-logo.png"
                alt=""
                width={55}
                height={55}
                className="brand-logo-image"
                priority
              />
            </span>

            <span className="brand-copy">
              <strong>MOVER</strong>
              <span>Planbar. Sicher. Pünktlich.</span>
            </span>
          </Link>

          <nav
            className="desktop-nav"
            aria-label="Hauptnavigation"
          >
            <ul className="nav-list">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a href={item.href}>{item.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="header-actions">
            <a
              className="header-phone"
              href="tel:+496912345678"
            >
              +49 69 123 45 678
            </a>

            <a
              className="button button-primary header-cta"
              href="#buchung"
            >
              Termin anfragen
            </a>

            <button
              type="button"
              className="mobile-nav-toggle"
              aria-expanded={isOpen}
              aria-controls="mobile-nav-panel"
              aria-label={isOpen ? "Menü schließen" : "Menü öffnen"}
              onClick={() => setIsOpen((prev) => !prev)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>

        <AnimatePresence initial={false}>
          {isOpen ? (
            <motion.div
              id="mobile-nav-panel"
              className="mobile-nav-panel"
              initial={{ opacity: 0, y: -14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            >
              <nav
                className="container mobile-nav"
                aria-label="Mobile Hauptnavigation"
              >
                <ul className="mobile-nav-list">
                  {navItems.map((item) => (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        onClick={() => setIsOpen(false)}
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>

                <div className="mobile-nav-actions">
                  <a
                    className="button button-primary"
                    href="#buchung"
                    onClick={() => setIsOpen(false)}
                  >
                    Termin anfragen
                  </a>
                  <a
                    className="button button-secondary"
                    href="tel:+496912345678"
                  >
                    Jetzt anrufen
                  </a>
                </div>
              </nav>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </header>
    </>
  );
}
