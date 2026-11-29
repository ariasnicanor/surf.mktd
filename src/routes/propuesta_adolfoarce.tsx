import { createFileRoute } from "@tanstack/react-router";

// Propuesta de Adolfo Arce Neumáticos: página estática en public/demos/adolfoarce.
const DEMO_SRC = "/demos/adolfoarce/";

const title = "Propuesta — Marketplace Adolfo Arce Neumáticos | Surf Co.";
const description =
  "Demo del marketplace de neumáticos Continental y Dunlop para Adolfo Arce Neumáticos, San Luis, desarrollado por Surf Co.";

export const Route = createFileRoute("/propuesta_adolfoarce")({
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
  component: PropuestaAdolfoArce,
});

function PropuestaAdolfoArce() {
  return (
    <iframe
      src={DEMO_SRC}
      title="Marketplace Adolfo Arce Neumáticos (demo)"
      className="fixed inset-0 block h-dvh w-full border-0 bg-[#16134a]"
    />
  );
}
