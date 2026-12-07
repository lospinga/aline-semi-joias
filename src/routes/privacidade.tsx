import { createFileRoute } from "@tanstack/react-router";
import { PolicyPage } from "@/components/shop/pages";
export const Route = createFileRoute("/privacidade")({
  head: () => ({
    meta: [
      { title: "Privacidade | Aline Reimer" },
      {
        name: "description",
        content: "Informações de privacidade da loja Aline Reimer Semijoias.",
      },
      { property: "og:title", content: "Privacidade | Aline Reimer" },
      {
        property: "og:description",
        content: "Consulte as informações e condições da loja Aline Reimer.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <PolicyPage kind="privacidade" />,
});
