import { createFileRoute } from "@tanstack/react-router";
import { CatalogPage } from "@/components/shop/catalog";
export const Route = createFileRoute("/favoritos")({
  head: () => ({
    meta: [
      { title: "Seus favoritos | Aline Reimer Semijoias" },
      {
        name: "description",
        content: "Descubra semijoias e acessórios Aline Reimer. Seus favoritos.",
      },
      { property: "og:title", content: "Seus favoritos | Aline Reimer Semijoias" },
      {
        property: "og:description",
        content: "Sua essência em cada detalhe. Conheça as coleções Aline Reimer.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <CatalogPage favorites />,
});
