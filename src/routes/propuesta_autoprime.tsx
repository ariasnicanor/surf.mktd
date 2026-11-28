import { createFileRoute } from "@tanstack/react-router";

// Esta URL ahora muestra la propuesta de Tu Auto San Luis (public/demos/tuauto-sanluis).
// La demo de Auto Prime sigue en public/demos/autoprime. La ruta solo la enmarca a pantalla completa.
const DEMO_SRC = "/demos/tuauto-sanluis/";

const title = "Propuesta — Vitrina Tu Auto San Luis | Surf Co.";
const description =
  "Demo de la vitrina web para Tu Auto, usados seleccionados en San Luis, desarrollada por Surf Co.";

export const Route = createFileRoute("/propuesta_autoprime")({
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
  component: PropuestaTuAuto,
});

function PropuestaTuAuto() {
  return (
    <iframe
      src={DEMO_SRC}
      title="Vitrina Tu Auto San Luis (demo)"
      className="fixed inset-0 block h-dvh w-full border-0 bg-[#09090a]"
    />
  );
}
