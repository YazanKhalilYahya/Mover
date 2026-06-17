"use client";

import { motion } from "motion/react";

const services = [
  {
    title: "Privatumzüge",
    description:
      "Geplante Umzüge für Wohnungen, Häuser und Familien mit ruhiger Abstimmung und nachvollziehbarem Ablauf.",
  },
  {
    title: "Firmen- und Büroumzüge",
    description:
      "Strukturierte Gewerbeumzüge mit Fokus auf Timing, Koordination und minimale Unterbrechung im Betrieb.",
  },
  {
    title: "Verpackung & Montage",
    description:
      "Unterstützung bei Kartons, Schutzmaterial, Möbelmontage und Demontage für einen sauberen Gesamtprozess.",
  },
  {
    title: "Nah- und Fernumzüge",
    description:
      "Planbare Lösungen für kürzere und längere Strecken mit abgestimmter Route und transparenter Vorbereitung.",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="section section-services"
      aria-labelledby="services-heading"
    >
      <div className="container">
        <motion.div
          className="section-heading"
          initial={{ opacity: 0, x: -48 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.32 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="eyebrow">Leistungen</p>
          <h2 id="services-heading">
            Leistungen, die den Umzug wirklich einfacher machen
          </h2>
          <p>
            Der Schwerpunkt liegt nicht nur auf dem Transport, sondern auf einem
            Ablauf, der vom ersten Formular bis zur Durchführung professionell
            wirkt.
          </p>
        </motion.div>

        <div className="services-grid">
          {services.map((service, index) => (
            <motion.article
              key={service.title}
              className="service-card"
              initial={{ opacity: 0, x: index % 2 === 0 ? -56 : 56 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.22 }}
              transition={{
                duration: 0.7,
                delay: index * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <span className="service-card-index">0{index + 1}</span>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </motion.article>
          ))}
        </div>

        <div className="services-feature-panel">
          <motion.div
            className="services-feature-image-wrap"
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.24 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          >
            <img
              src="/images/secon-carton-track-image.png"
              alt="Illustration eines Umzugswagens mit Kartons und Möbeln"
              className="services-feature-image"
            />
          </motion.div>

          <motion.div
            className="services-feature-copy"
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.24 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="eyebrow">Planung mit Übersicht</p>
            <h3>
              Ein professioneller Umzug beginnt lange vor dem Transporttag
            </h3>
            <p>
              Gute Vorbereitung reduziert Stress, verhindert Missverständnisse
              und schafft einen Ablauf, bei dem Zuständigkeiten und Reihenfolge
              klar bleiben.
            </p>
            <ul className="feature-list">
              <li>Klare Erfassung von Route und Umzugsgröße</li>
              <li>Passende Leistungen für Wohnung, Haus oder Büro</li>
              <li>Mehr Übersicht bei Zeitfenstern und Zusatzwünschen</li>
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
