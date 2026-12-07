import { createFileRoute } from "@tanstack/react-router";
import { GiftsPage } from "@/components/shop/pages";
export const Route = createFileRoute("/monte-seu-look")({
  head: () => ({
    meta: [
      { title: "Monte seu look | Aline Reimer Semijoias" },
      {
        name: "description",
        content: "Descubra semijoias e acessórios Aline Reimer. Monte seu look.",
      },
      { property: "og:title", content: "Monte seu look | Aline Reimer Semijoias" },
      {
        property: "og:description",
        content: "Sua essência em cada detalhe. Conheça as coleções Aline Reimer.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <GiftsPage look />,
});
