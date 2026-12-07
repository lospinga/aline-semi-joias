import { createFileRoute } from "@tanstack/react-router";
import { Home } from "@/components/shop/home";
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sua essência em cada detalhe | Aline Reimer Semijoias" },
      {
        name: "description",
        content: "Descubra semijoias e acessórios Aline Reimer. Sua essência em cada detalhe.",
      },
      { property: "og:title", content: "Sua essência em cada detalhe | Aline Reimer Semijoias" },
      {
        property: "og:description",
        content: "Sua essência em cada detalhe. Conheça as coleções Aline Reimer.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <Home />,
});
