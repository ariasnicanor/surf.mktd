import { createFileRoute } from "@tanstack/react-router";

// Propuesta de LC Motors: página estática en public/demos/lcmotors.
const DEMO_SRC = "/demos/lcmotors/";

const title = "Propuesta — Marketplace LC Motors | Surf Co.";
const description =
  "Demo del marketplace web para LC Motors, 0KM y usados seleccionados en San Luis, desarrollado por Surf Co.";

export const Route = createFileRoute("/propuesta_lcmotors")({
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
  component: PropuestaLcMotors,
});

function PropuestaLcMotors() {
  return (
    <iframe
      src={DEMO_SRC}
      title="Marketplace LC Motors (demo)"
      className="fixed inset-0 block h-dvh w-full border-0 bg-[#0a0a0b]"
    />
  );
}
