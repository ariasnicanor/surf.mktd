import { createFileRoute } from "@tanstack/react-router";

// Propuesta de Damián Tarazi: página estática en public/demos/damiantarazi.
const DEMO_SRC = "/demos/damiantarazi/";

const URL = "https://surf-mktd.vercel.app/propuesta_damiantarazi";
// imagen de vista previa propia (si no, al compartir el link hereda la de Surf del __root)
const IMAGE = "https://surf-mktd.vercel.app/demos/damiantarazi/assets/og-share.jpg";

const title = "Damián Tarazi · Tu próximo auto está acá";
const description =
  "Autos, pickups, SUV y motos en San Luis. 0KM y usados seleccionados, tomamos tu usado. Propuesta de marketplace por Surf Co.";

export const Route = createFileRoute("/propuesta_damiantarazi")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: URL },
      { property: "og:site_name", content: "Damián Tarazi" },
      { property: "og:image", content: IMAGE },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Logo de Damián Tarazi junto a una Ford F-150 Raptor" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: IMAGE },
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
