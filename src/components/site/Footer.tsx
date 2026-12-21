import logo from "@/assets/logo-white.svg";
import { Instagram, MessageCircle, Mail } from "lucide-react";
import { CONTACT_EMAIL, INSTAGRAM_URL, whatsappLink } from "@/lib/contact";

const socials = [
  { icon: Instagram, label: "Instagram", href: INSTAGRAM_URL, external: true },
  { icon: MessageCircle, label: "WhatsApp", href: whatsappLink("Hola Surf, quería hacerles una consulta."), external: true },
  { icon: Mail, label: "Email", href: `mailto:${CONTACT_EMAIL}`, external: false },
];

const links = [
  { href: "#inicio", label: "Inicio" },
  { href: "#nosotros", label: "Nosotros" },
  { href: "#soluciones", label: "Soluciones" },
  { href: "#metodo", label: "Método" },
  { href: "#proyectos", label: "Proyectos" },
  { href: "#contacto", label: "Contacto" },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <img src={logo} alt="Surf Co." className="h-12 w-auto" />
            <p className="mt-6 max-w-sm font-display text-2xl leading-tight tracking-tight">
              Tecnología para hacer <span className="brand-text-gradient">crecer</span> empresas.
            </p>
          </div>

          <div className="lg:col-span-4">
            <div className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
              Navegación
            </div>
            <ul className="mt-6 grid grid-cols-2 gap-3">
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-sm text-foreground/80 transition-colors hover:text-brand"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <div className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
              Seguinos
            </div>
            <div className="mt-6 flex gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  {...(s.external ? { target: "_blank", rel: "noreferrer" } : {})}
                  className="grid h-10 w-10 place-items-center rounded-full border border-border text-muted-foreground transition-all hover:border-brand hover:text-brand"
                >
                  <s.icon className="h-4 w-4" strokeWidth={1.5} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-3 border-t border-border pt-8 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <span>© 2026 Surf Co. Todos los derechos reservados.</span>
          <span>San Luis, Argentina.</span>
        </div>
      </div>
    </footer>
  );
}
