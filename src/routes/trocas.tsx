import { createFileRoute } from "@tanstack/react-router";
import { PolicyPage } from "@/components/shop/pages";
export const Route = createFileRoute("/trocas")({
  head: () => ({
    meta: [
      { title: "Trocas e devoluções | Aline Reimer" },
      {
        name: "description",
        content: "Informações de trocas e devoluções da loja Aline Reimer Semijoias.",
      },
      { property: "og:title", content: "Trocas e devoluções | Aline Reimer" },
      {
        property: "og:description",
        content: "Consulte as informações e condições da loja Aline Reimer.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <PolicyPage kind="trocas" />,
});
