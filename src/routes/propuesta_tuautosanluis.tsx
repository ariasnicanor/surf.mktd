import { createFileRoute } from "@tanstack/react-router";

// Propuesta de Tu Auto San Luis: página estática en public/demos/tuauto-sanluis.
const DEMO_SRC = "/demos/tuauto-sanluis/";

const URL = "https://surf-mktd.vercel.app/propuesta_tuautosanluis";
// imagen de vista previa propia (si no, al compartir el link hereda la de Surf del __root)
const IMAGE = "https://surf-mktd.vercel.app/demos/tuauto-sanluis/assets/og-share.jpg";

const title = "Tu Auto · Usados seleccionados en San Luis";
const description =
  "Stock completo, comparador y financiación en cuotas fijas. Propuesta de vitrina web por Surf Co.";

export const Route = createFileRoute("/propuesta_tuautosanluis")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: URL },
      { property: "og:site_name", content: "Tu Auto" },
      { property: "og:image", content: IMAGE },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Logo de Tu Auto junto a una Volkswagen Amarok" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: IMAGE },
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
