import { createFileRoute } from "@tanstack/react-router";
import { ProductPage } from "@/components/shop/pages";
import { products } from "@/lib/catalog";
export const Route = createFileRoute("/produto/$id")({
  head: ({ params }) => {
    const p = products.find((p) => p.id === params.id);
    const title = `${p?.name ?? "Peça não encontrada"} | Aline Reimer`;
    return {
      meta: [
        { title },
        {
          name: "description",
          content: "Conheça os detalhes desta prévia da coleção Aline Reimer Semijoias.",
        },
        { property: "og:title", content: title },
        {
          property: "og:description",
          content: "Semijoias e acessórios. Sua essência em cada detalhe.",
        },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: Detail,
});
function Detail() {
  const { id } = Route.useParams();
  return <ProductPage id={id} />;
}
