import { createFileRoute } from "@tanstack/react-router";

// Catálogo de Mateate (mates, termos y bombillas, San Luis): página estática en public/demos/mateate.
const DEMO_SRC = "/demos/mateate/";

const URL = "https://surf-mktd.vercel.app/propuesta_mateate";
// imagen de vista previa propia (si no, al compartir el link hereda la de Surf del __root)
const IMAGE = "https://surf-mktd.vercel.app/demos/mateate/assets/og-share.jpg";

const title = "Mateate · Mates, termos y bombillas";
const description =
  "Mates imperiales, termos, bombillas, materos y sets para regalar. Armá tu pedido y mandalo por WhatsApp. Catálogo web por Surf Co.";

export const Route = createFileRoute("/propuesta_mateate")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: URL },
      { property: "og:site_name", content: "Mateate" },
      { property: "og:image", content: IMAGE },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Logo de Mateate junto a un mate imperial con bombilla" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: IMAGE },
    ],
  }),
  component: PropuestaMateate,
});

function PropuestaMateate() {
  return (
    <iframe
      src={DEMO_SRC}
      title="Catálogo Mateate"
      className="fixed inset-0 block h-dvh w-full border-0 bg-[#faf7f0]"
    />
  );
}
