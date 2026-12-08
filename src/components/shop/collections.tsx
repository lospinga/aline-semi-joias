import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Check, Plus } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { priceLabel } from "@/lib/catalog";
import { lookbookProducts } from "@/lib/lookbook";
import { useShop } from "./store";

const lookTabs = ["Todas", "Colares", "Conjuntos", "Pulseiras", "Broches", "Carteiras"];

export function CollectionLookbook() {
  const [tab, setTab] = useState("Todas");
  const { bag, add } = useShop();
  const items = lookbookProducts.filter((p) => tab === "Todas" || p.categories.includes(tab));
  return (
    <section className="collection-section lookbook" aria-label="Galeria de peças">
      <div className="section-heading">
        <Link to="/semijoias" className="editorial-link">
          Ver tudo <ArrowUpRight size={17} />
        </Link>
      </div>
      <div className="lookbook-tabs" role="group" aria-label="Filtrar peças">
        {lookTabs.map((c) => (
          <Button variant="ghost" key={c} type="button" aria-pressed={tab === c} onClick={() => setTab(c)}>
            {c}
          </Button>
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
                <Button
                  variant="secondary"
                  size="icon"
                  type="button"
                  className="look-add"
                  data-added={inBag || undefined}
                  aria-label={`Adicionar ${p.label} à sacola`}
                  onClick={() => add(p.id)}
                >
                  {inBag ? <Check aria-hidden="true" /> : <Plus aria-hidden="true" />}
                </Button>
              </div>
              <div className="look-caption">
                <span>{p.code?.replace("AR-", "N° ")}</span>
                <h3>{p.label}</h3>
                <p className="look-price">{priceLabel(p)}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
