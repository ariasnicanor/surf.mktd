import { createFileRoute } from "@tanstack/react-router";

// Propuesta de Adolfo Arce Neumáticos: página estática en public/demos/adolfoarce.
const DEMO_SRC = "/demos/adolfoarce/";

const URL = "https://surf-mktd.vercel.app/propuesta_adolfoarce";
// imagen de vista previa propia (si no, al compartir el link hereda la de Surf del __root)
const IMAGE = "https://surf-mktd.vercel.app/demos/adolfoarce/assets/og-share.jpg";

const title = "Adolfo Arce Neumáticos · Continental y Dunlop en San Luis";
const description =
  "Buscá tu medida, armá tu presupuesto y coordiná por WhatsApp. Propuesta de marketplace por Surf Co.";

export const Route = createFileRoute("/propuesta_adolfoarce")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: URL },
      { property: "og:site_name", content: "Adolfo Arce Neumáticos" },
      { property: "og:image", content: IMAGE },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Logo de Adolfo Arce Neumáticos junto a una cubierta Dunlop" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: IMAGE },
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
