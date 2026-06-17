import Link from "next/link";
import Image from "next/image";

export default function SiteFooter() {
  return (
    <footer
      id="kontakt"
      className="site-footer"
    >
      <div className="container footer-grid">
        <div className="footer-brand">
          <div className="brand-mark footer-brand-mark">
            <span
              className="brand-logo"
              aria-hidden="true"
            >
              <Image
                src="/images/mover-logo.png"
                alt="brand-logo"
                width={65}
                height={65}
                className="brand-logo-image"
                priority
              />
            </span>

            <span className="brand-copy">
              <strong>MOVER</strong>
              <span>Umzüge in Frankfurt und Umgebung</span>
            </span>
          </div>

          <p>
            Planbare Umzüge für Privatkunden, Familien und Unternehmen mit
            klarer Kommunikation, sauberer Ausführung und flexibler
            Terminplanung.
          </p>
        </div>

        <div className="footer-column">
          <h3>Kontakt</h3>
          <ul
            className="footer-list"
            role="list"
          >
            <li>
              <a href="tel:+496912345678">+49 69 123 45 678</a>
            </li>
            <li>
              <a href="mailto:info@velora-umzuege.de">info@mover.de</a>
            </li>
            <li>Frankfurt am Main, Hessen</li>
            <li>Mo–Sa · 08:00–18:00</li>
          </ul>
        </div>

        <div className="footer-column">
          <h3>Leistungen</h3>
          <ul
            className="footer-list"
            role="list"
          >
            <li>
              <a href="#services">Privatumzug</a>
            </li>
            <li>
              <a href="#services">Büroumzug</a>
            </li>
            <li>
              <a href="#services">Verpackungsservice</a>
            </li>
            <li>
              <a href="#services">Montage &amp; Lagerung</a>
            </li>
          </ul>
        </div>

        <div className="footer-column">
          <h3>Rechtliches</h3>
          <ul
            className="footer-list"
            role="list"
          >
            <li>
              <Link href="/impressum">Impressum</Link>
            </li>
            <li>
              <Link href="/datenschutz">Datenschutz</Link>
            </li>
            <li>
              <a href="#buchung">Termin anfragen</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>© 2026 MOVER. Alle Rechte vorbehalten.</p>
        <p>Versichert · Transparent · Regional</p>
      </div>
    </footer>
  );
}
