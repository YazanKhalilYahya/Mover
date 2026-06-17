"use client";

import { motion } from "motion/react";

const testimonials = [
  {
    name: "Nadia K.",
    quote:
      "Die Abstimmung war von Anfang an klar, freundlich und sehr organisiert. Dadurch lief der eigentliche Umzug deutlich entspannter.",
    role: "Privatumzug",
  },
  {
    name: "Daniel R.",
    quote:
      "Schnelle Rückmeldung, pünktliches Team und ein Ablauf, der nicht improvisiert wirkte. Genau das wollten wir.",
    role: "Büroumzug",
  },
  {
    name: "Meral A.",
    quote:
      "Besonders stark war die Vorbereitung. Man hatte das Gefühl, dass jeder Schritt schon vorher sauber durchdacht war.",
    role: "Wohnungsumzug",
  },
];

export default function TestimonialsSection() {
  return (
    <section
      id="bewertungen"
      className="section section-testimonials"
      aria-labelledby="testimonials-heading"
    >
      <div className="container">
        <motion.div
          className="section-heading"
          initial={{ opacity: 0, x: -48 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.32 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="eyebrow">Kundenstimmen</p>
          <h2 id="testimonials-heading">
            Was Kundinnen und Kunden besonders schätzen
          </h2>
          <p>
            Gute Rückmeldungen entstehen dort, wo Kommunikation, Planung und
            Durchführung als Ganzes funktionieren.
          </p>
        </motion.div>

        <div className="testimonials-grid">
          {testimonials.map((item, index) => (
            <motion.article
              key={item.name}
              className="testimonial-card"
              initial={{ opacity: 0, x: index % 2 === 0 ? 44 : -44 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.22 }}
              transition={{
                duration: 0.68,
                delay: index * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <p className="testimonial-quote">“{item.quote}”</p>
              <div className="testimonial-meta">
                <strong>{item.name}</strong>
                <span>{item.role}</span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
