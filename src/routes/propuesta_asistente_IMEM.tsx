import { createFileRoute } from "@tanstack/react-router";

// The demo is a self-contained static page in public/demos/asistente-imem
// (index.html + conocimiento.txt). This route only frames it full-screen.
const DEMO_SRC = "/demos/asistente-imem/index.html";

const URL = "https://surf-mktd.vercel.app/propuesta_asistente_IMEM";
// imagen de vista previa propia (si no, al compartir el link hereda la de Surf del __root)
const IMAGE = "https://surf-mktd.vercel.app/demos/asistente-imem/og-share.jpg";

const title = "Asistente virtual IMEM";
const description =
  "Oferta académica, modalidad, inscripción y contacto del Instituto Magisterial y Empresarial Mexicano. Propuesta de Surf Co.";

export const Route = createFileRoute("/propuesta_asistente_IMEM")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: URL },
      { property: "og:site_name", content: "IMEM" },
      { property: "og:image", content: IMAGE },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Escudo de IMEM y el texto Asistente virtual" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: IMAGE },
    ],
  }),
  component: PropuestaAsistenteIMEM,
});

function PropuestaAsistenteIMEM() {
  return (
    <iframe
      src={DEMO_SRC}
      title="Asistente IMEM (demo)"
      className="fixed inset-0 block h-dvh w-full border-0 bg-white"
    />
  );
}
