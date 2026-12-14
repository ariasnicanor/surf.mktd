import { createFileRoute } from "@tanstack/react-router";

// Propuesta de Hábitat Home (inmobiliaria, San Luis): página estática en public/demos/habitathome.
const DEMO_SRC = "/demos/habitathome/";

const URL = "https://surf-mktd.vercel.app/propuesta_habitathome";
// imagen de vista previa propia (si no, al compartir el link hereda la de Surf del __root)
const IMAGE = "https://surf-mktd.vercel.app/demos/habitathome/assets/og-share.jpg";

const title = "Hábitat Home · Propiedades en venta y alquiler en San Luis";
const description =
  "Casas, departamentos y oficinas en San Luis Capital, Juana Koslay y La Florida. Propuesta de catálogo web por Surf Co.";

export const Route = createFileRoute("/propuesta_habitathome")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: URL },
      { property: "og:site_name", content: "Hábitat Home" },
      { property: "og:image", content: IMAGE },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Logo de Hábitat Home junto a una casa con piscina" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: IMAGE },
    ],
  }),
  component: PropuestaHabitatHome,
});

function PropuestaHabitatHome() {
  return (
    <iframe
      src={DEMO_SRC}
      title="Catálogo Hábitat Home (demo)"
      className="fixed inset-0 block h-dvh w-full border-0 bg-[#faf8f4]"
    />
  );
}
