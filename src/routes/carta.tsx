import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";

// Carta animada: página estática en public/demos/carta. El contenido va cifrado y la clave
// viaja en el hash del link, así que hay que pasárselo al iframe.
const DEMO_SRC = "/demos/carta/";

const URL = "https://surf-mktd.vercel.app/carta";
const IMAGE = "https://surf-mktd.vercel.app/demos/carta/og-share.jpg";

const title = "Tenés una carta";
const description = "Tocá para abrirla.";

export const Route = createFileRoute("/carta")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: URL },
      { property: "og:site_name", content: "Surf Co." },
      { property: "og:image", content: IMAGE },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Un sobre cerrado con un sello de lacre" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: IMAGE },
    ],
  }),
  component: Carta,
});

function Carta() {
  const [src, setSrc] = useState<string>();
  useEffect(() => setSrc(DEMO_SRC + window.location.hash), []);
  return (
    <div className="fixed inset-0 bg-[#203b35]">
      {src && <iframe src={src} title="Carta" className="block h-dvh w-full border-0" />}
    </div>
  );
}
