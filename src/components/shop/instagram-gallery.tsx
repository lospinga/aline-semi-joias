import { useEffect, useRef, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Instagram, Pause, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import look from "@/assets/instagram/look-espelho.webp.asset.json";
import necklace from "@/assets/instagram/colares-detalhes.webp.asset.json";
import pink from "@/assets/instagram/look-rosa.webp.asset.json";
import set from "@/assets/instagram/conjunto-detalhes.webp.asset.json";
import present from "@/assets/instagram/presente.webp.asset.json";
import pearls from "@/assets/instagram/colar-perolas.webp.asset.json";
import hair from "@/assets/instagram/acessorio-cabelo.webp.asset.json";
import earrings from "@/assets/instagram/brincos.webp.asset.json";
import rings from "@/assets/instagram/aneis.webp.asset.json";
const profile = "https://www.instagram.com/semijoiasalinereimer/";
const photos = [
  { image: look, alt: "Look com acessórios e carteira rosa diante do espelho" },
  { image: necklace, alt: "Detalhes de colares com diferentes pingentes" },
  { image: pink, alt: "Look floral com carteira rosa" },
  { image: set, alt: "Colar e pulseira vistos na captura do Instagram" },
  { image: present, alt: "Presente com laço e marca Aline Reimer" },
  { image: pearls, alt: "Colar delicado com pingente" },
  { image: hair, alt: "Acessório de cabelo" },
  { image: earrings, alt: "Composição de brincos e acessório na orelha" },
  { image: rings, alt: "Detalhes de anéis" },
];
export function InstagramGallery() {
  const [viewport, api] = useEmblaCarousel({ loop: true, align: "start" });
  const section = useRef<HTMLElement>(null);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(true);
  const [current, setCurrent] = useState(0);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(media.matches);
    update();
    media.addEventListener("change", update);
    const observer = new IntersectionObserver(
      (entries) => setVisible(entries.some((entry) => entry.isIntersecting)),
      { threshold: 0.2 },
    );
    if (section.current) observer.observe(section.current);
    return () => {
      observer.disconnect();
      media.removeEventListener("change", update);
    };
  }, []);
  useEffect(() => {
    if (!api) return;
    const update = () => setCurrent(api.selectedScrollSnap());
    update();
    api.on("select", update);
    return () => {
      api.off("select", update);
    };
  }, [api]);
  useEffect(() => {
    if (!api || paused || hovered || focused || reduced || !visible) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) api.scrollNext();
    }, 4000);
    return () => window.clearInterval(timer);
  }, [api, paused, hovered, focused, reduced, visible]);
  return (
    <section
      ref={section}
      className="instagram-gallery"
      aria-label="Fotos do Instagram"
      aria-roledescription="carrossel"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
      }}
    >
      <div className="instagram-gallery-heading">
        <div className="instagram-gallery-top">
          <span className="eyebrow">
            <Instagram size={14} /> NOSSO UNIVERSO, DE PERTO
          </span>
          <div className="instagram-gallery-controls">
            <Button
              variant="outline"
              size="icon"
              aria-label="Fotos anteriores"
              onClick={() => api?.scrollPrev()}
            >
              <ArrowLeft />
            </Button>
            <Button
              variant="outline"
              size="icon"
              aria-label={paused ? "Retomar passagem das fotos" : "Pausar passagem das fotos"}
              aria-pressed={paused}
              onClick={() => setPaused(!paused)}
            >
              {paused ? <Play /> : <Pause />}
            </Button>
            <Button
              variant="outline"
              size="icon"
              aria-label="Próximas fotos"
              onClick={() => api?.scrollNext()}
            >
              <ArrowRight />
            </Button>
          </div>
        </div>
        <div className="instagram-gallery-line">
          <h2>Detalhes que inspiram.</h2>
          <a href={profile} target="_blank" rel="noreferrer" className="editorial-link">
            @semijoiasalinereimer <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
      <div className="instagram-gallery-viewport" ref={viewport}>
        <div className="instagram-gallery-track">
          {photos.map((photo, index) => (
            <div
              className="instagram-gallery-slide"
              key={photo.image.asset_id}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} de ${photos.length}`}
            >
              <a
                href={profile}
                target="_blank"
                rel="noreferrer"
                aria-label={`${photo.alt} — visitar perfil no Instagram`}
              >
                <img
                  src={photo.image.url}
                  alt={photo.alt}
                  loading="lazy"
                  width="386"
                  height="513"
                />
                <span className="instagram-photo-link">
                  <Instagram size={16} />
                  <ArrowUpRight size={16} />
                </span>
              </a>
            </div>
          ))}
        </div>
      </div>
      <div className="instagram-gallery-bottom">
        <p>Prévia para apresentação · fotos recortadas da captura enviada.</p>
        <span aria-live="off">
          {String(current + 1).padStart(2, "0")} / {String(photos.length).padStart(2, "0")}
        </span>
      </div>
    </section>
  );
}
