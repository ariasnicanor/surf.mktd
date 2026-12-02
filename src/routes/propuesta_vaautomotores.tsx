import { createFileRoute } from "@tanstack/react-router";

// Propuesta de VA Automotores (Lionel Cabrera): página estática en public/demos/vaautomotores.
const DEMO_SRC = "/demos/vaautomotores/";

const URL = "https://surf-mktd.vercel.app/propuesta_vaautomotores";
// imagen de vista previa propia (si no, al compartir el link hereda la de Surf del __root)
const IMAGE = "https://surf-mktd.vercel.app/demos/vaautomotores/assets/og-share.jpg";

const title = "VA Automotores · Lionel Cabrera · Usados seleccionados y 0 km";
const description =
  "Usados seleccionados y 0 km de todas las marcas. Mirá el stock, compará modelos y escribinos por WhatsApp. Propuesta de marketplace por Surf Co.";

export const Route = createFileRoute("/propuesta_vaautomotores")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: URL },
      { property: "og:site_name", content: "VA Automotores" },
      { property: "og:image", content: IMAGE },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Logo de VA Automotores junto a una Toyota Hilux" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: IMAGE },
    ],
  }),
  component: PropuestaVaAutomotores,
});

function PropuestaVaAutomotores() {
  return (
    <iframe
      src={DEMO_SRC}
      title="Marketplace VA Automotores (demo)"
      className="fixed inset-0 block h-dvh w-full border-0 bg-[#070708]"
    />
  );
}
