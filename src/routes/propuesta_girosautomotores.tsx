import { createFileRoute } from "@tanstack/react-router";

// Propuesta de Giros Automotores: página estática en public/demos/girosautomotores.
const DEMO_SRC = "/demos/girosautomotores/";

const URL = "https://surf-mktd.vercel.app/propuesta_girosautomotores";
// imagen de vista previa propia (si no, al compartir el link hereda la de Surf del __root)
const IMAGE = "https://surf-mktd.vercel.app/demos/girosautomotores/assets/og-share.jpg";

const title = "Giros Automotores · Vehículos en exhibición en San Luis";
const description =
  "Mirá los vehículos en exhibición, compará modelos y hablá directo con un asesor. La Rioja 457, San Luis. Propuesta de marketplace por Surf Co.";

export const Route = createFileRoute("/propuesta_girosautomotores")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: URL },
      { property: "og:site_name", content: "Giros Automotores" },
      { property: "og:image", content: IMAGE },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Logo de Giros Automotores junto a una Volkswagen Amarok" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: IMAGE },
    ],
  }),
  component: PropuestaGirosAutomotores,
});

function PropuestaGirosAutomotores() {
  return (
    <iframe
      src={DEMO_SRC}
      title="Marketplace Giros Automotores (demo)"
      className="fixed inset-0 block h-dvh w-full border-0 bg-[#09090a]"
    />
  );
}
