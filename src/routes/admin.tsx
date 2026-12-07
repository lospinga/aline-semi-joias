import { createFileRoute } from "@tanstack/react-router";
import { AdminPage } from "@/components/shop/pages";
export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Área administrativa | Aline Reimer Semijoias" },
      {
        name: "description",
        content: "Descubra semijoias e acessórios Aline Reimer. Área administrativa.",
      },
      { property: "og:title", content: "Área administrativa | Aline Reimer Semijoias" },
      {
        property: "og:description",
        content: "Sua essência em cada detalhe. Conheça as coleções Aline Reimer.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <AdminPage />,
});
