import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import conjuntoClaro from "@/assets/colecoes/conjunto-claro.webp.asset.json";
import colarCorrente from "@/assets/colecoes/colar-corrente.webp.asset.json";
import colarPingenteAzul from "@/assets/colecoes/colar-pingente-azul.webp.asset.json";
import conjuntoNeutro from "@/assets/colecoes/conjunto-neutro.webp.asset.json";
import colarPingentes from "@/assets/colecoes/colar-pingentes.webp.asset.json";
import colaresEmCamadas from "@/assets/colecoes/colares-em-camadas.webp.asset.json";
import colarComPulseiras from "@/assets/colecoes/colar-com-pulseiras.webp.asset.json";
import composicaoCoral from "@/assets/colecoes/composicao-coral.webp.asset.json";
import colarCoracao from "@/assets/colecoes/colar-coracao.webp.asset.json";
import composicaoTurquesa from "@/assets/colecoes/composicao-turquesa.webp.asset.json";
import aneis from "@/assets/instagram/aneis.webp.asset.json";
import carteiras from "@/assets/carteiras.jpg.asset.json";

const categoryCards = [
  { name: "Brincos", image: colarCorrente, alt: "Colar e brincos em expositores claros" },
  { name: "Colares", image: colarCoracao, alt: "Colares em camadas com pingente de coração" },
  { name: "Conjuntos", image: conjuntoClaro, alt: "Composição de semijoias em expositor claro" },
  { name: "Pulseiras", image: colarComPulseiras, alt: "Colar e pulseiras em expositores claros" },
  { name: "Anéis", image: aneis, alt: "Detalhes de anéis da galeria Aline Reimer" },
  { name: "Carteiras", image: carteiras, alt: "Carteiras em diferentes cores" },
];

const collectionPhotos = [
  {
    image: conjuntoClaro,
    alt: "Composição de colar, brincos e pulseiras em expositor claro",
    category: "Conjuntos",
    categories: ["Conjuntos", "Colares", "Brincos", "Pulseiras"],
  },
  {
    image: colarCorrente,
    alt: "Colar de elos e brincos em expositores claros",
    category: "Colares",
    categories: ["Colares", "Brincos"],
  },
  {
    image: colarPingenteAzul,
    alt: "Colares em camadas com pingente azul e brincos",
    category: "Colares",
    categories: ["Colares", "Conjuntos", "Brincos"],
  },
  {
    image: conjuntoNeutro,
    alt: "Composição de colar, brincos e pulseiras em tons neutros",
    category: "Conjuntos",
    categories: ["Conjuntos", "Colares", "Brincos", "Pulseiras"],
  },
  {
    image: colarPingentes,
    alt: "Colar com pingentes e brincos em expositores claros",
    category: "Colares",
    categories: ["Colares", "Brincos"],
  },
  {
    image: colaresEmCamadas,
    alt: "Colares em camadas e brincos em expositores claros",
    category: "Colares",
    categories: ["Colares", "Brincos"],
  },
  {
    image: colarComPulseiras,
    alt: "Colar com pingente e pulseiras em expositores claros",
    category: "Pulseiras",
    categories: ["Colares", "Pulseiras"],
  },
  {
    image: composicaoCoral,
    alt: "Composição de colares em tons coral, pulseiras e brincos",
    category: "Conjuntos",
    categories: ["Conjuntos", "Colares", "Pulseiras", "Brincos"],
  },
  {
    image: colarCoracao,
    alt: "Colares em camadas com pingente de coração e brincos",
    category: "Colares",
    categories: ["Colares", "Brincos"],
  },
  {
    image: composicaoTurquesa,
    alt: "Composição de colares turquesa, pulseiras e brincos",
    category: "Conjuntos",
    categories: ["Conjuntos", "Colares", "Pulseiras", "Brincos"],
  },
];

function CategoryCardContent({ name, alt, url }: { name: string; alt: string; url: string }) {
  return (
    <>
      <span className="collection-category-photo">
        <img src={url} alt={alt} loading="lazy" decoding="async" width="941" height="1672" />
      </span>
      <span className="collection-category-name">
        {name} <ArrowUpRight size={14} aria-hidden="true" />
      </span>
    </>
  );
}

export function CollectionCategories() {
  return (
    <section className="collection-section collection-categories" aria-labelledby="categories-title">
      <div className="section-heading">
        <div>
          <span className="eyebrow">DESCUBRA SEU ESTILO</span>
          <h2 id="categories-title">Escolha por categoria.</h2>
        </div>
        <Link to="/semijoias" className="editorial-link">
          Ver todos <ArrowUpRight size={17} />
        </Link>
      </div>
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

export function CollectionLookbook({
  category = "Todas",
  embedded = false,
}: {
  category?: string;
  embedded?: boolean;
}) {
  const photos = collectionPhotos.filter(
    (photo) => category === "Todas" || photo.categories.includes(category),
  );
  if (photos.length === 0) return null;
  return (
    <section
      className={`collection-lookbook${embedded ? " embedded" : " collection-section"}`}
      aria-label={category === "Todas" ? "Galeria de inspirações" : `Inspirações em ${category}`}
    >
      <div className="section-heading">
        <div>
          <span className="eyebrow">
            {category === "Todas" ? "COLEÇÃO EM IMAGENS" : category.toLocaleUpperCase("pt-BR")}
          </span>
          <h2>Inspire-se.</h2>
        </div>
      </div>
      <div className="collection-lookbook-grid">
        {photos.map((photo) => (
          <Link
            className="collection-lookbook-card"
            to="/semijoias"
            search={{ categoria: photo.category }}
            key={photo.image.asset_id}
            aria-label={`${photo.alt} — ver ${photo.category}`}
          >
            <img
              src={photo.image.url}
              alt={photo.alt}
              loading="lazy"
              decoding="async"
              width="941"
              height="1672"
            />
            <span>{photo.category}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
