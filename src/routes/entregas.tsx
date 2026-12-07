import { createFileRoute } from "@tanstack/react-router";
import { PolicyPage } from "@/components/shop/pages";
export const Route = createFileRoute("/entregas")({
  head: () => ({
    meta: [
      { title: "Entregas e retirada | Aline Reimer" },
      {
        name: "description",
        content: "Informações de entregas e retirada da loja Aline Reimer Semijoias.",
      },
      { property: "og:title", content: "Entregas e retirada | Aline Reimer" },
      {
        property: "og:description",
        content: "Consulte as informações e condições da loja Aline Reimer.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <PolicyPage kind="entregas" />,
});
