"use client";

import { motion } from "motion/react";

export default function Hero() {
  return (
    <section
      id="top"
      className="hero-section hero-section-full"
      aria-labelledby="hero-heading"
    >
      <video
        className="hero-video-bg"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster="/images/secon-carton-track-image.png"
        src="/videos/hero-moving.mp4"
        aria-label="Velora Umzüge hero background video"
      />

      <div className="hero-video-dim" />
      <div className="hero-video-gradient" />

      <div className="container hero-full-inner">
        <div className="hero-top-row">
          <motion.div
            className="hero-glass-badge"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          >
            <span className="hero-glass-label">Umzugsservice</span>
            <strong>Planbar. Sicher. Pünktlich.</strong>
          </motion.div>

          <motion.div
            className="hero-glass-badge"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          >
            <span className="hero-glass-label">Standort</span>
            <strong>Frankfurt am Main & Umgebung</strong>
          </motion.div>
        </div>

        <motion.div
          className="hero-full-copy"
          initial={{ opacity: 0, y: 36 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="eyebrow">Velora Umzüge</p>

          <h1 id="hero-heading">
            Professionelle Umzüge mit klarer Planung und einem Auftritt, der
            schon vor dem ersten Termin Vertrauen schafft.
          </h1>

          <p className="hero-description hero-description-wide">
            Wir begleiten Privat- und Firmenumzüge in Frankfurt und Umgebung mit
            sauberer Abstimmung, festen Abläufen und einem Service, der modern
            wirkt, ohne unruhig zu sein.
          </p>

          <div className="hero-actions">
            <a
              href="#buchung"
              className="button button-primary"
            >
              Termin anfragen
            </a>
            <a
              href="#services"
              className="button button-secondary button-secondary-light"
            >
              Leistungen ansehen
            </a>
          </div>
        </motion.div>

        <div className="hero-bottom-stats">
          <motion.div
            className="hero-floating-stat"
            initial={{ opacity: 0, x: -32 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          >
            <strong>4.9★</strong>
            <span>Bewertung in Frankfurt</span>
          </motion.div>

          <motion.div
            className="hero-floating-stat"
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            <strong>+1.200</strong>
            <span>begleitete Umzüge</span>
          </motion.div>

          <motion.div
            className="hero-floating-stat"
            initial={{ opacity: 0, x: 32 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            <strong>FFM+</strong>
            <span>Frankfurt & Umgebung</span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/*"use client";

import { motion } from "motion/react";

export default function Hero() {
  return (
    <section
      className="hero-section"
      aria-labelledby="hero-heading"
    >
      <div className="hero-media-full">
        <video
          className="hero-video-full"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster="/images/secon-carton-track-image.png"
          src="/videos/hero-moving.mp4"
          aria-label="Velora Umzüge hero background video"
        />

        <div className="hero-media-overlay" />

        <div className="hero-badge-row">
          <motion.div
            className="hero-glass-badge"
            initial={{ opacity: 0, x: -24, y: 20 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{
              duration: 0.6,
              ease: [0.16, 1, 0.3, 1],
              delay: 0.15,
            }}
          >
            <span className="hero-glass-label">Umzugsservice</span>
            <strong>Planbar. Sicher. Pünktlich.</strong>
          </motion.div>

          <motion.div
            className="hero-glass-badge"
            initial={{ opacity: 0, x: 24, y: 20 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{
              duration: 0.6,
              ease: [0.16, 1, 0.3, 1],
              delay: 0.25,
            }}
          >
            <span className="hero-glass-label">Standort</span>
            <strong>Frankfurt am Main & Umgebung</strong>
          </motion.div>
        </div>
      </div>

      <div className="container hero-content-block hero-content-block-wide">
        <motion.div
          className="hero-copy-stack hero-copy-stack-wide"
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="eyebrow">Velora Umzüge</p>

          <h1 id="hero-heading">
            Professionelle Umzüge mit klarer Planung, starker Durchführung und
            einem modernen Auftritt, der Vertrauen schafft, bevor der erste
            Karton überhaupt bewegt wird.
          </h1>

          <p className="hero-description">
            Wir begleiten Privat- und Firmenumzüge in Frankfurt und Umgebung mit
            sauberer Struktur, verlässlicher Kommunikation und einem Ablauf, der
            nicht improvisiert wirkt, sondern von Anfang bis Ende durchdacht
            ist.
          </p>

          <div className="hero-actions">
            <a
              href="#buchung"
              className="button button-primary"
            >
              Termin anfragen
            </a>
            <a
              href="#services"
              className="button button-secondary"
            >
              Leistungen ansehen
            </a>
          </div>

          <div className="hero-bottom-grid hero-bottom-grid-wide">
            <div className="hero-stat-card">
              <span className="hero-stat-kicker">Schnelle Rückmeldung</span>
              <strong>Klare Antwort auf Ihre Anfrage</strong>
              <p>
                Wichtige Daten werden direkt erfasst, damit Termin, Route und
                Umfang früh eingeordnet werden können.
              </p>
            </div>

            <div className="hero-stat-card">
              <span className="hero-stat-kicker">Privat & Gewerblich</span>
              <strong>Passende Leistungen für jede Umzugsart</strong>
              <p>
                Ob Wohnung, Haus oder Büro: Der Ablauf bleibt nachvollziehbar,
                professionell vorbereitet und flexibel anpassbar.
              </p>
            </div>

            <div className="hero-stat-card">
              <span className="hero-stat-kicker">Lokal & Fernumzug</span>
              <strong>Frankfurt, Umgebung und weitere Strecken</strong>
              <p>
                Planung, Zeitfenster und Transport werden so abgestimmt, dass
                der Einsatz ruhig und kontrolliert abläuft.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}*/

/*"use client";

import { motion } from "motion/react";

export default function Hero() {
  return (
    <section
      className="hero-section"
      aria-labelledby="hero-heading"
    >
      <div className="hero-media-full">
        <video
          className="hero-video-full"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster="/images/secon-carton-track-image.png"
        >
          <source
            src="/videos/hero-moving.mp4"
            type="video/mp4"
          />
        </video>

        <div className="hero-media-overlay" />

        <div className="hero-badge-row">
          <motion.div
            className="hero-glass-badge"
            initial={{ opacity: 0, x: -24, y: 20 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
          >
            <span className="hero-glass-label">Umzugsservice</span>
            <strong>Planbar. Sicher. Pünktlich.</strong>
          </motion.div>

          <motion.div
            className="hero-glass-badge"
            initial={{ opacity: 0, x: 24, y: 20 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.25 }}
          >
            <span className="hero-glass-label">Standort</span>
            <strong>Frankfurt am Main & Umgebung</strong>
          </motion.div>
        </div>
      </div>

      <div className="container hero-content-block hero-content-block-wide">
        <motion.div
          className="hero-copy-stack hero-copy-stack-wide"
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="eyebrow">Velora Umzüge</p>

          <h1 id="hero-heading">
            Professionelle Umzüge mit klarer Planung, starker Durchführung und
            einem modernen Auftritt, der Vertrauen schafft, bevor der erste
            Karton überhaupt bewegt wird.
          </h1>

          <p className="hero-description">
            Wir begleiten Privat- und Firmenumzüge in Frankfurt und Umgebung mit
            sauberer Struktur, verlässlicher Kommunikation und einem Ablauf, der
            nicht improvisiert wirkt, sondern von Anfang bis Ende durchdacht
            ist.
          </p>

          <div className="hero-actions">
            <a
              href="#buchung"
              className="button button-primary"
            >
              Termin anfragen
            </a>
            <a
              href="#services"
              className="button button-secondary"
            >
              Leistungen ansehen
            </a>
          </div>

          <div className="hero-bottom-grid hero-bottom-grid-wide">
            <div className="hero-stat-card">
              <span className="hero-stat-kicker">Schnelle Rückmeldung</span>
              <strong>Klare Antwort auf Ihre Anfrage</strong>
              <p>
                Wichtige Daten werden direkt erfasst, damit Termin, Route und
                Umfang früh eingeordnet werden können.
              </p>
            </div>

            <div className="hero-stat-card">
              <span className="hero-stat-kicker">Privat & Gewerblich</span>
              <strong>Passende Leistungen für jede Umzugsart</strong>
              <p>
                Ob Wohnung, Haus oder Büro: Der Ablauf bleibt nachvollziehbar,
                professionell vorbereitet und flexibel anpassbar.
              </p>
            </div>

            <div className="hero-stat-card">
              <span className="hero-stat-kicker">Lokal & Fernumzug</span>
              <strong>Frankfurt, Umgebung und weitere Strecken</strong>
              <p>
                Planung, Zeitfenster und Transport werden so abgestimmt, dass
                der Einsatz ruhig und kontrolliert abläuft.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
*/
