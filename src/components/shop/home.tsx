import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Pause,
  Play,
  Volume2,
  VolumeX,
  Gift,
  Heart,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import video from "@/assets/loja.mp4.asset.json";
import cover from "@/assets/capa.jpg.asset.json";
import christmas from "@/assets/natal.jpg.asset.json";
import wallet from "@/assets/carteiras.jpg.asset.json";
import shop from "@/assets/loja.jpg.asset.json";
import { InstagramGallery } from "./instagram-gallery";
import { ProductGrid } from "./catalog";
import { products } from "@/lib/catalog";
export function Home() {
  const ref = useRef<HTMLVideoElement>(null);
  const [category, setCategory] = useState("Todas");
  const categories = ["Todas", "Brincos", "Colares", "Conjuntos", "Carteiras"];
  const featuredProducts = products.filter((p) => category === "Todas" || p.category === category);
  const [paused, setPaused] = useState(true);
  const [muted, setMuted] = useState(true);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const play = () => {
      if (media.matches) {
        ref.current?.pause();
      } else {
        ref.current?.play().catch(() => setPaused(true));
      }
    };
    play();
    media.addEventListener("change", play);
    return () => media.removeEventListener("change", play);
  }, []);
  return (
    <>
      <section className="immersive-opening">
        <video
          className="immersive-film"
          ref={ref}
          src={video.url}
          poster={cover.url}
          muted={muted}
          playsInline
          loop
          preload="metadata"
          onPlay={() => setPaused(false)}
          onPause={() => setPaused(true)}
          aria-label="Conheça a loja e as coleções Aline Reimer"
        />
        <div className="immersive-shade" />
        <div className="immersive-content">
          <span className="immersive-label">ALINE REIMER SEMIJOIAS</span>
          <h1>
            Sua essência em cada <em>detalhe.</em>
          </h1>
          <p>Semijoias e acessórios para iluminar seu estilo.</p>
          <div className="immersive-actions">
            <Button size="lg" variant="cinema" asChild>
              <Link to="/semijoias">
                Explorar coleção <ArrowRight />
              </Link>
            </Button>
            <Button size="lg" variant="cinemaOutline" asChild>
              <Link to="/presentes">
                <Gift /> Encontrar meu presente
              </Link>
            </Button>
          </div>
        </div>
        <div className="immersive-controls">
          <Button
            size="icon"
            variant="cinemaOutline"
            aria-label={paused ? "Reproduzir vídeo" : "Pausar vídeo"}
            onClick={() => {
              if (paused) ref.current?.play().catch(() => setPaused(true));
              else ref.current?.pause();
            }}
          >
            {paused ? <Play /> : <Pause />}
          </Button>
          <Button
            size="icon"
            variant="cinemaOutline"
            aria-label={muted ? "Ativar áudio" : "Desativar áudio"}
            onClick={() => setMuted(!muted)}
          >
            {muted ? <VolumeX /> : <Volume2 />}
          </Button>
        </div>
      </section>
      <section className="collection-section home-shop" aria-labelledby="home-shop-title">
        <div className="section-heading">
          <div>
            <span className="eyebrow">ALINE REIMER · COLEÇÃO</span>
            <h2 id="home-shop-title">Semijoias e acessórios</h2>
          </div>
          <Link to="/semijoias" className="editorial-link">
            Ver coleção <ArrowUpRight size={17} />
          </Link>
        </div>
        <div className="home-shop-tabs" role="group" aria-label="Categorias de produtos">
          {categories.map((c) => (
            <Button key={c} variant={category === c ? "default" : "ghost"} aria-pressed={category === c} onClick={() => setCategory(c)}>
              {c}
            </Button>
          ))}
        </div>
        <p className="home-shop-note">Prévia da coleção · preços e disponibilidade em breve.</p>
        <ProductGrid items={featuredProducts} showcase />
      </section>
      <InstagramGallery />
      <div className="values-strip">
        <span>
          <Sparkles /> Um brilho que é só seu
        </span>
        <span>
          <Gift /> Presentes com significado
        </span>
        <span>
          <Heart /> A beleza está nos detalhes
        </span>
      </div>
      <section className="christmas-section">
        <img
          src={christmas.url}
          alt="Árvore de Natal e decoração real da loja Aline Reimer"
          loading="lazy"
        />
        <div className="christmas-copy">
          <span className="eyebrow">O ENCANTO DE PRESENTEAR</span>
          <h2>
            Neste Natal,
            <br />
            presenteie com <em>brilho.</em>
          </h2>
          <p>Pequenos detalhes. Grandes sentimentos.</p>
          <Button size="lg" asChild>
            <Link to="/presentes">
              Encontrar o presente perfeito <Gift />
            </Link>
          </Button>
        </div>
      </section>
      <section className="editorial-section">
        <div className="editorial-item">
          <img src={wallet.url} alt="Carteiras reais da loja, em diferentes cores" loading="lazy" />
          <span className="eyebrow">PARA TODOS OS SEUS MOMENTOS</span>
          <h2>Elegância que acompanha você.</h2>
          <Link to="/carteiras" className="editorial-link">
            Descobrir carteiras <ArrowUpRight size={17} />
          </Link>
        </div>
        <div className="editorial-item">
          <img src={shop.url} alt="Interior da loja Aline Reimer Semijoias" loading="lazy" />
          <span className="eyebrow">SINTA-SE EM CASA</span>
          <h2>Uma experiência que vai além do brilho.</h2>
          <Link to="/nossa-loja" className="editorial-link">
            Conhecer nossa loja <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>
    </>
  );
}
