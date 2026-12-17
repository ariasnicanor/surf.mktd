import { createFileRoute } from "@tanstack/react-router";
import { MotionConfig } from "motion/react";
import logo from "@/assets/logo-white.svg";
import { WebNavbar } from "@/components/web/WebNavbar";
import { WebHero } from "@/components/web/WebHero";
import { Pain, Services, Steps, Includes, Faq, FinalCta } from "@/components/web/WebSections";

const title = "Surf Co. — Páginas web y catálogos online";
const description =
  "Diseñamos tu página web o tu catálogo online para que tus clientes vean lo que vendés, elijan y te escriban listos para comprar. Agendá una reunión.";

export const Route = createFileRoute("/web")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { name: "keywords", content: "página web, catálogo online, diseño web, tienda online, catálogo por WhatsApp, San Luis Argentina" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "es_AR" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    links: [{ rel: "canonical", href: "/web" }],
  }),
  component: Web,
});

function Web() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-background text-foreground">
        <WebNavbar />
        <main>
          <WebHero />
          <Pain />
          <Services />
          <Steps />
          <Includes />
          <Faq />
          <FinalCta />
        </main>
        <footer className="border-t border-border">
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-6 py-10 text-xs text-muted-foreground sm:flex-row sm:items-center lg:px-10">
            <a href="/" className="flex items-center gap-3">
              <img src={logo} alt="Surf Co." className="h-8 w-auto" />
            </a>
            <span>© 2026 Surf Co. · San Luis, Argentina.</span>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}
