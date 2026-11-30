import { createFileRoute } from "@tanstack/react-router";

// The demo is a self-contained static page in public/demos/autoimperio
// (index.html + assets/). This route only frames it full-screen.
const DEMO_SRC = "/demos/autoimperio/";

const URL = "https://surf-mktd.vercel.app/propuesta_autoimperio";
// imagen de vista previa propia (si no, al compartir el link hereda la de Surf del __root)
const IMAGE = "https://surf-mktd.vercel.app/demos/autoimperio/assets/og-share.jpg";

const title = "Auto Imperio · Vehículos de alta gama en Bucaramanga";
const description =
  "Compramos, vendemos y recibimos tu carro como parte de pago. Propuesta de catálogo web por Surf Co.";

export const Route = createFileRoute("/propuesta_autoimperio")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: URL },
      { property: "og:site_name", content: "Auto Imperio" },
      { property: "og:image", content: IMAGE },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Logo de Auto Imperio junto a un BMW M3" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: IMAGE },
    ],
  }),
  component: PropuestaAutoImperio,
});

function PropuestaAutoImperio() {
  return (
    <iframe
      src={DEMO_SRC}
      title="Marketplace Auto Imperio (demo)"
      className="fixed inset-0 block h-dvh w-full border-0 bg-[#0c0b0d]"
    />
  );
}
