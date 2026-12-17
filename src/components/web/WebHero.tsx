import { useState } from "react";
import { motion } from "motion/react";
import { Check, Search, ShoppingBag, MessageCircle } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";
import { MeetingButton } from "./MeetingButton";

const bullets = ["Diseño a medida de tu marca", "Pensada para el celular", "Pedidos directo a tu WhatsApp"];

export function WebHero() {
  return (
    <section className="relative isolate overflow-hidden pt-40 pb-24 sm:pt-44">
      <img src={heroBg} alt="" width={1920} height={1080} className="absolute inset-0 -z-10 h-full w-full object-cover opacity-30" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-background/70 via-background/60 to-background" />
      <div className="absolute inset-0 -z-10 tech-grid" />
      <div className="absolute inset-0 -z-10 grain" />

      <div className="mx-auto grid w-full max-w-7xl items-center gap-14 px-6 lg:grid-cols-12 lg:px-10">
        <div className="lg:col-span-6">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-8 inline-flex items-center gap-2 rounded-full border border-brand/40 bg-brand/10 px-4 py-1.5 text-[11px] uppercase tracking-[0.25em] text-brand sm:text-xs"
          >
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-brand" />
            Páginas web · Catálogos online
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="text-balance text-5xl font-semibold leading-[0.98] tracking-tight sm:text-6xl lg:text-7xl"
          >
            Tu negocio, <span className="brand-text-gradient italic">abierto</span> las 24 horas.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.7 }}
            className="mt-8 max-w-xl text-balance text-lg text-muted-foreground sm:text-xl"
          >
            Diseñamos tu página web o tu catálogo online para que tus clientes vean lo que vendés,
            elijan y te escriban listos para comprar.
          </motion.p>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.55, duration: 0.6 }} className="mt-10">
            <MeetingButton />
          </motion.div>

          <ul className="mt-10 flex flex-col gap-3 text-sm sm:flex-row sm:flex-wrap sm:gap-x-6">
            {bullets.map((b) => (
              <li key={b} className="flex items-center gap-2 text-muted-foreground">
                <Check className="h-4 w-4 text-brand" /> {b}
              </li>
            ))}
          </ul>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6"
        >
          <Compare />
        </motion.div>
      </div>
    </section>
  );
}

function Compare() {
  const [pos, setPos] = useState(50);

  return (
    <div>
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl border border-border bg-surface shadow-card sm:aspect-[5/4]">
        <WithoutWeb />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 0 0 ${pos}%)` }}>
          <WithWeb />
        </div>

        <span className="absolute left-4 top-4 rounded-full bg-background/80 px-3 py-1 text-xs backdrop-blur">Sin web</span>
        <span className="absolute right-4 top-4 rounded-full bg-brand px-3 py-1 text-xs font-medium text-brand-foreground">Con web</span>

        <div className="pointer-events-none absolute inset-y-0 w-px bg-brand" style={{ left: `${pos}%` }}>
          <span className="absolute top-1/2 left-1/2 grid h-10 w-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-brand text-brand-foreground shadow-brand">
            ⇆
          </span>
        </div>
        <input
          type="range"
          min={0}
          max={100}
          value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          aria-label="Deslizá para comparar sin web y con web"
          className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
        />
      </div>
      <p className="mt-3 text-center text-xs text-muted-foreground">Deslizá la barra y compará</p>
    </div>
  );
}

const chat = [
  { me: false, t: "Hola! Precio?" },
  { me: true, t: "Hola! De cuál? 😊" },
  { me: false, t: "La que subiste ayer" },
  { me: true, t: "Te paso fotos…" },
  { me: false, t: "Tenés en otro color?" },
  { me: false, t: "Y hacen envíos?" },
  { me: false, t: "Hola???" },
];

function WithoutWeb() {
  return (
    <div className="absolute inset-0 flex flex-col bg-[oklch(0.15_0.006_60)] p-5 pt-16 sm:p-8 sm:pt-16">
      <div className="flex w-[48%] items-center gap-3 border-b border-border pb-4">
        <span className="grid h-9 w-9 place-items-center rounded-full bg-muted">
          <MessageCircle className="h-4 w-4 text-muted-foreground" />
        </span>
        <div>
          <div className="text-sm">Cliente nuevo</div>
          <div className="text-xs text-muted-foreground">escribiendo…</div>
        </div>
      </div>
      <div className="mt-4 flex w-[42%] flex-1 flex-col gap-2 overflow-hidden">
        {chat.map((m, i) => (
          <div
            key={i}
            className={`max-w-[85%] rounded-2xl px-3 py-2 text-xs sm:text-sm ${
              m.me ? "self-end bg-muted text-foreground" : "self-start bg-background/80 text-muted-foreground"
            }`}
          >
            {m.t}
          </div>
        ))}
      </div>
    </div>
  );
}

const products = ["Remera Oversize", "Buzo Classic", "Gorra Logo", "Campera Rompe", "Short Surf", "Bolso Playa"];

function WithWeb() {
  return (
    <div className="absolute inset-0 flex flex-col bg-[oklch(0.97_0.005_60)] p-5 pt-16 text-[oklch(0.2_0.01_60)] sm:p-8 sm:pt-16">
      <div className="flex items-center justify-between gap-3">
        <span className="font-display text-lg font-semibold">Tu Tienda</span>
        <span className="flex flex-1 items-center gap-2 rounded-full bg-[oklch(0.92_0.005_60)] px-3 py-1.5 text-xs text-[oklch(0.5_0.01_60)] sm:max-w-[45%]">
          <Search className="h-3.5 w-3.5" /> Buscar
        </span>
      </div>
      <div className="mt-3 flex gap-2 text-[11px]">
        {["Todo", "Remeras", "Buzos", "Accesorios"].map((c, i) => (
          <span key={c} className={`rounded-full px-2.5 py-1 ${i === 0 ? "bg-brand text-brand-foreground" : "bg-[oklch(0.92_0.005_60)]"}`}>
            {c}
          </span>
        ))}
      </div>
      <div className="mt-4 grid flex-1 grid-cols-2 gap-3 overflow-hidden sm:grid-cols-3">
        {products.map((p, i) => (
          <div key={p} className="flex flex-col overflow-hidden rounded-xl bg-white shadow-sm">
            <div
              className="flex-1"
              style={{ background: `linear-gradient(135deg, oklch(0.${85 - i * 3} 0.06 ${40 + i * 12}), oklch(0.${75 - i * 2} 0.1 ${55 + i * 8}))` }}
            />
            <div className="flex items-center justify-between gap-1 p-2">
              <span className="truncate text-[11px] font-medium">{p}</span>
              <ShoppingBag className="h-3.5 w-3.5 shrink-0 text-brand" />
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4 flex items-center justify-center gap-2 rounded-full bg-[oklch(0.62_0.17_150)] py-2.5 text-xs font-medium text-white">
        <MessageCircle className="h-4 w-4" /> Pedir por WhatsApp
      </div>
    </div>
  );
}
