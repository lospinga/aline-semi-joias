import { createFileRoute } from "@tanstack/react-router";
import { GiftsPage } from "@/components/shop/pages";
export const Route = createFileRoute("/presentes")({
  head: () => ({
    meta: [
      { title: "Presente ideal | Aline Reimer Semijoias" },
      {
        name: "description",
        content: "Descubra semijoias e acessórios Aline Reimer. Presente ideal.",
      },
      { property: "og:title", content: "Presente ideal | Aline Reimer Semijoias" },
      {
        property: "og:description",
        content: "Sua essência em cada detalhe. Conheça as coleções Aline Reimer.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <GiftsPage />,
});
