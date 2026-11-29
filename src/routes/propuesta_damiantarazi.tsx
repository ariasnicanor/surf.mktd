import { createFileRoute } from "@tanstack/react-router";

// Propuesta de Damián Tarazi: página estática en public/demos/damiantarazi.
const DEMO_SRC = "/demos/damiantarazi/";

const title = "Propuesta — Marketplace Damián Tarazi | Surf Co.";
const description =
  "Demo del marketplace web para Damián Tarazi, autos, pickups, SUV y motos en San Luis, desarrollado por Surf Co.";

export const Route = createFileRoute("/propuesta_damiantarazi")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
    ],
  }),
  component: PropuestaDamianTarazi,
});

function PropuestaDamianTarazi() {
  return (
    <iframe
      src={DEMO_SRC}
      title="Marketplace Damián Tarazi (demo)"
      className="fixed inset-0 block h-dvh w-full border-0 bg-[#0c0c0c]"
    />
  );
}
