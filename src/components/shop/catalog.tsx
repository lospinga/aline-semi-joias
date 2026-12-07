import { Link } from "@tanstack/react-router";
import { Heart, ArrowUpRight, Search } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { canPurchase, money, type Product } from "@/lib/catalog";
import { useShop, useProducts } from "./store";
export function ProductCard({ product: p, showcase = false }: { product: Product; showcase?: boolean }) {
  const { favorites, toggleFavorite, add } = useShop();
  const saved = favorites.includes(p.id);
  return (
    <article className="product-card">
      <div className="product-photo">
        <Link to="/produto/$id" params={{ id: p.id }}>
          <img
            src={p.image}
            alt={`Cena real do vídeo da loja: ${p.category.toLowerCase()}`}
            loading="lazy"
          />
        </Link>
        {!showcase && <span className="preview-badge">Prévia da coleção</span>}
        <Button
          variant="secondary"
          size="icon"
          className="favorite-button"
          aria-label={saved ? `Remover ${p.name} dos favoritos` : `Favoritar ${p.name}`}
          aria-pressed={saved}
          onClick={() => toggleFavorite(p.id)}
        >
          <Heart fill={saved ? "currentColor" : "none"} />
        </Button>
      </div>
      {showcase ? (
        <div className="product-info product-info-simple">
          <Link to="/produto/$id" params={{ id: p.id }}>
            <h3>{p.label}</h3>
          </Link>
          <p>{money(p.samplePrice)}</p>
        </div>
      ) : (
      <div className="product-info">
        <span className="eyebrow">{p.category}</span>
        <Link to="/produto/$id" params={{ id: p.id }}>
          <h3>{p.name}</h3>
        </Link>
        <p>{p.price === null ? "Preço e disponibilidade a confirmar" : money(p.price)}</p>
        <Button variant="link" asChild>
          <Link to="/produto/$id" params={{ id: p.id }}>
            Conhecer os detalhes <ArrowUpRight />
          </Link>
        </Button>
        {canPurchase(p) && <Button onClick={() => add(p.id)}>Adicionar à sacola</Button>}
      </div>
      )}
    </article>
  );
}
export function ProductGrid({ items: given, showcase = false }: { items?: Product[]; showcase?: boolean }) {
  const all = useProducts();
  const items = given ?? all;
  return items.length ? (
    <div className="product-grid">
      {items.map((p) => (
        <ProductCard key={p.id} product={p} showcase={showcase} />
      ))}
    </div>
  ) : (
    <div className="empty-state">
      <Search />
      <h2>Nenhuma peça encontrada</h2>
      <p>Experimente outra categoria ou busca.</p>
    </div>
  );
}
export function CatalogPage({
  wallets = false,
  search = false,
  favorites = false,
}: {
  wallets?: boolean;
  search?: boolean;
  favorites?: boolean;
}) {
  const shop = useShop();
  const products = shop.products;
  const [category, setCategory] = useState("Todas");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("collection");
  let items = products.filter(
    (p) =>
      (wallets ? p.category === "Carteiras" : search || favorites || p.category !== "Carteiras") &&
      (!favorites || shop.favorites.includes(p.id)) &&
      (category === "Todas" || p.category === category) &&
      p.name.toLocaleLowerCase("pt-BR").includes(query.toLocaleLowerCase("pt-BR")),
  );
  if (sort === "name") items = [...items].sort((a, b) => a.name.localeCompare(b.name));
  const categories = [
    "Todas",
    ...new Set(
      products
        .filter((p) => (wallets ? p.category === "Carteiras" : p.category !== "Carteiras"))
        .map((p) => p.category),
    ),
  ];
  return (
    <section className="page-container">
      <div className="page-heading">
        <span className="eyebrow">ALINE REIMER · COLEÇÕES</span>
        <h1>
          {favorites
            ? "Seus favoritos"
            : search
              ? "Encontre seu próximo detalhe"
              : wallets
                ? "Elegância que acompanha você."
                : "Semijoias para a sua essência."}
        </h1>
        <p>
          {wallets
            ? "Texturas, cores e detalhes que fazem parte de você."
            : "Descubra as peças que aparecem no vídeo da nossa loja."}
        </p>
      </div>
      <div className="catalog-notice">
        Vitrine demonstrativa. Imagens reais extraídas do vídeo; nomes de referência provisórios.
        Preços, códigos e estoque aguardam confirmação.
      </div>
      <div className="catalog-toolbar">
        <div className="category-tabs">
          {!search &&
            !favorites &&
            categories.map((c) => (
              <Button
                variant={category === c ? "default" : "ghost"}
                key={c}
                onClick={() => setCategory(c)}
              >
                {c}
              </Button>
            ))}
        </div>
        <div className="filter-controls">
          <label className="search-field">
            <Search size={17} />
            <input
              aria-label="Buscar no catálogo"
              placeholder="Buscar uma peça"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>
          <select aria-label="Ordenar peças" value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="collection">Ordem da coleção</option>
            <option value="name">Nome: A–Z</option>
          </select>
        </div>
      </div>
      <p className="results-count">
        {items.length} {items.length === 1 ? "prévia" : "prévias"}
      </p>
      <ProductGrid items={items} />
    </section>
  );
}
