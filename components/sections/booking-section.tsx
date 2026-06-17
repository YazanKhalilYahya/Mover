import BookingForm from "@/components/booking/booking-form";

export default function BookingSection() {
  return (
    <section
      id="buchung"
      className="section section-booking"
      aria-labelledby="booking-heading"
    >
      <div className="container booking-grid">
        <div className="booking-copy">
          <p className="eyebrow">Anfrage</p>
          <h2 id="booking-heading">
            Starten Sie Ihre Anfrage mit den wichtigsten Umzugsdaten
          </h2>
          <p>
            Das Formular ist in zwei klare Schritte aufgeteilt, damit die
            Anfrage schnell ausgefüllt werden kann und trotzdem alle wichtigen
            Informationen sauber erfasst werden.
          </p>

          <div className="booking-copy-cards">
            <div className="booking-copy-card">
              <strong>Schneller Einstieg</strong>
              <span>
                Zuerst Kontaktdaten und Route, danach die Details zum Umzug.
              </span>
            </div>

            <div className="booking-copy-card">
              <strong>Strukturierter Ablauf</strong>
              <span>
                Alle Angaben sind so geordnet, dass sie intern direkt
                weiterverarbeitet werden können.
              </span>
            </div>

            <div className="booking-copy-card">
              <strong>Persönliche Rückmeldung</strong>
              <span>
                Nach Eingang Ihrer Anfrage meldet sich das Team zeitnah zur
                Bestätigung und Abstimmung.
              </span>
            </div>
          </div>
        </div>

        <div className="booking-form-panel">
          <BookingForm />
        </div>
      </div>
    </section>
  );
}
