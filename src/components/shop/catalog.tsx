import { Link } from "@tanstack/react-router";
import { Heart, Search, ShoppingBag } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { canPurchase, money, type Product } from "@/lib/catalog";
import { useShop } from "./store";
import { CollectionLookbook } from "./collections";
export function ProductCard({ product: p, showcase = false }: { product: Product; showcase?: boolean }) {
  const { favorites, toggleFavorite, add } = useShop();
  const saved = favorites.includes(p.id);
  return (
    <article className={showcase ? "product-card product-card-showcase" : "product-card"}>
      <div className="product-photo">
        <Link to="/produto/$id" params={{ id: p.id }} aria-label={`Ver ${p.label}`}>
          <img src={p.image} alt={p.label} loading="lazy" />
        </Link>
        {canPurchase(p) && (
          <Button
            variant="secondary"
            size="icon"
            className="product-bag-button"
            aria-label={`Adicionar ${p.label} à sacola`}
            onClick={() => add(p.id)}
          >
            <ShoppingBag />
          </Button>
        )}
        <Button
          variant="secondary"
          size="icon"
          className="favorite-button"
          aria-label={saved ? `Remover ${p.label} dos favoritos` : `Favoritar ${p.label}`}
          aria-pressed={saved}
          onClick={() => toggleFavorite(p.id)}
        >
          <Heart fill={saved ? "currentColor" : "none"} />
        </Button>
      </div>
      <div className="product-info product-info-simple">
        <Link to="/produto/$id" params={{ id: p.id }}>
          <h3>{p.label}</h3>
        </Link>
        <p>{p.price === null ? money(p.samplePrice) : money(p.price)}</p>
      </div>
    </article>
  );
}
export function ProductGrid({ items: given, showcase = false }: { items?: Product[]; showcase?: boolean }) {
  const all = useShop().products;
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
  initialCategory = "Todas",
}: {
  wallets?: boolean;
  search?: boolean;
  favorites?: boolean;
  initialCategory?: string;
}) {
  const shop = useShop();
  const products = shop.products;
  const [category, setCategory] = useState(initialCategory);
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("collection");
  let items = products.filter(
    (p) =>
      (wallets ? p.category === "Carteiras" : search || favorites || p.category !== "Carteiras") &&
      (!favorites || shop.favorites.includes(p.id)) &&
      (category === "Todas" || p.category === category) &&
      p.label.toLocaleLowerCase("pt-BR").includes(query.toLocaleLowerCase("pt-BR")),
  );
  if (sort === "name") items = [...items].sort((a, b) => a.label.localeCompare(b.label));
  if (sort === "price") items = [...items].sort((a, b) => (a.price ?? 0) - (b.price ?? 0));
  const categories = wallets
    ? ["Todas", "Carteiras"]
    : [
        ...new Set([
          "Todas",
          "Brincos",
          "Colares",
          "Conjuntos",
          "Pulseiras",
          "Anéis",
          "Broches",
          ...products.filter((p) => p.category !== "Carteiras").map((p) => p.category),
        ]),
      ];
  return (
    <section className="page-container">
      <div className="page-heading">
        <h1>{favorites ? "Favoritos" : search ? "Buscar" : wallets ? "Carteiras" : "Semijoias"}</h1>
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
              placeholder="Buscar"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>
          <select aria-label="Ordenar peças" value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="collection">Coleção</option>
            <option value="name">Nome: A–Z</option>
            <option value="price">Menor preço</option>
          </select>
        </div>
      </div>
      {!search && !favorites && (
        <CollectionLookbook category={wallets ? "Carteiras" : category} embedded />
      )}
      <ProductGrid items={items} />
    </section>
  );
}
