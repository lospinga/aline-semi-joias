import { createFileRoute } from "@tanstack/react-router";
import { BagPage } from "@/components/shop/pages";
export const Route = createFileRoute("/sacola")({
  head: () => ({
    meta: [
      { title: "Sua sacola | Aline Reimer Semijoias" },
      { name: "description", content: "Descubra semijoias e acessórios Aline Reimer. Sua sacola." },
      { property: "og:title", content: "Sua sacola | Aline Reimer Semijoias" },
      {
        property: "og:description",
        content: "Sua essência em cada detalhe. Conheça as coleções Aline Reimer.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <BagPage />,
});
