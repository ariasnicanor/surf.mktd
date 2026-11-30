import { createFileRoute } from "@tanstack/react-router";

// Propuesta de LC Motors: página estática en public/demos/lcmotors.
const DEMO_SRC = "/demos/lcmotors/";

const URL = "https://surf-mktd.vercel.app/propuesta_lcmotors";
// imagen de vista previa propia (si no, al compartir el link hereda la de Surf del __root)
const IMAGE = "https://surf-mktd.vercel.app/demos/lcmotors/assets/og-share.jpg";

const title = "LC Motors · 0KM y usados seleccionados en San Luis";
const description =
  "Stock de 0KM y usados, financiación a tu medida y tomamos tu usado. España 504, San Luis. Propuesta de marketplace por Surf Co.";

export const Route = createFileRoute("/propuesta_lcmotors")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: URL },
      { property: "og:site_name", content: "LC Motors" },
      { property: "og:image", content: IMAGE },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Logo de LC Motors junto a una Ford F-150" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: IMAGE },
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
