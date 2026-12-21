import { Reveal } from "./Reveal";
import { ArrowUpRight } from "lucide-react";
import { whatsappLink } from "@/lib/contact";

// Propuestas publicadas en el sitio (public/demos). La imagen es la vista previa 1200×630 de cada una.
const demos = [
  { name: "LC Motors", rubro: "Concesionaria", what: "0KM y usados con financiación y toma de usados.", href: "/propuesta_lcmotors", img: "/demos/lcmotors/assets/og-share.jpg" },
  { name: "Damián Tarazi", rubro: "Concesionaria", what: "Autos y motos, dos sucursales, stock cargado desde planilla.", href: "/propuesta_damiantarazi", img: "/demos/damiantarazi/assets/og-share.jpg" },
  { name: "Tu Auto", rubro: "Concesionaria", what: "Stock completo, comparador y cuotas fijas.", href: "/propuesta_tuautosanluis", img: "/demos/tuauto-sanluis/assets/og-share.jpg" },
  { name: "VA Automotores", rubro: "Concesionaria", what: "Usados y 0 km de todas las marcas, consulta directa por WhatsApp.", href: "/propuesta_vaautomotores", img: "/demos/vaautomotores/assets/og-share.jpg" },
  { name: "Hábitat Home", rubro: "Inmobiliaria", what: "Propiedades en venta y alquiler con filtros por zona.", href: "/propuesta_habitathome", img: "/demos/habitathome/assets/og-share.jpg" },
  { name: "Adolfo Arce", rubro: "Neumáticos", what: "Buscador por medida y presupuesto armado por WhatsApp.", href: "/propuesta_adolfoarce", img: "/demos/adolfoarce/assets/og-share.jpg" },
  { name: "Mateate", rubro: "Comercio", what: "Catálogo de 59 productos y pedido armado por WhatsApp.", href: "/propuesta_mateate", img: "/demos/mateate/assets/og-share.jpg" },
];

export function Demos() {
  return (
    <section id="demos" className="relative py-28 sm:py-36">
      <div className="absolute inset-x-0 top-0 h-px hairline" />
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <div className="text-xs uppercase tracking-[0.25em] text-brand">/ Demos reales</div>
          <h2 className="mt-6 max-w-3xl text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
            Catálogos que ya armamos <span className="brand-text-gradient">en San Luis.</span>
          </h2>
          <p className="mt-6 max-w-2xl text-muted-foreground">
            Cada uno con el stock real del negocio, buscador y consulta directa por WhatsApp. Abrilos
            desde el celular: así los ven tus clientes.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {demos.map((d, i) => (
            <Reveal key={d.href} delay={0.05 * i}>
              <a
                href={d.href}
                target="_blank"
                rel="noreferrer"
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-all duration-500 hover:border-brand/40 hover:bg-surface-elevated"
              >
                <div className="aspect-[1200/630] overflow-hidden border-b border-border bg-background">
                  <img
                    src={d.img}
                    alt={`Vista previa del catálogo de ${d.name}`}
                    width={1200}
                    height={630}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <span className="w-fit rounded-full border border-brand/40 px-3 py-1 text-[11px] uppercase tracking-widest text-brand">
                    {d.rubro}
                  </span>
                  <h3 className="mt-4 font-display text-xl font-semibold">{d.name}</h3>
                  <p className="mt-2 flex-1 text-sm text-foreground/75">{d.what}</p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-brand">
                    Ver demo
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </div>
              </a>
            </Reveal>
          ))}

          <Reveal delay={0.05 * demos.length}>
            <a
              href={whatsappLink("Hola Surf, vi las demos y quiero una para mi negocio.")}
              target="_blank"
              rel="noreferrer"
              className="group flex h-full min-h-64 flex-col justify-between rounded-2xl border border-dashed border-brand/50 p-6 transition-colors hover:bg-brand/5"
            >
              <span className="text-[11px] uppercase tracking-widest text-muted-foreground">Tu negocio</span>
              <div>
                <h3 className="font-display text-2xl font-semibold">¿Querés ver el tuyo?</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Te armamos una demo con tus productos para que la veas antes de decidir.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-sm font-medium text-brand">
                Pedila por WhatsApp
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
