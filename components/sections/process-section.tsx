"use client";

import { motion } from "motion/react";

const processSteps = [
  {
    title: "Anfrage senden",
    description:
      "Sie übermitteln die wichtigsten Angaben zu Route, Termin und Leistungswunsch direkt über das Formular.",
  },
  {
    title: "Details abstimmen",
    description:
      "Das Team prüft Aufwand, Verfügbarkeit und sinnvolle Leistungen und meldet sich mit der nächsten Abstimmung.",
  },
  {
    title: "Umzug durchführen",
    description:
      "Am Umzugstag läuft der Einsatz nach einem klaren Plan, damit Zeit, Reihenfolge und Übergaben stimmen.",
  },
];

export default function ProcessSection() {
  return (
    <section
      id="ablauf"
      className="section section-process"
      aria-labelledby="process-heading"
    >
      <div className="container">
        <motion.div
          className="section-heading"
          initial={{ opacity: 0, x: 48 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.32 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="eyebrow">Ablauf</p>
          <h2 id="process-heading">
            Ein strukturierter Weg von der Anfrage bis zum Umzug
          </h2>
          <p>
            Weniger Unsicherheit entsteht dort, wo der Ablauf einfach, sichtbar
            und professionell vorbereitet bleibt.
          </p>
        </motion.div>

        <div className="process-grid">
          {processSteps.map((step, index) => (
            <motion.article
              key={step.title}
              className="process-card"
              initial={{ opacity: 0, x: index % 2 === 0 ? -52 : 52 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.22 }}
              transition={{
                duration: 0.68,
                delay: index * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <span className="process-card-number">0{index + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
