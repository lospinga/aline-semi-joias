import { createFileRoute } from "@tanstack/react-router";
import { CatalogPage } from "@/components/shop/catalog";
export const Route = createFileRoute("/carteiras")({
  head: () => ({
    meta: [
      { title: "Carteiras | Aline Reimer Semijoias" },
      { name: "description", content: "Descubra semijoias e acessórios Aline Reimer. Carteiras." },
      { property: "og:title", content: "Carteiras | Aline Reimer Semijoias" },
      {
        property: "og:description",
        content: "Sua essência em cada detalhe. Conheça as coleções Aline Reimer.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <CatalogPage wallets />,
});
