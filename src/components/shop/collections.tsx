import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Check, Plus } from "lucide-react";
import { useState } from "react";
import { lookbookProducts } from "@/lib/lookbook";
import { useShop } from "./store";
import conjuntoClaro from "@/assets/colecoes/conjunto-claro.webp.asset.json";
import colarCoracao from "@/assets/colecoes/colar-coracao.webp.asset.json";
import colarCorrente from "@/assets/colecoes/colar-corrente.webp.asset.json";
import pulseirasContas from "@/assets/colecoes/pulseiras-contas.webp.asset.json";
import clutchesColoridas from "@/assets/colecoes/clutches-coloridas.webp.asset.json";
import brochesAquaticos from "@/assets/colecoes/broches-aquaticos.webp.asset.json";
import aneis from "@/assets/instagram/aneis.webp.asset.json";

const categoryCards = [
  { name: "Brincos", image: colarCorrente, alt: "Colar e brincos em expositores claros" },
  { name: "Colares", image: colarCoracao, alt: "Colares em camadas com pingente de coração" },
  { name: "Conjuntos", image: conjuntoClaro, alt: "Composição de semijoias em expositor claro" },
  {
    name: "Pulseiras",
    image: pulseirasContas,
    alt: "Pulseiras de contas coloridas em expositor de veludo",
  },
  { name: "Anéis", image: aneis, alt: "Detalhes de anéis da galeria Aline Reimer" },
  { name: "Broches", image: brochesAquaticos, alt: "Broches cravejados com motivos do mar" },
  { name: "Carteiras", image: clutchesColoridas, alt: "Carteiras de festa em cores vibrantes" },
];

function CategoryCardContent({ name, alt, url }: { name: string; alt: string; url: string }) {
  return (
    <>
      <span className="collection-category-photo">
        <img src={url} alt={alt} loading="lazy" decoding="async" width="941" height="1672" />
      </span>
      <span className="collection-category-name">{name}</span>
    </>
  );
}

export function CollectionCategories() {
  return (
    <section
      className="collection-section collection-categories"
      aria-labelledby="categories-title"
    >
      <h2 id="categories-title" className="sr-only">
        Categorias
      </h2>
      <div className="collection-category-grid">
        {categoryCards.map((category) => {
          const content = (
            <CategoryCardContent name={category.name} alt={category.alt} url={category.image.url} />
          );
          return category.name === "Carteiras" ? (
            <Link className="collection-category-card" to="/carteiras" key={category.name}>
              {content}
            </Link>
          ) : (
            <Link
              className="collection-category-card"
              to="/semijoias"
              search={{ categoria: category.name }}
              key={category.name}
            >
              {content}
            </Link>
          );
        })}
      </div>
    </section>
  );
}

const lookTabs = ["Todas", "Colares", "Conjuntos", "Pulseiras", "Broches", "Carteiras"];

export function CollectionLookbook() {
  const [tab, setTab] = useState("Todas");
  const { bag, add } = useShop();
  const items = lookbookProducts.filter((p) => tab === "Todas" || p.categories.includes(tab));
  return (
    <section className="collection-section lookbook" aria-labelledby="lookbook-title">
      <div className="section-heading">
        <h2 id="lookbook-title">Coleção</h2>
        <Link to="/semijoias" className="editorial-link">
          Ver tudo <ArrowUpRight size={17} />
        </Link>
      </div>
      <div className="lookbook-tabs" role="group" aria-label="Filtrar coleção">
        {lookTabs.map((c) => (
          <button key={c} type="button" aria-pressed={tab === c} onClick={() => setTab(c)}>
            {c}
          </button>
        ))}
      </div>
      <ul className="lookbook-rail">
        {items.map((p) => {
          const inBag = bag.some((i) => i.id === p.id);
          return (
            <li className="look-card" key={p.id}>
              <div className="look-media">
                <Link
                  to="/produto/$id"
                  params={{ id: p.id }}
                  className="look-frame"
                  aria-label={`Ver ${p.label}`}
                >
                  <img
                    src={p.image}
                    alt={p.alt}
                    loading="lazy"
                    decoding="async"
                    width="941"
                    height="1672"
                  />
                </Link>
                <button
                  type="button"
                  className="look-add"
                  data-added={inBag || undefined}
                  aria-label={`Adicionar ${p.label} à sacola`}
                  onClick={() => add(p.id)}
                >
                  {inBag ? <Check aria-hidden="true" /> : <Plus aria-hidden="true" />}
                </button>
              </div>
              <div className="look-caption">
                <span>{p.code?.replace("AR-", "N° ")}</span>
                <h3>{p.label}</h3>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
