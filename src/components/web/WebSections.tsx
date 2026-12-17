import { useState } from "react";
import { Reveal } from "@/components/site/Reveal";
import { Images, Repeat, SearchX, Globe, LayoutGrid, Check, Plus } from "lucide-react";
import { MeetingButton } from "./MeetingButton";

const pains = [
  { icon: Images, t: "Fotos una por una", d: "Cada consulta es mandar fotos, precios y detalles a mano, una y otra vez." },
  { icon: Repeat, t: "Siempre las mismas preguntas", d: "¿Precio? ¿Stock? ¿Hacen envíos? Respuestas que podrían estar a la vista." },
  { icon: SearchX, t: "Si no te encuentran, no existís", d: "Quien te busca en Google o llega desde Instagram no tiene dónde ver todo lo que hacés." },
];

export function Pain() {
  return (
    <section className="relative py-28 sm:py-36">
      <div className="absolute inset-x-0 top-0 h-px hairline" />
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <div className="text-xs uppercase tracking-[0.25em] text-brand">/ Si vendés solo por mensaje</div>
          <h2 className="mt-6 max-w-4xl text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
            Responder consultas te está <span className="brand-text-gradient">comiendo el día.</span>
          </h2>
        </Reveal>
        <div className="mt-16 grid gap-4 md:grid-cols-3">
          {pains.map((p, i) => (
            <Reveal key={p.t} delay={0.06 * i}>
              <div className="h-full rounded-2xl border border-border bg-surface p-7">
                <p.icon className="h-6 w-6 text-brand" strokeWidth={1.5} />
                <h3 className="mt-6 font-display text-xl font-semibold">{p.t}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const services = [
  {
    icon: Globe,
    name: "Página web",
    title: "Tu negocio presentado como se merece.",
    desc: "Una web profesional para mostrar quién sos, qué hacés y cómo contactarte. Ideal para servicios, profesionales y empresas.",
    items: ["Diseño a medida", "Secciones de servicios", "Formulario de contacto", "Botón de WhatsApp", "Ubicación y horarios"],
  },
  {
    icon: LayoutGrid,
    name: "Catálogo online",
    title: "Todos tus productos, a un link de distancia.",
    desc: "Un catálogo con fotos, categorías y buscador para que tus clientes elijan solos y te manden el pedido armado.",
    items: ["Productos por categoría", "Buscador", "Pedido por WhatsApp", "Fácil de actualizar", "Link para tu bio de Instagram"],
  },
];

export function Services() {
  return (
    <section id="servicio" className="relative py-28 sm:py-36">
      <div className="absolute inset-x-0 top-0 h-px hairline" />
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <div className="text-xs uppercase tracking-[0.25em] text-brand">/ El servicio</div>
          <h2 className="mt-6 max-w-4xl text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
            Elegí lo que necesita <span className="brand-text-gradient">tu negocio.</span>
          </h2>
        </Reveal>
        <div className="mt-16 grid gap-4 lg:grid-cols-2">
          {services.map((s, i) => (
            <Reveal key={s.name} delay={0.08 * i}>
              <article className="group flex h-full flex-col rounded-3xl border border-border bg-surface p-8 transition-all duration-500 hover:border-brand/40 hover:bg-surface-elevated sm:p-10">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand/10 text-brand transition-colors duration-500 group-hover:bg-brand group-hover:text-brand-foreground">
                  <s.icon className="h-6 w-6" strokeWidth={1.5} />
                </span>
                <div className="mt-8 text-xs uppercase tracking-[0.2em] text-brand">{s.name}</div>
                <h3 className="mt-2 font-display text-3xl font-semibold leading-tight">{s.title}</h3>
                <p className="mt-4 text-muted-foreground">{s.desc}</p>
                <ul className="mt-auto grid gap-2 pt-8 sm:grid-cols-2">
                  {s.items.map((it) => (
                    <li key={it} className="flex items-center gap-2 text-sm">
                      <Check className="h-4 w-4 shrink-0 text-brand" /> {it}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const steps = [
  { n: "1", t: "Nos reunimos", d: "Nos contás tu negocio, qué vendés y qué necesitás. Salís de la reunión con una propuesta clara." },
  { n: "2", t: "La diseñamos", d: "Armamos la web o el catálogo con tu marca, tus fotos y tus textos. Vos revisás y ajustamos." },
  { n: "3", t: "Sale online", d: "La publicamos, te mostramos cómo usarla y queda lista para compartir con tus clientes." },
];

export function Steps() {
  return (
    <section id="pasos" className="relative py-28 sm:py-36">
      <div className="absolute inset-x-0 top-0 h-px hairline" />
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <div className="text-xs uppercase tracking-[0.25em] text-brand">/ Así de simple</div>
          <h2 className="mt-6 text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
            Tu web en <span className="brand-text-gradient">3 pasos.</span>
          </h2>
        </Reveal>
        <div className="mt-16 grid gap-4 md:grid-cols-3">
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={0.08 * i}>
              <div className="relative h-full rounded-2xl border border-border bg-surface p-8">
                <span className="font-display text-6xl font-semibold text-brand/30">{s.n}</span>
                <h3 className="mt-4 font-display text-2xl font-semibold">{s.t}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.2}>
          <div className="mt-12 flex justify-center">
            <MeetingButton label="Quiero dar el primer paso" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const includes = [
  "Diseño adaptado a tu marca",
  "Versión optimizada para celular",
  "Botón de WhatsApp en toda la web",
  "Carga inicial de tus productos o servicios",
  "Configuración para aparecer en Google",
  "Te enseñamos a actualizarla",
];

export function Includes() {
  return (
    <section id="incluye" className="relative py-28 sm:py-36">
      <div className="absolute inset-x-0 top-0 h-px hairline" />
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="overflow-hidden rounded-3xl border border-border bg-surface">
          <div className="grid lg:grid-cols-12">
            <div className="relative p-10 lg:col-span-5 lg:p-14">
              <div className="absolute inset-0 brand-gradient opacity-10" />
              <Reveal className="relative">
                <div className="text-xs uppercase tracking-[0.25em] text-brand">/ Qué incluye</div>
                <h2 className="mt-6 text-4xl font-semibold leading-tight sm:text-5xl">Te la entregamos lista para vender.</h2>
                <p className="mt-6 text-muted-foreground">
                  No te damos una plantilla para que te arregles solo. Nos ocupamos de todo y te la
                  dejamos funcionando.
                </p>
              </Reveal>
            </div>
            <div className="border-t border-border p-10 lg:col-span-7 lg:border-l lg:border-t-0 lg:p-14">
              <ul className="grid gap-4 sm:grid-cols-2">
                {includes.map((it, i) => (
                  <Reveal key={it} delay={0.04 * i}>
                    <li className="flex items-start gap-3 rounded-xl border border-border bg-background/40 p-4 text-sm">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" /> {it}
                    </li>
                  </Reveal>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const faqs = [
  { q: "¿Cuánto cuesta?", a: "Depende de lo que necesites: cantidad de secciones, productos y funciones. En la reunión lo vemos juntos y te pasamos una propuesta a medida." },
  { q: "¿Qué me conviene: página web o catálogo?", a: "Si vendés productos, el catálogo suele ser lo más útil. Si ofrecés servicios, una web. En la reunión te ayudamos a elegir." },
  { q: "¿Puedo cargar y cambiar productos yo mismo?", a: "Sí. Te enseñamos a actualizar productos, precios y fotos para que no dependas de nadie." },
  { q: "¿Cuánto tarda?", a: "Depende del tamaño del proyecto. Te damos una fecha de entrega concreta junto con la propuesta." },
  { q: "¿Me sirve si ya vendo por Instagram o WhatsApp?", a: "Justamente. El catálogo se comparte desde tu bio y tus historias, y los pedidos te llegan armados a tu WhatsApp." },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="relative py-28 sm:py-36">
      <div className="absolute inset-x-0 top-0 h-px hairline" />
      <div className="mx-auto max-w-3xl px-6 lg:px-10">
        <Reveal>
          <div className="text-xs uppercase tracking-[0.25em] text-brand">/ Antes de empezar</div>
          <h2 className="mt-6 text-4xl font-semibold leading-tight sm:text-5xl">Preguntas frecuentes</h2>
        </Reveal>
        <div className="mt-12 divide-y divide-border border-y border-border">
          {faqs.map((f, i) => (
            <div key={f.q}>
              <button
                onClick={() => setOpen(open === i ? null : i)}
                aria-expanded={open === i}
                className="flex w-full items-center justify-between gap-6 py-6 text-left font-display text-lg font-medium"
              >
                {f.q}
                <Plus className={`h-5 w-5 shrink-0 text-brand transition-transform ${open === i ? "rotate-45" : ""}`} />
              </button>
              {open === i && <p className="-mt-2 pb-6 text-muted-foreground">{f.a}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FinalCta() {
  return (
    <section id="agendar" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-border bg-surface px-8 py-20 text-center sm:px-16">
            <div className="absolute inset-0 brand-gradient opacity-10" />
            <div className="relative">
              <h2 className="mx-auto max-w-3xl text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
                Tus clientes ya te están buscando. <span className="brand-text-gradient">Que te encuentren.</span>
              </h2>
              <p className="mx-auto mt-6 max-w-xl text-muted-foreground">
                Agendá una reunión, contanos tu negocio y te mostramos cómo quedaría tu web o tu catálogo.
              </p>
              <div className="mt-10 flex justify-center">
                <MeetingButton />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
