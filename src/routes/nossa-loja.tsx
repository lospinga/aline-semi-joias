import { createFileRoute } from "@tanstack/react-router";
import { StorePage } from "@/components/shop/pages";
export const Route = createFileRoute("/nossa-loja")({
  head: () => ({
    meta: [
      { title: "Nossa loja | Aline Reimer Semijoias" },
      { name: "description", content: "Descubra semijoias e acessórios Aline Reimer. Nossa loja." },
      { property: "og:title", content: "Nossa loja | Aline Reimer Semijoias" },
      {
        property: "og:description",
        content: "Sua essência em cada detalhe. Conheça as coleções Aline Reimer.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <StorePage />,
});
