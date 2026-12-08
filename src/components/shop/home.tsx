import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  Pause,
  Play,
  Volume2,
  VolumeX,
  Gift,
  Heart,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import video from "@/assets/home-sem-logo.mp4.asset.json";
import cover from "@/assets/home-sem-logo-capa.jpg.asset.json";
import christmasFilm from "@/assets/natal-brilho.mp4.asset.json";
import christmasCover from "@/assets/natal-capa.jpg.asset.json";
import christmasFilm2 from "@/assets/natal-luxo.mp4.asset.json";
import { InstagramGallery } from "./instagram-gallery";
import { CollectionLookbook } from "./collections";
import { VisitFilm } from "./visit-film";
export function Home() {
  const ref = useRef<HTMLVideoElement>(null);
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
        <h1 className="sr-only">Aline Reimer Semijoias — sua essência em cada detalhe</h1>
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
      <div className="gift-strip">
        <Button size="lg" asChild>
          <Link to="/presentes">
            <Gift /> Encontrar meu presente de Natal
          </Link>
        </Button>
      </div>
      <CollectionLookbook />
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
      <section className="christmas-section christmas-full">
        <ChristmasFilm />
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
      <VisitFilm />
    </>
  );
}

const christmasFilms = [christmasFilm.url, christmasFilm2.url];
function ChristmasFilm() {
  const [index, setIndex] = useState(0);
  return (
    <video
      className="christmas-film"
      key={index}
      src={christmasFilms[index]}
      poster={index === 0 ? christmasCover.url : undefined}
      muted
      playsInline
      autoPlay
      preload="metadata"
      onEnded={() => setIndex((i) => (i + 1) % christmasFilms.length)}
      aria-label="Vídeos de semijoias Aline Reimer"
    />
  );
}
