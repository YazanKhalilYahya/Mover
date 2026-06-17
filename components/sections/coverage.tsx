"use client";

import { motion } from "motion/react";

const coverageAreas = [
  {
    title: "Frankfurt am Main",
    description:
      "Zentrale Einsätze in Frankfurt mit klarer Zeitplanung, direkter Abstimmung und passenden Lösungen für Privat- und Firmenumzüge.",
  },
  {
    title: "Rhein-Main-Gebiet",
    description:
      "Auch im Umland begleiten wir Umzüge mit abgestimmter Route, sinnvoller Vorbereitung und einem Ablauf, der verlässlich organisiert bleibt.",
  },
  {
    title: "Fernumzüge",
    description:
      "Für längere Strecken wird der Ablauf so vorbereitet, dass Übergänge, Zeiten und Transport sauber aufeinander abgestimmt sind.",
  },
];

const coveragePoints = [
  "Frankfurt am Main",
  "Offenbach",
  "Eschborn",
  "Bad Homburg",
  "Neu-Isenburg",
  "Darmstadt",
  "Wiesbaden",
  "Mainz",
];

export default function Coverage() {
  return (
    <section
      id="gebiete"
      className="section section-coverage"
      aria-labelledby="coverage-heading"
    >
      <div className="container coverage-layout">
        <motion.div
          className="section-heading coverage-heading-block"
          initial={{ opacity: 0, x: -48 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.32 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="eyebrow">Gebiete</p>
          <h2 id="coverage-heading">
            Umzüge in Frankfurt und im gesamten Rhein-Main-Gebiet
          </h2>
          <p>
            Gute Erreichbarkeit bedeutet nicht nur viele Orte abzudecken,
            sondern jeden Einsatz so vorzubereiten, dass Route, Zeitfenster und
            Kommunikation sauber zusammenpassen.
          </p>
        </motion.div>

        <div className="coverage-grid">
          {coverageAreas.map((area, index) => (
            <motion.article
              key={area.title}
              className="coverage-card"
              initial={{ opacity: 0, x: index % 2 === 0 ? -48 : 48 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.22 }}
              transition={{
                duration: 0.68,
                delay: index * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <span className="coverage-card-index">0{index + 1}</span>
              <h3>{area.title}</h3>
              <p>{area.description}</p>
            </motion.article>
          ))}
        </div>

        <div className="coverage-feature-panel">
          <motion.div
            className="coverage-feature-copy"
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.24 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="eyebrow">Regionale Stärke</p>
            <h3>Kurze Wege in der Abstimmung, klare Wege in der Umsetzung</h3>
            <p>
              Gerade bei Umzügen im Ballungsraum ist Übersicht entscheidend.
              Deshalb werden Einsatzort, Verkehrsweg, Umfang und Zeitfenster
              früh eingeordnet, damit der Ablauf vor Ort ruhig und kontrolliert
              bleibt.
            </p>

            <ul className="feature-list coverage-list">
              {coveragePoints.map((city) => (
                <li key={city}>{city}</li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            className="coverage-image-wrap"
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.24 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          >
            <img
              src="/images/coverage-image.png"
              alt="Umzugswagen und Kartons als visuelle Darstellung des Einsatzgebiets"
              className="coverage-image"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
