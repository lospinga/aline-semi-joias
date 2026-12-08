import { useEffect, useRef } from "react";
import { ArrowUpRight, MapPin, Navigation } from "lucide-react";
import film from "@/assets/endereco-filme-hd.mp4.asset.json";
import mobileFilm from "@/assets/endereco-filme-mobile.mp4.asset.json";
import cover from "@/assets/endereco-capa-hd.jpg.asset.json";
import { googleMapsUrl, storeAddressOneLine, wazeUrl } from "@/lib/store-location";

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
    <section className="visit-film" aria-label="Endereço da loja">
      <div className="visit-film-stage">
        <video
          className="visit-film-media"
          ref={ref}
          poster={cover.url}
          muted
          playsInline
          loop
          preload="none"
          aria-label="Vídeo da loja Aline Reimer Semijoias"
        >
          <source media="(max-width: 640px)" src={mobileFilm.url} type="video/mp4" />
          <source src={film.url} type="video/mp4" />
        </video>
        <div className="visit-film-shade" aria-hidden="true" />
        <div className="visit-film-copy">
          <span className="eyebrow">
            <MapPin size={12} /> ONDE NOS ENCONTRAR
          </span>
          <p className="visit-film-address">{storeAddressOneLine}</p>
          <div className="visit-film-links">
            <a href={wazeUrl} target="_blank" rel="noreferrer">
              <Navigation size={13} /> Abrir no Waze <ArrowUpRight size={13} />
            </a>
            <a href={googleMapsUrl} target="_blank" rel="noreferrer">
              <MapPin size={13} /> Abrir no Google Maps <ArrowUpRight size={13} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
