import Hero from "@/components/sections/hero";
import Services from "@/components/sections/services";
import Process from "@/components/sections/process-section";
import Coverage from "@/components/sections/coverage";
import Testimonials from "@/components/sections/testimonials-section";
import BookingSection from "@/components/sections/booking-section";

export default function Home() {
  return (
    <main id="main-content">
      <Hero />
      <Services />
      <Process />
      <Coverage />
      <Testimonials />
      <BookingSection />
    </main>
  );
}

/*
function Logo() {
  return (
    <svg
      viewBox="0 0 256 256"
      className="h-5 w-5"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M 128 192 L 128 256 L 64.5 256 L 32 223 L 0 192 L 0 128 L 64 128 Z M 256 192 L 256 256 L 192.5 256 L 160 223 L 128 192 L 128 128 L 192 128 Z M 128 64 L 128 128 L 64.5 128 L 32 95 L 0 64 L 0 0 L 64 0 Z M 256 64 L 256 128 L 192.5 128 L 160 95 L 128 64 L 128 0 L 192 0 Z"
        fill="#ffffff"
      />
    </svg>
  );
}

const links = ["leistungen", "ablauf", "gebiete", "kontakt"];

export default function Home() {
  return (
    <section className="relative h-screen w-full overflow-hidden bg-black">
      <video
        className="absolute inset-0 h-full w-full object-cover"
        autoPlay
        loop
        muted
        playsInline
        poster="/videos/hero-moving.mp4"
        src="/images/secon-carton-track-image.png"
        aria-label="Velora Umzüge hero background video"
      />

      <div className="absolute inset-0 bg-black/45" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/20 to-black/80" />

      <div className="absolute left-0 right-0 top-0 z-20 px-6 pt-6 md:px-10">
        <nav className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 rounded-full bg-neutral-900/90 py-3 pl-4 pr-6 backdrop-blur">
            <Logo />
            <span className="text-sm font-normal tracking-tight text-white">
              velora umzüge
            </span>
          </div>

          <div className="hidden items-center gap-1 rounded-full bg-neutral-900/90 px-3 py-2 backdrop-blur md:flex">
            {links.map((link) => (
              <a
                key={link}
                href={`#${link}`}
                className="rounded-full px-5 py-2 text-sm text-neutral-300 transition-colors hover:text-white"
              >
                {link}
              </a>
            ))}
          </div>

          <a
            href="#termin"
            className="rounded-full bg-white px-6 py-3 text-sm font-normal text-black transition-colors hover:bg-neutral-200"
          >
            termin anfragen
          </a>
        </nav>
      </div>

      <div className="relative h-full w-full">
        <h1 className="hero-title absolute left-4 top-[18%] text-[14vw] font-medium lowercase text-white md:left-10 md:text-[13vw]">
          stark
        </h1>

        <h1 className="hero-title absolute right-4 top-[38%] text-[14vw] font-medium lowercase text-white md:right-10 md:text-[13vw]">
          sicher
        </h1>

        <h1 className="hero-title absolute left-[18%] top-[58%] text-[14vw] font-medium lowercase text-white md:left-[28%] md:text-[13vw]">
          umziehen
        </h1>

        <p className="absolute left-6 top-[46%] max-w-[280px] text-[15px] leading-snug text-white/90 md:left-10 md:max-w-[320px]">
          velora begleitet privat- und firmenumzüge in frankfurt und umgebung
          mit klarer planung, verlässlichen crews und festen zeitfenstern
        </p>

        <div className="absolute left-6 top-[72%] z-10 flex flex-wrap gap-3 md:left-10">
          <a
            href="#termin"
            className="rounded-full bg-white px-6 py-3 text-sm font-normal text-black transition-colors hover:bg-neutral-200"
          >
            kostenlose anfrage
          </a>
          <a
            href="tel:+496900000000"
            className="rounded-full bg-neutral-900/90 px-6 py-3 text-sm font-normal text-white backdrop-blur transition-colors hover:text-white"
          >
            jetzt anrufen
          </a>
        </div>

        <div className="absolute right-6 top-[14%] md:right-24">
          <div className="flex items-center justify-end gap-3">
            <div className="hidden h-px w-24 rotate-[20deg] bg-white/40 md:block" />
            <div className="text-4xl font-medium tracking-tight md:text-5xl">
              4.9★
            </div>
          </div>
          <p className="mt-1 text-right text-xs text-white/70 md:text-sm">
            bewertung in frankfurt
          </p>
        </div>

        <div className="absolute bottom-20 left-6 md:bottom-24 md:left-20">
          <div className="flex items-center gap-3">
            <div className="text-4xl font-medium tracking-tight md:text-5xl">
              +1.200
            </div>
            <div className="hidden h-px w-24 rotate-[-20deg] bg-white/40 md:block" />
          </div>
          <p className="mt-1 text-xs text-white/70 md:text-sm">
            umzüge begleitet
          </p>
        </div>

        <div className="absolute bottom-16 right-6 md:bottom-20 md:right-20">
          <div className="flex items-center justify-end gap-3">
            <div className="hidden h-px w-24 rotate-[-20deg] bg-white/40 md:block" />
            <div className="text-4xl font-medium tracking-tight md:text-5xl">
              ffm+
            </div>
          </div>
          <p className="mt-1 text-right text-xs text-white/70 md:text-sm">
            frankfurt & umgebung
          </p>
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-b from-transparent to-black" />
    </section>
  );
}
*/
/*import Hero from "@/components/sections/hero";
import Services from "@/components/sections/services";
import ProcessSection from "@/components/sections/process-section";
import TestimonialsSection from "@/components/sections/testimonials-section";
import BookingSection from "@/components/sections/booking-section";

export default function HomePage() {
  return (
    <main id="main-content">
      <Hero />
      <Services />
      <ProcessSection />
      <TestimonialsSection />
      <BookingSection />
    </main>
  );
}
*/
