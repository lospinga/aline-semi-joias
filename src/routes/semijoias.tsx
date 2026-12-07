import { createFileRoute } from "@tanstack/react-router";
import { CatalogPage } from "@/components/shop/catalog";
export const Route = createFileRoute("/semijoias")({
  validateSearch: (search: Record<string, unknown>): { categoria?: string } => {
    const categoria = search["categoria"];
    return typeof categoria === "string" && categoria ? { categoria } : {};
  },
  head: () => ({
    meta: [
      { title: "Semijoias | Aline Reimer Semijoias" },
      { name: "description", content: "Descubra semijoias e acessórios Aline Reimer. Semijoias." },
      { property: "og:title", content: "Semijoias | Aline Reimer Semijoias" },
      {
        property: "og:description",
        content: "Sua essência em cada detalhe. Conheça as coleções Aline Reimer.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SemijoiasPage,
});
function SemijoiasPage() {
  const { categoria } = Route.useSearch();
  const selected = categoria ?? "Todas";
  return <CatalogPage key={selected} initialCategory={selected} />;
}
