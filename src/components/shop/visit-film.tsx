import { useEffect, useRef } from "react";
import { ArrowUpRight, MapPin, Navigation } from "lucide-react";
import film from "@/assets/endereco-filme.mp4.asset.json";
import cover from "@/assets/endereco-capa.jpg.asset.json";
import { googleMapsUrl, storeAddressLines, wazeUrl } from "@/lib/store-location";

export function VisitFilm() {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting && !motion.matches) node.play().catch(() => node.pause());
        else node.pause();
      },
      { threshold: 0.3 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return (
    <section className="visit-film">
      <video
        className="visit-film-media"
        ref={ref}
        src={film.url}
        poster={cover.url}
        muted
        playsInline
        loop
        preload="none"
        aria-label="Vídeo da loja Aline Reimer Semijoias"
      />
      <div className="visit-film-copy">
        <span className="eyebrow">
          <MapPin size={12} /> ONDE NOS ENCONTRAR
        </span>
        <p className="visit-film-address">
          {storeAddressLines.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </p>
        <div className="visit-film-links">
          <a href={wazeUrl} target="_blank" rel="noreferrer">
            <Navigation size={13} /> Abrir no Waze <ArrowUpRight size={13} />
          </a>
          <a href={googleMapsUrl} target="_blank" rel="noreferrer">
            <MapPin size={13} /> Abrir no Google Maps <ArrowUpRight size={13} />
          </a>
        </div>
      </div>
    </section>
  );
}
