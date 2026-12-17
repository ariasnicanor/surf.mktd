import { useEffect, useState } from "react";
import logo from "@/assets/logo-white.svg";
import { MEETING_URL } from "./meeting";

const links = [
  { href: "#servicio", label: "El servicio" },
  { href: "#pasos", label: "Cómo trabajamos" },
  { href: "#incluye", label: "Qué incluye" },
  { href: "#faq", label: "Preguntas" },
];

export function WebNavbar() {
  const [scrolled, setScrolled] = useState(false);
  const external = MEETING_URL.startsWith("http");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <a
        href={MEETING_URL}
        target={external ? "_blank" : undefined}
        rel={external ? "noreferrer" : undefined}
        className="block bg-brand px-4 py-2 text-center text-xs font-medium text-brand-foreground sm:text-sm"
      >
        Webs y catálogos online para tu negocio · <span className="underline underline-offset-2">Agendá una reunión</span>
      </a>
      <div
        className={`transition-all duration-500 ${
          scrolled ? "bg-background/70 backdrop-blur-xl border-b border-border" : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
          <a href="/" className="flex items-center gap-3">
            <img src={logo} alt="Surf Co." className="h-9 w-auto" />
            <span className="hidden border-l border-border pl-3 font-display text-sm font-medium uppercase tracking-[0.2em] text-brand sm:inline">
              Webs & Catálogos
            </span>
          </a>

          <nav className="hidden items-center gap-8 lg:flex">
            {links.map((l) => (
              <a key={l.href} href={l.href} className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                {l.label}
              </a>
            ))}
          </nav>

          <a
            href={MEETING_URL}
            target={external ? "_blank" : undefined}
            rel={external ? "noreferrer" : undefined}
            className="rounded-full bg-brand px-5 py-2.5 text-sm font-medium text-brand-foreground transition-all hover:-translate-y-0.5 hover:shadow-brand"
          >
            Agendar reunión
          </a>
        </div>
      </div>
    </header>
  );
}
