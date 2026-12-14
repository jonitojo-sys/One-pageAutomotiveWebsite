"use client";

import { useState, useEffect } from "react";
import { Phone, Mail, MapPin, Clock, ChevronDown, ExternalLink, Menu, X } from "lucide-react";
import { INVENTORY } from "./inventory";

const NAV_LINKS = [
  { label: "Over ons", href: "#over-ons" },
  { label: "Specialisme", href: "#specialisme" },
  { label: "Werkwijze", href: "#werkwijze" },
  { label: "Aanbod", href: "#aanbod" },
  { label: "Contact", href: "#contact" },
];

const EXPERTISE = [
  {
    name: "Saab-specialist",
    desc: "Gedegen kennis van Saab, van techniek en onderhoud tot de aandachtspunten van ieder model.",
    img: INVENTORY[1].img,
    alt: INVENTORY[1].title,
  },
  {
    name: "BMW & Volvo",
    desc: "Veel ervaring met BMW en Volvo, opgebouwd vanuit jarenlange interesse en praktijkkennis.",
    img: INVENTORY[2].img,
    alt: INVENTORY[2].title,
  },
  {
    name: "Alle merken",
    desc: "Wij zijn niet merkgebonden. Ook voor een Renault, Peugeot, Volkswagen of ander merk bent u welkom.",
    img: INVENTORY[6].img,
    alt: INVENTORY[6].title,
  },
  {
    name: "Passie & kwaliteit",
    desc: "Begonnen door passie, groeien door kwaliteit. Dat merkt u aan onze aandacht voor iedere auto.",
    img: INVENTORY[13].img,
    alt: INVENTORY[13].title,
  },
];

const STEPS = [
  {
    num: "01",
    title: "Selectie",
    desc: "Elk voertuig wordt persoonlijk geselecteerd op kwaliteit, historie en staat van onderhoud.",
  },
  {
    num: "02",
    title: "Inspectie",
    desc: "Direct bij binnenkomst volgt een grondige technische keuring op alle bekende zwakke punten van het model.",
  },
  {
    num: "03",
    title: "Presentatie",
    desc: "Iedere auto wordt netjes gepoetst en staat verzorgd en droog opgesteld in onze showroom.",
  },
  {
    num: "04",
    title: "Aflevering",
    desc: "Wij bespreken de aflevering persoonlijk. Garantie is mogelijk via een passend garantiepakket, in overleg per auto.",
  },
];

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="bg-background text-foreground" style={{ fontFamily: "'Inter', sans-serif" }}>

      {/* NAV */}
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{
          background: scrolled ? "rgba(11,11,11,0.97)" : "transparent",
          borderBottom: scrolled ? "1px solid rgba(255,255,255,0.07)" : "none",
          backdropFilter: scrolled ? "blur(12px)" : "none",
        }}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
          <span
            className="text-xl font-bold tracking-widest uppercase cursor-pointer"
            style={{ fontFamily: "'Oswald', sans-serif", color: "#c49a2a", letterSpacing: "0.15em" }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            Passie-automotive
          </span>

          {/* Desktop nav */}
          <ul className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <button
                  onClick={() => scrollTo(l.href)}
                  className="text-sm tracking-widest uppercase transition-colors duration-200 hover:text-accent"
                  style={{ color: "#a89880", fontFamily: "'Oswald', sans-serif", letterSpacing: "0.1em" }}
                >
                  {l.label}
                </button>
              </li>
            ))}
            <li>
              <button
                onClick={() => scrollTo("#contact")}
                className="text-sm font-semibold px-5 py-2 transition-all duration-200 hover:brightness-110"
                style={{
                  background: "#c49a2a",
                  color: "#0b0b0b",
                  fontFamily: "'Oswald', sans-serif",
                  letterSpacing: "0.1em",
                }}
              >
                AFSPRAAK
              </button>
            </li>
          </ul>

          {/* Mobile burger */}
          <button className="md:hidden text-foreground" onClick={() => setMenuOpen((v) => !v)}>
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden bg-card border-t border-border px-6 py-6 flex flex-col gap-5">
            {NAV_LINKS.map((l) => (
              <button
                key={l.href}
                onClick={() => scrollTo(l.href)}
                className="text-left text-sm uppercase tracking-widest text-muted-foreground hover:text-accent transition-colors"
                style={{ fontFamily: "'Oswald', sans-serif" }}
              >
                {l.label}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* HERO */}
      <section
        className="relative h-screen flex flex-col items-center justify-center text-center overflow-hidden"
        style={{ minHeight: "100svh" }}
      >
        <div
          className="absolute inset-0 bg-black"
          style={{
            backgroundImage: `url('${INVENTORY[0].img}')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            filter: "brightness(1.16) saturate(1.05)",
            opacity: 0.58,
          }}
        />
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(to bottom, rgba(11,11,11,0.58) 0%, rgba(11,11,11,0.36) 50%, rgba(11,11,11,0.92) 100%)" }}
        />
        <div className="relative z-10 max-w-4xl mx-auto px-6">
          <p
            className="text-xs tracking-widest uppercase mb-6"
            style={{ color: "#c49a2a", fontFamily: "'Oswald', sans-serif", letterSpacing: "0.3em" }}
          >
            Begonnen door passie — groeien door kwaliteit
          </p>
          <h1
            className="text-6xl md:text-8xl font-bold uppercase leading-none mb-6"
            style={{ fontFamily: "'Oswald', sans-serif", color: "#f0ece4", letterSpacing: "-0.01em" }}
          >
            Passie voor
            <br />
            <span style={{ color: "#c49a2a" }}>Elke Auto</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-xl mx-auto mb-10" style={{ fontWeight: 300 }}>
            Zorgvuldig geselecteerde occasions van alle merken. Met extra kennis van Saab,
            BMW en Volvo — altijd op afspraak.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => scrollTo("#aanbod")}
              className="px-8 py-4 text-sm font-semibold uppercase tracking-widest transition-all duration-200 hover:brightness-110"
              style={{ background: "#c49a2a", color: "#0b0b0b", fontFamily: "'Oswald', sans-serif", letterSpacing: "0.15em" }}
            >
              Bekijk Aanbod
            </button>
            <button
              onClick={() => scrollTo("#contact")}
              className="px-8 py-4 text-sm font-semibold uppercase tracking-widest border transition-all duration-200 hover:bg-white/5"
              style={{ borderColor: "rgba(255,255,255,0.3)", color: "#f0ece4", fontFamily: "'Oswald', sans-serif", letterSpacing: "0.15em" }}
            >
              Neem Contact Op
            </button>
          </div>
        </div>
        <button
          onClick={() => scrollTo("#over-ons")}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce text-muted-foreground hover:text-accent transition-colors"
        >
          <ChevronDown size={28} />
        </button>
      </section>

      {/* OVER ONS */}
      <section id="over-ons" className="py-28 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div>
            <p
              className="text-xs tracking-widest uppercase mb-4"
              style={{ color: "#c49a2a", fontFamily: "'Oswald', sans-serif", letterSpacing: "0.3em" }}
            >
              Over Ons
            </p>
            <h2
              className="text-4xl md:text-5xl font-bold uppercase mb-6 leading-tight"
              style={{ fontFamily: "'Oswald', sans-serif", color: "#f0ece4" }}
            >
              Meer dan<br />een autobedrijf
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-5" style={{ fontWeight: 300 }}>
              Bij Passie-automotive draait alles om liefde voor auto&apos;s en persoonlijke service. Vanuit onze vestiging aan de Handelskade 14D in Zutphen selecteren wij zorgvuldig betrouwbare occasions van alle merken.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8" style={{ fontWeight: 300 }}>
              Wij zijn gespecialiseerd in Saab en hebben veel ervaring met BMW en Volvo, maar zijn niet merkgebonden. Wat begon vanuit een oprechte passie voor auto&apos;s, groeit door de kwaliteit die wij iedere dag willen leveren. Iedere occasion wordt zorgvuldig geselecteerd, nagekeken en netjes gepresenteerd. De koffie staat altijd klaar.
            </p>
            <div className="flex gap-10">
              {[["Betrouwbaar", "Heldere afspraken"], ["Ervaren", "Persoonlijk advies"], ["Specialist", "Met passie voor auto's"]].map(
                ([val, label]) => (
                  <div key={label}>
                    <p className="text-2xl font-bold" style={{ color: "#c49a2a", fontFamily: "'Oswald', sans-serif" }}>{val}</p>
                    <p className="text-xs text-muted-foreground mt-1 leading-snug" style={{ maxWidth: "80px" }}>{label}</p>
                  </div>
                )
              )}
            </div>
          </div>
          <div className="relative">
            <div
              className="absolute -top-4 -left-4 w-full h-full"
              style={{ border: "1px solid #c49a2a", opacity: 0.3 }}
            />
            <img
              src={INVENTORY[7].img}
              alt={INVENTORY[7].title}
              className="w-full h-80 md:h-96 object-cover relative z-10"
              style={{ background: "#141414", filter: "brightness(1.14) saturate(1.04)" }}
            />
          </div>
        </div>
      </section>

      {/* SPECIALISME */}
      <section id="specialisme" className="py-24 px-6" style={{ background: "#0f0f0f" }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p
              className="text-xs tracking-widest uppercase mb-4"
              style={{ color: "#c49a2a", fontFamily: "'Oswald', sans-serif", letterSpacing: "0.3em" }}
            >
              Onze Expertise
            </p>
            <h2
              className="text-4xl md:text-5xl font-bold uppercase"
              style={{ fontFamily: "'Oswald', sans-serif", color: "#f0ece4" }}
            >
              Ervaring met elk merk
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px" style={{ background: "rgba(255,255,255,0.07)" }}>
            {EXPERTISE.map((b) => (
              <div
                key={b.name}
                className="group relative overflow-hidden cursor-default"
                style={{ background: "#0f0f0f" }}
              >
                <div className="overflow-hidden h-52">
                  <img
                    src={b.img}
                    alt={b.alt}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    style={{ background: "#141414", filter: "brightness(1.14) saturate(1.04)" }}
                  />
                  <div className="absolute inset-0 bg-black/25 group-hover:bg-black/10 transition-all duration-300" />
                </div>
                <div className="p-6">
                  <h3
                    className="text-2xl font-bold uppercase mb-2"
                    style={{ fontFamily: "'Oswald', sans-serif", color: "#c49a2a" }}
                  >
                    {b.name}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed" style={{ fontWeight: 300 }}>
                    {b.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WERKWIJZE */}
      <section id="werkwijze" className="py-28 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p
              className="text-xs tracking-widest uppercase mb-4"
              style={{ color: "#c49a2a", fontFamily: "'Oswald', sans-serif", letterSpacing: "0.3em" }}
            >
              Werkwijze
            </p>
            <h2
              className="text-4xl md:text-5xl font-bold uppercase"
              style={{ fontFamily: "'Oswald', sans-serif", color: "#f0ece4" }}
            >
              Hoe wij te werk gaan
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {STEPS.map((s, i) => (
              <div key={s.num} className="relative">
                {i < STEPS.length - 1 && (
                  <div
                    className="hidden lg:block absolute top-8 left-full w-full h-px z-0"
                    style={{ background: "linear-gradient(to right, rgba(196,154,42,0.4), transparent)", width: "calc(100% - 2rem)" }}
                  />
                )}
                <div
                  className="text-5xl font-bold mb-4 leading-none"
                  style={{ fontFamily: "'DM Mono', monospace", color: "rgba(196,154,42,0.2)" }}
                >
                  {s.num}
                </div>
                <h3
                  className="text-xl font-bold uppercase mb-3"
                  style={{ fontFamily: "'Oswald', sans-serif", color: "#f0ece4" }}
                >
                  {s.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed" style={{ fontWeight: 300 }}>
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AANBOD */}
      <section id="aanbod" className="py-24 px-6" style={{ background: "#0f0f0f" }}>
        <div className="max-w-7xl mx-auto">
          <div className="mb-14 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p
                className="text-xs tracking-widest uppercase mb-4"
                style={{ color: "#c49a2a", fontFamily: "'Oswald', sans-serif", letterSpacing: "0.3em" }}
              >
                Voertuigen
              </p>
              <h2
                className="text-4xl md:text-5xl font-bold uppercase"
                style={{ fontFamily: "'Oswald', sans-serif", color: "#f0ece4" }}
              >
                Recent Aanbod
              </h2>
            </div>
            <p className="text-sm text-muted-foreground max-w-xs" style={{ fontWeight: 300 }}>
              Bekijk ons actuele aanbod. Klik op een auto om de volledige advertentie en alle foto&apos;s op Marktplaats te openen.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {INVENTORY.map((car) => (
              <a
                key={car.id}
                href={car.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Bekijk ${car.title} op Marktplaats`}
                className="group overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-[#c49a2a]/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c49a2a]"
                style={{ background: "#141414", border: "1px solid rgba(255,255,255,0.06)" }}
              >
                <div className="overflow-hidden h-52 relative">
                  <img
                    src={car.img}
                    alt={car.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    style={{ background: "#1a1a1a", filter: "brightness(1.14) saturate(1.04)" }}
                  />
                  <div
                    className="absolute top-3 right-3 text-xs font-semibold px-3 py-1 uppercase tracking-widest"
                    style={{
                      background: car.price === "Verkocht" ? "rgba(11,11,11,0.85)" : "#c49a2a",
                      color: car.price === "Verkocht" ? "#f0ece4" : "#0b0b0b",
                      fontFamily: "'Oswald', sans-serif",
                      letterSpacing: "0.1em",
                    }}
                  >
                    {car.price}
                  </div>
                </div>
                <div className="p-5">
                  <h3
                    className="text-lg font-semibold uppercase mb-3"
                    style={{ fontFamily: "'Oswald', sans-serif", color: "#f0ece4" }}
                  >
                    {car.title}
                  </h3>
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex gap-6 text-xs" style={{ fontFamily: "'DM Mono', monospace", color: "#888074" }}>
                      <span>{car.year}</span>
                      <span>{car.km} km</span>
                    </div>
                    <span className="flex items-center gap-1.5 text-xs uppercase tracking-wider transition-colors group-hover:text-[#c49a2a]" style={{ color: "#a89880", fontFamily: "'Oswald', sans-serif" }}>
                      Bekijk <ExternalLink size={13} />
                    </span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-28 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16">
          <div>
            <p
              className="text-xs tracking-widest uppercase mb-4"
              style={{ color: "#c49a2a", fontFamily: "'Oswald', sans-serif", letterSpacing: "0.3em" }}
            >
              Contact
            </p>
            <h2
              className="text-4xl md:text-5xl font-bold uppercase mb-6 leading-tight"
              style={{ fontFamily: "'Oswald', sans-serif", color: "#f0ece4" }}
            >
              Plan een<br />afspraak
            </h2>
            <p className="text-muted-foreground mb-10 leading-relaxed" style={{ fontWeight: 300 }}>
              Wij zijn maandag tot en met zaterdag geopend van 08:00 tot 17:00 uur, uitsluitend op afspraak. Bel of mail ons; de koffie staat klaar.
            </p>
            <div className="flex flex-col gap-6">
              {[
                { icon: <MapPin size={18} />, text: "Handelskade 14D, Zutphen" },
                { icon: <Phone size={18} />, text: "0570 238 880" },
                { icon: <Mail size={18} />, text: "contact@passie-automotive.nl" },
                { icon: <Clock size={18} />, text: "Ma–za 08:00–17:00, uitsluitend op afspraak" },
              ].map(({ icon, text }) => (
                <div key={text} className="flex items-center gap-4">
                  <div
                    className="w-10 h-10 flex items-center justify-center flex-shrink-0"
                    style={{ background: "rgba(196,154,42,0.12)", color: "#c49a2a" }}
                  >
                    {icon}
                  </div>
                  <span className="text-foreground" style={{ fontWeight: 300 }}>{text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Contact form */}
          <div
            className="p-8"
            style={{ background: "#141414", border: "1px solid rgba(255,255,255,0.06)" }}
          >
            <h3
              className="text-xl font-bold uppercase mb-6"
              style={{ fontFamily: "'Oswald', sans-serif", color: "#f0ece4" }}
            >
              Stuur een bericht
            </h3>
            <form className="flex flex-col gap-4" onSubmit={(e) => e.preventDefault()}>
              {[
                { id: "naam", label: "Naam", type: "text", placeholder: "Uw naam" },
                { id: "email", label: "E-mail", type: "email", placeholder: "uw@email.nl" },
                { id: "telefoon", label: "Telefoon", type: "tel", placeholder: "06 - xxxxxxxx" },
              ].map((f) => (
                <div key={f.id}>
                  <label
                    htmlFor={f.id}
                    className="block text-xs uppercase tracking-widest mb-2"
                    style={{ color: "#888074", fontFamily: "'Oswald', sans-serif", letterSpacing: "0.12em" }}
                  >
                    {f.label}
                  </label>
                  <input
                    id={f.id}
                    type={f.type}
                    placeholder={f.placeholder}
                    className="w-full px-4 py-3 text-sm outline-none transition-colors"
                    style={{
                      background: "#1a1a1a",
                      border: "1px solid rgba(255,255,255,0.08)",
                      color: "#f0ece4",
                      fontFamily: "'Inter', sans-serif",
                    }}
                    onFocus={(e) => (e.target.style.borderColor = "#c49a2a")}
                    onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.08)")}
                  />
                </div>
              ))}
              <div>
                <label
                  htmlFor="bericht"
                  className="block text-xs uppercase tracking-widest mb-2"
                  style={{ color: "#888074", fontFamily: "'Oswald', sans-serif", letterSpacing: "0.12em" }}
                >
                  Bericht
                </label>
                <textarea
                  id="bericht"
                  rows={4}
                  placeholder="Uw interesse, wensen of vragen..."
                  className="w-full px-4 py-3 text-sm outline-none resize-none transition-colors"
                  style={{
                    background: "#1a1a1a",
                    border: "1px solid rgba(255,255,255,0.08)",
                    color: "#f0ece4",
                    fontFamily: "'Inter', sans-serif",
                  }}
                  onFocus={(e) => (e.target.style.borderColor = "#c49a2a")}
                  onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.08)")}
                />
              </div>
              <button
                type="submit"
                className="w-full py-4 text-sm font-semibold uppercase tracking-widest transition-all duration-200 hover:brightness-110 mt-2"
                style={{ background: "#c49a2a", color: "#0b0b0b", fontFamily: "'Oswald', sans-serif", letterSpacing: "0.15em" }}
              >
                Verstuur Bericht
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer
        className="py-8 px-6 text-center"
        style={{ borderTop: "1px solid rgba(255,255,255,0.07)", background: "#0b0b0b" }}
      >
        <p className="text-xs text-muted-foreground" style={{ fontFamily: "'DM Mono', monospace" }}>
          © {new Date().getFullYear()} Passie-automotive — Handelskade 14D, Zutphen — 0570 238 880
        </p>
      </footer>
    </div>
  );
}
